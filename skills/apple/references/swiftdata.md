# SwiftData

Verified against: iOS 26.6 SDK; iOS 27 items against Apple's documentation.

Failure modes that compile cleanly. Several of these crash at runtime rather than at build
time, which is why they survive in generated code.

## Contents

- [Model rules](#model-rules)
- [Relationships](#relationships)
- [Saving and identifiers](#saving-and-identifiers)
- [Queries and fetching](#queries-and-fetching)
- [Predicates](#predicates)
- [Indexes](#indexes)
- [CloudKit](#cloudkit)
- [Model inheritance](#model-inheritance)
- [Concurrency](#concurrency)

## Model rules

- `description` is a disallowed property name on a `@Model` class.
- Property observers (`willSet` / `didSet`) on `@Model` properties are silently ignored.
- `@Transient` properties are not persisted, must have a default value, and reset to that
  default on fetch. If the value derives from stored properties, a computed property is
  usually better; use `@Transient` only when the value is expensive to produce.
- `@Attribute(.externalStorage)` is a *hint*, applies only to `Data`, and SwiftData decides.
- Enum properties must conform to `Codable`. Enums with associated values do work, despite
  frequent claims to the contrary.
- A `Codable` type you do not own is stored with `@Attribute(.codable)` from iOS 27, for
  example `@Attribute(.codable) var currency: Locale.Currency`. SwiftData then saves the
  type's encoded representation, so it needs no wrapper struct and no hand-encoded `Data`
  property. Treat the value as opaque: keep a separate stored property for anything you
  filter or sort on. `[official]`
- `#Unique` appears **once** per model, inside the class. Multiple constraints go in one
  macro as separate key-path arrays: `#Unique<Foo>([\.email], [\.username])`.
- Put an explicit migration schema in place even for lightweight migrations. Retrofitting
  one after shipping is much harder than adding it up front.
- A migration plan cannot go through the SwiftUI `.modelContainer(for:)` modifiers: none of
  their overloads takes a `migrationPlan`. Build the container yourself and pass it in:

  ```swift
  let container = try ModelContainer(
      for: Schema(versionedSchema: SchemaV2.self),
      migrationPlan: AppMigrationPlan.self,
      configurations: ModelConfiguration()
  )
  // WindowGroup { … }.modelContainer(container)
  ```

## Relationships

- Always declare an explicit delete rule. The default is `.nullify`, which orphans children
  or crashes when the inverse property is non-optional. `@Relationship(deleteRule: .cascade)`
  is the usual intent.
- Place `@Relationship` on **one side only**. Applying it to both creates a circular
  reference.
- Specify the inverse explicitly — `inverse: \Sight.destination`. SwiftData's inference gets
  it wrong often enough that relying on it is a bug source.

## Saving and identifiers

- Autosave frequency is unpredictable in current releases. Call `save()` explicitly where
  correctness matters.
- Do not check `hasChanges` before saving; call `save()` directly.
- Persistent identifiers are **temporary until the first save** — a temporary id begins with
  a lowercase `t`, and the object gets a different id once saved. Never persist or transmit
  an id before saving.

## Queries and fetching

- `@Query` works **only inside SwiftUI views**. In a model or service, use
  `modelContext.fetch(FetchDescriptor<T>())` for a one-off read.
- For results that must stay current outside a view, use `ResultsObserver` (iOS 27), not a
  timer or repeated fetches. It is `Observable` and picks up changes from its own context,
  other contexts of the container, other processes and CloudKit. The second type parameter
  is the section title, `Never` when unsectioned: `[official]`

  ```swift
  let unread = try ResultsObserver<Message, Never>(
      filterBy: #Predicate { !$0.isRead },
      modelContext: context
  )
  // unread.results.count
  ```
- To group a list, let the query section it (iOS 27) instead of building a dictionary in
  `body`. `sectionBy:` takes a `String` or `String?` key path; `nil` lands in the section
  titled `""`. `[official]`

  ```swift
  @Query(sort: \Recipe.title, sectionBy: \Recipe.course)
  private var recipes: SectionedResults<Recipe, String>

  ForEach(recipes) { section in
      Section(section.title) {
          ForEach(section) { RecipeRow(recipe: $0) }
      }
  }
  ```

  A property typed `[Recipe]` still works; its sections are at `_recipes.sections`.
- `ModelContext.fetchCount()` with a fetch descriptor is cheaper when you only need a count,
  but it does **not** live-update — the view must be invalidated by something else.
- `FetchDescriptor.relationshipKeyPathsForPrefetching` avoids N+1 faulting when you know a
  relationship will be traversed. It is empty by default.
- `FetchDescriptor.propertiesToFetch` limits which properties are loaded; all are fetched by
  default.

## Predicates

`#Predicate` supports a subset of Swift. Some unsupported constructs fail to compile; others
compile and then crash at runtime, which is the dangerous category.

Compiles and crashes:

```swift
// Crash at runtime.
#Predicate<Movie> { $0.cast.isEmpty == false }

// Correct.
#Predicate<Movie> { !$0.cast.isEmpty }
```

Also compiles and crashes: predicates over computed properties, over `@Transient`
properties, over fields inside a custom `Codable` struct, and any regular-expression match
(`$0.name.contains(/Titanic/)`). Every predicate must reference data actually stored in the
model.

Does not compile: `hasSuffix`, `lowercased`, `map`, `reduce`, `count(where:)`,
`Collection.first`, and custom operators. `hasPrefix` is unsupported — use
`starts(with:)`.

Enum cases cannot be named inside the closure — a compile error from the `#Predicate` macro
itself. `$0.carrier == .express` fails with "member access without an explicit base is not
supported in this predicate", and `$0.carrier == Carrier.express` with "key path cannot refer
to enum case". Capture the case in a local constant first and keep the filter in the
predicate. Verified only as far as the macro expansion and in-memory `Predicate.evaluate`;
whether SwiftData translates it into the store query (rather than failing at fetch time) is
not yet confirmed on a real `ModelContainer` + `context.fetch`, so cover that fetch in a test
run on a simulator or device. Do not answer the uncertainty by fetching every row and
filtering in memory; if the fetch does fail, persist the raw value (a stored `String`
property, with the enum as a computed accessor) and filter on that:

```swift
let express = Carrier.express
let descriptor = FetchDescriptor<Shipment>(
    predicate: #Predicate { $0.carrier == express },
    sortBy: [SortDescriptor(\.trackingNumber)]
)
```

String matching against user input uses `localizedStandardContains`, not `contains` or
`lowercasedContains`:

```swift
@Query(filter: #Predicate<Movie> { $0.name.localizedStandardContains("titanic") })
private var movies: [Movie]
```

## Indexes

`#Index` (iOS 18+) speeds reads at a small write cost, so it is a poor trade for
write-heavy, read-rare data such as logs.

```swift
@Model class Article {
    #Index<Article>([\.type], [\.type, \.author])   // single and compound
    var type: String
    var author: String
}
```

## CloudKit

These apply only when the container is configured for CloudKit, and getting them wrong
breaks the **local** store too:

- Never use `@Attribute(.unique)` or `#Unique` — CloudKit does not support uniqueness.
- Every property must have a default value or be optional.
- Every relationship must be optional.
- Indexes and model subclasses are supported on the appropriate OS releases.
- CloudKit is eventually consistent. Any code path must work when the data has not synced
  yet.

## Model inheritance

Supported from iOS 26. Uncommon — protocols are usually simpler and better; add subclassing
only when it earns its place.

- Both parent and child classes carry `@Model`.
- Child classes must be marked `@available(iOS 26, *)` **even when the deployment target is
  already 26**. Code that *uses* the model does not need the annotation.
- List parent *and* children in the container's schema; SwiftData does not infer the link.
- A relationship to a parent class may hold any subclass instance.
- `@Query private var articles: [Article]` returns the parent plus every subclass.
  Filter subclasses with `is` inside `#Predicate`; the element type stays the parent, so
  accessing child properties needs a cast. Casting inside the predicate works:

  ```swift
  @Query(filter: #Predicate<Article> { article in
      if let tutorial = article as? Tutorial { tutorial.difficulty < 3 }
      else if let news = article as? News { news.topic == "General" }
      else { false }
  }) private var frontPage: [Article]
  ```

Deep subclass chains complicate migrations; two levels is already a smell.

## Concurrency

`ModelContext` and model instances must never cross actor boundaries. `ModelContainer` and
`PersistentIdentifier` *are* `Sendable`: send the identifier and re-fetch in the destination
context. `@ModelActor` generates the boilerplate for an actor that owns its own context.

<!-- sources: twostraws-swiftdata, twostraws-swiftui, tenequm-swift-dev, awesome-copilot, apple-docs -->
