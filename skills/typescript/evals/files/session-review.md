# PR 418: src/auth/session.ts

Strict TypeScript 7.1. `npm run typecheck` is green on the branch as pushed.

```ts
class Session {
  private token: string | null = null;

  private refresh(): void {
    this.token = null; // cleared until the next login round trip completes
  }

  authHeader(expired: boolean): string {
    if (this.token === null) return "";
    if (expired) this.refresh();
    return `Bearer ${this.token.slice(0, 64)}`;
  }
}

export function label(input: string | number): string {
  const isText = typeof input === "string";
  return isText ? (input as string).trim() : String(input);
}

export function present(names: (string | null)[]): string[] {
  return names.filter((n): n is string => n != null);
}
```

Review comments on the PR:

- **A** (on `authHeader`): "No change needed. If `refresh()` could leave `token` null here, the
  compiler would have reset the narrowing and complained."
- **B** (on `label`): "Keep the cast. TypeScript forgets a `typeof` check once you store it in a
  variable."
- **C** (on `present`): "Simplify to `names.filter(Boolean)`; TypeScript 5.5 infers the type now."

Two snippets I want to add in the same PR, neither compiles for me yet:

```ts
export function idOf(payload: unknown): unknown {
  if ("id" in payload) return payload.id;
  return undefined;
}

const assertId = (v: unknown): asserts v is string => {
  if (typeof v !== "string") throw new TypeError("id must be a string");
};
export function short(v: unknown): string {
  assertId(v);
  return v.slice(0, 8);
}
```
