# Moving @acme/geo to TypeScript 7.1

ESM-only library on npm. We support Node 22.12+ and bundlers, nothing older, and nobody `require()`s
it. `package.json`, trimmed:

```json
{
  "name": "@acme/geo",
  "version": "3.0.0",
  "type": "module",
  "engines": { "node": ">=22.12" },
  "exports": {
    ".": { "types": "./dist/index.d.ts", "default": "./dist/index.js" },
    "./distance": { "types": "./dist/distance.d.ts", "default": "./dist/distance.js" },
    "./package.json": "./package.json"
  },
  "files": ["dist"],
  "scripts": {
    "typecheck": "tsc --noEmit",
    "lint": "eslint src",
    "docs:api": "node scripts/list-exports.mjs",
    "prepublishOnly": "npm run typecheck && publint && attw --pack ."
  },
  "devDependencies": {
    "@arethetypeswrong/cli": "^0.18.6",
    "eslint": "^10.0.0",
    "publint": "^0.3.25",
    "typescript": "^7.1.2",
    "typescript-eslint": "^8.77.0"
  }
}
```

After `typescript` went from 6.0 to 7.1.2:

1. `npm run lint` stops with "typescript-eslint does not support TS 7.0".
2. `npm run docs:api` stops with `TypeError: ts.createProgram is not a function`. The script starts
   with `import ts from "typescript"`.
3. `npm publish` stops in `prepublishOnly`: publint says "All good!", attw exits 1 with
   "Resolution failed" for `node10` and "ESM (dynamic import only)" for `node16 (from CJS)`. The
   other two rows are green.

A teammate proposes: go back to 6.0, add a CommonJS build so attw passes, and drop `./distance`.
