# Tasks: Custom Font Family Support

**Input**: Design documents from `/specs/002-custom-font-family/`
**Prerequisites**: plan.md ✅, spec.md ✅, research.md ✅, data-model.md ✅, contracts/api.md ✅

**Tests**: REQUIRED — constitution mandates TDD (write failing tests first)

**Organization**: Tasks are grouped by user story to enable independent implementation and testing.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this task belongs to (US1, US2, US3)

---

## Phase 1: Setup

**Purpose**: Configure testing infrastructure (constitution mandates Vitest)

- [x] T001 Install Vitest and configure test script in package.json
- [x] T002 [P] Create vitest.config.ts with React Native module aliasing

---

## Phase 2: User Story 1 — Define Custom Font Family Keys (Priority: P1) MVP

**Goal**: Extend `FontFamily` to accept arbitrary string keys so developers can register custom font family categories beyond `sans`, `serif`, `mono`, `display`.

**Independent Test**: Configure a theme with `fonts: { heading: 'PlayfairDisplay_Bold', sans: 'Inter', serif: 'Georgia', mono: 'Courier' }`, assign a variant `family: 'heading'` in the scale, verify resolved `fontFamily` is `'PlayfairDisplay_Bold'`.

### Tests for User Story 1 (TDD — write first, must fail)

- [x] T003 [P] [US1] Write tests for custom family keys in theme config and variant resolution in tests/font-family.test.ts
- [x] T004 [P] [US1] Write tests for theme merging preserving custom keys and missing key fallback in tests/theme-merge.test.ts

### Implementation for User Story 1

- [x] T005 [US1] Extend FontFamily with index signature, change TypographyScale.family to string in src/types.ts
- [x] T006 [US1] Update font family resolution in useTypographyStyle to handle custom keys in src/hooks/useTypographyStyle.ts
- [x] T007 [US1] Update font family resolution in createTypography to handle custom keys in src/utils/createTypography.ts

**Checkpoint**: Custom family keys work in theme config, variant scale resolution, and theme merging. Run `npx vitest run` — all tests should pass green.

---

## Phase 3: User Story 2 — Override Font Family via Typography Props (Priority: P2)

**Goal**: Add a `family` prop to `TypographyProps` for per-instance font family override, supporting both theme key lookup and direct font name strings.

**Independent Test**: Render `<Typography family="heading">` with a theme containing `heading: 'PlayfairDisplay_Bold'`, verify `fontFamily` resolves correctly. Also test `<Typography family="CustomFont_400">` without a matching theme key.

### Tests for User Story 2 (TDD — write first, must fail)

- [x] T008 [US2] Write tests for family prop resolution (theme key lookup + direct name fallback) in tests/font-family.test.ts

### Implementation for User Story 2

- [x] T009 [US2] Add `family?: string` to TypographyProps in src/types.ts
- [x] T010 [US2] Add family prop to useTypographyStyle with dual-resolution logic in src/hooks/useTypographyStyle.ts
- [x] T011 [US2] Add family prop to getStyle resolution in createTypography in src/utils/createTypography.ts

**Checkpoint**: Family prop works on both `<Typography>` components and `createTypography().getStyle()`. Run `npx vitest run` — all tests pass.

---

## Phase 4: User Story 3 — Type-Safe Custom Family Keys (Priority: P3)

**Goal**: Ensure TypeScript provides autocomplete for built-in family keys and accepts custom keys without type errors.

**Independent Test**: TypeScript compiles without errors when using custom family keys in theme config, variant scales, and the `family` prop. Built-in keys (`sans`, `serif`, `mono`, `display`) still get autocomplete.

### Implementation for User Story 3

- [x] T012 [P] [US3] Verify TypeScript compilation with custom family key usage in src/types.ts
- [x] T013 [US3] Verify existing public API exports remain unchanged in src/index.ts

**Checkpoint**: `tsc --noEmit` passes. No breaking changes to exported types.

---

## Phase 5: Polish & Verification

**Purpose**: Final validation that everything works end-to-end

- [x] T014 Run full test suite — all tests pass in tests/
- [x] T015 Run TypeScript type check — no errors
- [x] T016 Run build — produces valid ESM/CJS output

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: No dependencies — start immediately
- **US1 (Phase 2)**: Depends on Setup completion (Vitest configured)
- **US2 (Phase 3)**: Depends on US1 (extends same type/resolution infrastructure)
- **US3 (Phase 4)**: Depends on US1 + US2 (verifies type safety across all changes)
- **Polish (Phase 5)**: Depends on all stories complete

### User Story Dependencies

- **US1 (P1)**: No story dependencies — core capability, start first
- **US2 (P2)**: Depends on US1 — `TypographyProps.family` extends the type system changed in US1
- **US3 (P3)**: Depends on US1 + US2 — verification of type safety across full feature

### Parallel Opportunities

- T003 + T004 (separate test files) can run in parallel
- T009 + T010 + T011 are sequential (same files as US1 changes)
- T012 + T013 can run in parallel
- T014 + T015 can run in parallel

### Parallel Example: Phase 2 Tests

```bash
# Launch both test files together:
Task: "Write tests for custom family resolution in tests/font-family.test.ts"
Task: "Write tests for theme merging in tests/theme-merge.test.ts"
```

---

## Implementation Strategy

### MVP First (User Story 1 Only)

1. Complete Phase 1: Setup (Vitest)
2. Complete Phase 2: User Story 1 (type changes + resolution + tests)
3. **STOP and VALIDATE**: `npx vitest run` passes, `tsc --noEmit` passes
4. Custom font family keys work end-to-end — this is the MVP

### Incremental Delivery

1. Setup + US1 → Custom family keys in themes work (MVP!)
2. Add US2 → Family prop on components works
3. Add US3 → Type safety verified
4. Polish → Build passes, all green

### Total Tasks: 16

| Phase | Tasks | Story |
|-------|-------|-------|
| Setup | 2 | — |
| US1 | 5 | Define Custom Font Family Keys |
| US2 | 4 | Override Font Family via Props |
| US3 | 2 | Type-Safe Custom Family Keys |
| Polish | 3 | — |

---

## Notes

- Constitution mandates TDD: tests MUST be written before implementation and MUST fail first
- All source changes are confined to 3 files: `src/types.ts`, `src/hooks/useTypographyStyle.ts`, `src/utils/createTypography.ts`
- No new dependencies beyond Vitest (dev dependency only)
- No breaking changes — this is a minor version bump
- `mergeTheme` in `src/utils/styleUtils.ts` already handles custom keys via spread — no changes needed
