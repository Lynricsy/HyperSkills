# NestJS branch

Verified against: NestJS 12

## Contents

- [Read the project before advising](#read-the-project-before-advising)
- [Modules by capability](#modules-by-capability)
- [Providers and injection tokens](#providers-and-injection-tokens)
- [Provider scopes and the bubble-up cost](#provider-scopes-and-the-bubble-up-cost)
- [Request context without request scope](#request-context-without-request-scope)
- [The request pipeline](#the-request-pipeline)
- [Validation: the pipe defaults are wrong](#validation-the-pipe-defaults-are-wrong)
- [Exception filters and their three blind spots](#exception-filters-and-their-three-blind-spots)
- [Lifecycle hooks and shutdown](#lifecycle-hooks-and-shutdown)
- [Logging](#logging)
- [Express or Fastify underneath](#express-or-fastify-underneath)
- [Testing](#testing)

## Read the project before advising

Read `package.json`, `nest-cli.json`, `main.ts` and the root module's import
graph before recommending anything structural. In particular do not label a
project "Clean Architecture", "hexagonal" or "DDD" from folder names: a `domain/`
directory next to services that import the ORM entity is none of those, and
advice premised on the label will contradict the code.

State the current architecture in one sentence first. Then flag a convention
only when it damages correctness, security or operability — not because it
differs from a preferred layout.

## Modules by capability

Group by business capability, not by technical layer. `trails/` containing its
controller, service, repository and DTOs is navigable; `controllers/`,
`services/`, `repositories/` with the same feature spread across three
directories means every change touches three places and no boundary is
enforceable.

The file-naming convention is worth keeping because tooling and readers both
rely on it: `*.controller.ts`, `*.service.ts`, `*.module.ts`, `*.dto.ts`,
`*.entity.ts`, `*.guard.ts`, `*.interceptor.ts`, `*.pipe.ts`, `*.filter.ts`.
`common/` holds cross-cutting decorators, filters, guards, interceptors and
pipes; `config/` holds configuration; feature modules live side by side.

A module's public surface is its `exports`. Anything not exported is private, so
prefer exporting a small service over exporting the repository — an exported
repository lets another module write to your tables and the boundary is gone.

Circular imports between modules are a design signal, not a wiring problem.
`forwardRef` makes the cycle compile and keeps the cycle; extracting the shared
piece into a third module removes it.

## Providers and injection tokens

Constructor injection with `private readonly` parameters. Property injection
(`@Inject()` on a field) cannot be satisfied by a constructor call, so the class
becomes untestable without the container, and it hides how many collaborators
the class has accumulated.

For anything you want to substitute — an outbound client, a clock, a gateway —
inject against an interface through a token:

```ts
export const FORECAST_CLIENT = Symbol('FORECAST_CLIENT')

@Module({
  providers: [{ provide: FORECAST_CLIENT, useClass: HttpForecastClient }],
  exports: [FORECAST_CLIENT],
})
export class ForecastModule {}

@Injectable()
export class TripPlanner {
  constructor(@Inject(FORECAST_CLIENT) private readonly forecast: ForecastClient) {}
}
```

Interfaces vanish at runtime, so the token is what the container resolves. A
`Symbol` avoids the string-collision class of bug entirely.

Resist `ModuleRef.get()` inside methods. It is the service-locator pattern: the
dependency no longer appears in the constructor, so nothing tells you what the
class needs and a missing provider fails at call time. Its legitimate uses are
dynamic resolution by a key computed at runtime and resolving a scoped provider
from a singleton context.

## Provider scopes and the bubble-up cost

Three scopes: `DEFAULT` (singleton), `REQUEST`, `TRANSIENT`. Singleton is the
right answer for nearly everything, because Node does not use a
thread-per-request model — sharing an instance across requests is safe as long
as the instance holds no per-request state.

`REQUEST` scope **bubbles up the injection chain**. If `TrailsService` is
request-scoped, `TrailsController` becomes request-scoped too, and so does
anything else that injects it. A common dependency — a database wrapper, a
logger — turned request-scoped therefore converts most of the application, and
30 000 concurrent requests mean 30 000 ephemeral instances plus garbage
collection.

Places request scope is not allowed at all: Passport strategies and cron
controllers. They must be singletons. WebSocket gateways are the exception that
changed in NestJS 12: they accept request-scoped providers, but the scope is the
*socket connection*, not the message — one instance per connected client,
living until it disconnects, so state on it accumulates across every message
from that client.

`durable` providers exist for the one shape where request scope is tempting and
wrong: multi-tenancy, where the aggregation key is the tenant rather than the
request. They give one DI sub-tree per tenant instead of one per request. Reach
for them only after measuring; they are a specialised tool.

## Request context without request scope

The default answer for request id, tenant, user and trace context is
`AsyncLocalStorage`, which keeps every provider a singleton. `nestjs-cls`
packages it; plain `AsyncLocalStorage` in middleware works identically.

The mistake this replaces is a mutable field on a singleton:

```ts
@Injectable()
export class DistanceFormatter {
  private unit = 'km'                              // shared by every request
  useUnit(unit: string) { this.unit = unit }
}
```

Request A sets the field, awaits a query, and request B overwrites it during
that await. A then answers in B's unit. It passes every test and fails under load.

Where to enter the store matters:

- **Middleware** wraps the most (`als.run(store, next)`) but runs *before*
  guards, so `request.user` is not populated yet.
- **An interceptor** runs after guards, so the principal is available. From
  NestJS 10.1 Nest captures the async context when `next.handle()` is called, so
  the direct form reaches the handler [verified on 12.7]:

```ts
intercept(ctx: ExecutionContext, next: CallHandler): Observable<unknown> {
  const store = buildStore(ctx.switchToHttp().getRequest())
  return als.run(store, () => next.handle())
}
```

  Before 10.1 the observable was subscribed after `run()` had exited and the
  handler saw no store. There, enter it around the subscription:
  `new Observable((s) => als.run(store, () => next.handle().subscribe(s)))`.

The practical combination is: enter in middleware with the ids, and have the
guard write the principal into the existing store rather than starting a second
one.

## The request pipeline

```
middleware → guards → interceptors (before) → pipes → handler
           → interceptors (after) → exception filters
```

Each layer has exactly one job:

| Layer | Job | Wrong use |
|---|---|---|
| middleware | framework-level concerns, context entry | authorization (runs before guards can set the principal) |
| guard | may this caller proceed | transforming the body |
| interceptor | cross-cutting around the call: timing, caching, mapping | authorization (runs after guards for a reason) |
| pipe | validate and transform one argument | side effects |
| filter | turn a thrown error into a response | business logic |

Guards run before interceptors and pipes, which is why a guard cannot rely on a
validated DTO. Authorization that depends on the request body belongs in the
service, not in a guard.

Global guards registered through `APP_GUARD` run in module registration order:
the root module's own first, then its `imports` in order, depth first [verified
on 12.7]. A global guard that reads `request.user` therefore belongs in a module
imported after the one that authenticates, not in the root module's `providers`.
Moving it to `@UseGuards()` on selected controllers also fixes the order, but
every other route silently loses the guard.

Keep controllers thin: bind, delegate, map. A controller that queries the
database has no seam for a test and duplicates itself at the next entry point
(a queue consumer, a CLI).

## Validation: the pipe defaults are wrong

`new ValidationPipe()` on its own lets unknown properties through to the
handler. The production configuration is:

```ts
app.useGlobalPipes(new ValidationPipe({
  whitelist: true,             // strip properties with no decorator
  forbidNonWhitelisted: true,  // ...or reject the request instead
  transform: true,             // instantiate the DTO class, apply @Type
}))
```

Why each matters: without `whitelist`, a client can send `isAdmin: true` into a
DTO that never declared it and a downstream `Object.assign` writes it.
`forbidNonWhitelisted` turns silent stripping into a 400, which is the better
default on write endpoints — a client that misspelled `difficulty` should hear
about it. Without `transform`, the handler receives a plain object:
validation still runs, but DTO defaults, `@Type` conversions and methods of the
class are missing.

A project that models in Zod, Valibot or ArkType uses the built-in
`StandardSchemaValidationPipe` (NestJS 12+) instead. The schema, not the pipe,
decides what happens to undeclared properties there; in Zod, `z.strictObject`
rejects them.

Write a separate DTO per operation (`CreateTrailDto`, `UpdateTrailDto`,
`ListTrailsQueryDto`); reusing one with everything optional means the create
path validates nothing. Nested objects need `@ValidateNested({ each: true })`
plus `@Type(() => Child)`, or the children are never validated.

Serialising **out** is the other half. `ClassSerializerInterceptor` with
`@Exclude()` on sensitive entity fields is the Nest equivalent of a response
schema; returning an ORM entity directly ships every column, including the ones
added since the endpoint was written.

## Exception filters and their three blind spots

A global filter for unexpected errors, plus narrower `@Catch(SpecificError)`
filters for the domain errors you raise:

```ts
@Catch()
export class AllExceptionsFilter implements ExceptionFilter {
  constructor(private readonly logger: LoggerService) {}

  catch(exception: unknown, host: ArgumentsHost): void {
    // 1. This filter also runs for queue workers, gateways and microservices,
    //    where there is no HTTP response to write.
    if (host.getType() !== 'http') {
      this.logger.error('non-http failure', exception as Error)
      throw exception
    }

    const res = host.switchToHttp().getResponse()
    // 2. A streamed or already-started response cannot be re-headered.
    if (res.headersSent) {
      this.logger.error('failure after headers sent', exception as Error)
      return
    }

    const status = exception instanceof HttpException ? exception.getStatus() : 500
    this.logger.error('request failed', exception as Error)
    res.status(status).json(
      exception instanceof HttpException
        ? { code: codeOf(exception), requestId: requestIdFromStore() }
        : { code: 'INTERNAL', requestId: requestIdFromStore() },
    )
  }
}
```

The third blind spot: errors thrown **outside** a request — in a lifecycle hook,
a timer, a queue consumer's own scheduling — never reach any filter. Those paths
need their own logging and their own effect on process exit (see
`lifecycle-and-shutdown.md`).

Throw Nest's built-in exceptions (`NotFoundException`, `ConflictException`,
`BadRequestException`) or subclass the closest one and attach a stable `code`.
Never format an error response by hand in a controller: that is how an API ends
up with four error shapes.

Register the global filter as a provider (`{ provide: APP_FILTER, useClass:
... }`) rather than `app.useGlobalFilters(new ...)` when it needs injected
dependencies — the `useGlobalFilters` form is constructed outside the container.

## Lifecycle hooks and shutdown

Order on the way up: `onModuleInit` (per module, bottom-up) →
`onApplicationBootstrap` (everything initialised). On the way down:
`onModuleDestroy` → `beforeApplicationShutdown` → `onApplicationShutdown`.

Two rules:

- Connect in `onModuleInit`, and **await it**. A hook that starts
  `this.broker.connect()` without `async`/`await` reports the module ready while
  the connection is still opening, so early requests fail with an unrelated
  error. Cross-module warm-up goes in `onApplicationBootstrap`, where every
  module is initialised.
- Do work in hooks, not in constructors. A constructor cannot be awaited or
  retried, and blocking there blocks the whole wiring phase.

**Shutdown hooks are disabled by default.** Without `app.enableShutdownHooks()`
in `main.ts`, `SIGTERM` ends the process and no `onModuleDestroy` runs — so a
rolling deploy loses whatever those hooks were supposed to flush. Nest keeps
them off because the listeners cost resources and multiple apps in one process
(parallel tests) then exceed Node's listener limit.

```ts
const app = await NestFactory.create(AppModule)
app.enableShutdownHooks()
await app.listen(config.port)
```

Also note that `app.close()` runs the hooks but does **not** terminate the
process: an outstanding interval or watcher keeps it alive afterwards. Clear
them in `onModuleDestroy`, and await any in-flight work before closing the
store it writes to. `SIGTERM` does not exist on Windows; `SIGINT` does.

## Logging

From NestJS 12 the built-in logger is structured: create the app with
`logger: new ConsoleLogger({ json: true })` and pass metadata after the message,
`logger.log('trail published', { trailId })`, which lands under `params`. Put the
message first: `logger.log({ trailId })` makes the object the message itself.
Set `redact: ['password', 'authorization']` on it as well. Below 12 an extra
object is written as a separate record, so such a project replaces the logger;
`nestjs-pino` remains the choice for custom serialisers and transports.

Pass the error, not `error.message`, so the stack is recorded. Bind the request
id from the context store (above) so every line correlates.

## Express or Fastify underneath

`@nestjs/platform-express` is the default; `@nestjs/platform-fastify` and, from
12.3, `@nestjs/platform-node` (`NodeAdapter`, plain `node:http` with
Express-style helpers) are the alternatives. Pass the same adapter to
`createNestApplication()` in tests. Which one is installed changes: the request
and response object types in filters, interceptors and middleware; what
`getRequest()` returns; and which third-party middleware works at all.

If the project uses the Fastify adapter, its request lifecycle, hook semantics
and error-handler behaviour are Fastify's — read `fastify.md` for those and stay
here for modules, providers and DI. Do not write `@Res() res: Response` from
`express` in a project on the Fastify adapter.

Reaching for `@Res()` at all opts that handler out of Nest's response
handling — interceptors and serialisation stop applying to it. Use it only for
a genuine streaming or raw-response case, and know what you gave up.

## Testing

```ts
const moduleRef = await Test.createTestingModule({ imports: [TrailsModule] })
  .overrideProvider(FORECAST_CLIENT).useValue(stubForecast)
  .compile()

const app = moduleRef.createNestApplication()
await app.init()                                  // no listen: no port
await request(app.getHttpServer()).post('/trails').send({ waypoints: [] }).expect(400)
await app.close()
```

This app has no global pipes, filters or interceptors from `main.ts`: whatever
`main.ts` adds with `app.useGlobalPipes(...)` is absent here, so the invalid body
above would return 201 [verified]. Register them as providers (`APP_PIPE`,
`APP_FILTER`, `APP_INTERCEPTOR`) in a module, or call one shared
`configureApp(app)` from both places.

`overrideProvider` is the reason tokens matter: it is how a real module is
compiled with one collaborator replaced, without a module-mocking library.
`app.init()` gives a working HTTP server object without binding a port.
`app.close()` in teardown is not optional — a testing module that is never
closed keeps its pools open and the suite hangs.

Test the service directly (plain construction, stub collaborators) for business
logic; go through `getHttpServer()` when the assertion is about routing,
validation, serialisation or a filter — the layers a direct service call skips.

Resolving a request-scoped provider in a test needs `moduleRef.resolve()`, not
`moduleRef.get()`, which is one more reason to keep providers singleton.

<!-- sources: kadajett-nestjs, myatminlu-nestjs, amirtaherkhani-nestjs, awesome-copilot, nestjs-docs, nodejs-docs -->
