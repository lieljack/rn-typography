# Implementation Plan: Custom Font Family Support

**Branch**: `002-custom-font-family` | **Date**: 2026-03-27 | **Spec**: [spec.md](spec.md)
**Input**: Feature specification from `/specs/002-custom-font-family/spec.md`

## Summary

Extend the `FontFamily` interface with a TypeScript index signature to accept arbitrary string keys beyond the built-in `sans`, `serif`, `mono`, and `display` categories. Add a `family` prop to `TypographyProps` for per-instance font family overrides. Update resolution logic to support dual lookup (theme key first, then direct font name string). All changes are backwards-compatible.

## Technical Context

**Language/Version**: TypeScript 5.x with strict mode
**Primary Dependencies**: React Native ≥0.83 (peer), React ≥19 (peer)
**Storage**: N/A
**Testing**: Vitest
**Target Platform**: React Native (iOS + Android), Expo managed workflow
**Project Type**: Library (npm package)
**Performance Goals**: Zero runtime overhead beyond current — style resolution remains O(1) lookup
**Constraints**: No breaking changes, peer deps only, no new dependencies, bundle size must not increase meaningfully
**Scale/Scope**: ~600 LOC library, 24 typography variants, 8 source files to touch

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

| Principle | Status | Notes |
|-----------|--------|-------|
| I. TDD | ✅ Pass | Tests written before implementation |
| II. Type Safety First | ✅ Pass | `strict: true` maintained, explicit types throughout |
| III. Universal Compatibility | ✅ Pass | No platform-specific code, no new native deps |
| IV. Zero-Runtime-Overhead | ✅ Pass | Index signature is compile-time only, resolution logic is identical O(1) |
| V. Semver | ✅ Pass | No breaking changes — minor version bump |

## Project Structure

### Documentation (this feature)

```text
specs/002-custom-font-family/
├── plan.md              # This file
├── research.md          # Phase 0 output
├── data-model.md        # Phase 1 output
├── quickstart.md        # Phase 1 output
├── contracts/
│   └── api.md           # Phase 1 output
└── tasks.md             # Phase 2 output (via /speckit.tasks)
```

### Source Code (repository root)

```text
src/
├── types.ts                      # MODIFY: FontFamily index signature, TypographyScale.family type, add TypographyProps.family
├── hooks/useTypographyStyle.ts   # MODIFY: Support family prop resolution (theme key + direct name)
├── utils/createTypography.ts     # MODIFY: Support family prop in getStyle resolution
└── (no other source changes)

tests/                            # NEW: test directory
├── font-family.test.ts           # Unit tests for custom family resolution
└── theme-merge.test.ts           # Tests for theme merging with custom keys
```

**Structure Decision**: Single library project. Changes confined to 3 existing source files + new test files.

## Implementation Phases

### Phase 2: Implementation (via /speckit.tasks)

**Step 1: Tests first (TDD)**
- Write failing tests for custom family keys in theme
- Write failing tests for `family` prop resolution (theme key lookup + direct name fallback)
- Write failing tests for theme merging preserving custom keys
- Write failing tests for missing key fallback to `sans`

**Step 2: Type changes** (`src/types.ts`)
- Add index signature to `FontFamily`: `[key: string]: string | undefined`
- Change `TypographyScale.family` from `keyof FontFamily` to `string`
- Add `family?: string` to `TypographyProps`

**Step 3: Resolution logic** (`src/hooks/useTypographyStyle.ts`)
- Add `family` to destructured props
- When `family` prop is provided: resolve via `theme.fonts[family]` first, then fallback to `family` as direct font name
- Ensure variant-level family resolution unchanged

**Step 4: Factory resolution** (`src/utils/createTypography.ts`)
- Add `family` to destructured props in `getStyle`
- Apply same resolution logic as Step 3

**Step 5: Verify**
- Run all tests (should pass green)
- Run `tsc --noEmit` (type check)
- Run build (`npm run build` or `tsup`)

## Complexity Tracking

No violations. All constitution principles pass.
