# Exclude Example Fixtures From Root TypeScript Project

## Goal
Make the root Vertex project typecheck and build independently from incomplete instructional example apps stored under `agent/` and `.agents/`.

## Skills and guidance read
- Repository instructions in `AGENTS.md` and `CLAUDE.md`.
- Existing root `tsconfig.json` and prior TypeScript output.

## Inspected code
- `tsconfig.json`: includes every `**/*.ts`, `**/*.tsx`, and `**/*.mts` file while excluding only `node_modules`.
- Prior `npx tsc --noEmit`: reports errors exclusively in the incomplete ecommerce example under `agent/skills/...` and its mirrored `.agents/skills/...` tree.
- Root app and Sanity code do not import from either instructional tree.

## Decision
Add `agent` and `.agents` to the root TypeScript `exclude` list. These are instructional/reference fixtures, not source for the root Next.js app. Keep `.next` generated types included and leave the fixture projects independently configurable if they later receive their own project configs.

## Requirements
- Update only the root `tsconfig.json` exclusion list.
- Preserve all current compiler options and include patterns.
- Do not modify fixture code or install fixture-only dependencies.

## Acceptance criteria
- `npx tsc --noEmit` no longer reports errors from `agent/` or `.agents/`.
- Root files remain included in typechecking.
- `npm run lint` remains clean aside from existing fixture warnings if ESLint still scans them.
- `npm run build` can proceed past the fixture TypeScript errors.

## Checks
1. Run `npx tsc --noEmit`.
2. Run `npm run lint`.
3. Run `npm run build`.
