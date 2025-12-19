# No-Build TypeScript Experiments

**TL;DR**: You can ship typed JavaScript libraries without a build step. This repo tests 5 different approaches.

## The Question

> "How do I get TypeScript types for my JavaScript library without compiling TypeScript?"

## The Answer

| Approach | Build Step? | Works for npm consumers? |
|----------|-------------|-------------------------|
| Pure JSDoc | No | Only if they have `allowJs: true` |
| JSDoc + generate `.d.ts` | Yes (minimal) | Yes |
| Hand-written `.d.ts` | No | Yes |

## Key Finding

**When `.js` and `.d.ts` both exist, VS Code shows documentation from `.d.ts`.**

This means your `@example` blocks must be in `.d.ts` to be visible to consumers.

## Try It

```bash
cd consumer
npm install
npm run check  # Type-check all approaches

# Open in VS Code and hover over imports to see docs
code .
```

## See Also

- `RESULTS.md` — Full findings and decision tree
- `libs/*/` — Each approach implemented
- `consumer/src/test-example-source.ts` — The key test proving `.d.ts` wins
