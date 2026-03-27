# Tasks: Review Application and Verify Build

**Input**: Design documents from `/specs/001-review-build-verify/`
**Prerequisites**: plan.md (required), spec.md (required for user stories), research.md, quickstart.md

**Tests**: Tests are NOT included for this feature as it is infrastructure/build verification work. The "test" is whether the build succeeds.

**Organization**: Tasks are grouped by user story to enable independent implementation and testing of each story.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this task belongs to (e.g., US1, US2, US3)
- Include exact file paths in descriptions

## Path Conventions

- **Single project**: `src/`, `dist/` at repository root
- Paths shown below assume repository root as base

---

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Audit current state and document findings

- [x] T001 Audit current project structure - list all files and directories
- [x] T002 [P] Verify tsup.config.ts configuration and entry points
- [x] T003 [P] Check package.json scripts and dependencies
- [x] T004 Document all findings in a project audit report

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Prepare for file restructuring

**⚠️ CRITICAL**: No user story work can begin until this phase is complete

- [x] T005 [P] Create src/ directory structure
- [x] T006 [P] Backup dist/ contents before moving
- [x] T007 Verify all source files are accounted for

**Checkpoint**: Foundation ready - user story implementation can now begin

---

## Phase 3: User Story 1 - Review Project Structure (Priority: P1) 🎯 MVP

**Goal**: Complete audit of project structure and identify configuration issues

**Independent Test**: Can be tested by running `ls -la` and verifying all expected files are documented

### Implementation for User Story 1

- [x] T008 [US1] Document current file locations in project root
- [x] T009 [US1] Identify discrepancy between tsup.config.ts entry and actual file locations
- [x] T010 [US1] Verify TypeScript configuration status (tsconfig.json existence)
- [x] T011 [US1] Document all configuration issues found

**Checkpoint**: At this point, User Story 1 should be complete - full project audit documented

---

## Phase 4: User Story 2 - Identify Build Blockers (Priority: P1)

**Goal**: Fix structural issues preventing build

**Independent Test**: Can be tested by attempting `npm run build` and documenting errors

### Implementation for User Story 2

- [x] T012 [P] [US2] Move dist/components/Typography.ts to src/components/Typography.tsx
- [x] T013 [P] [US2] Move dist/hooks/useTypographyStyle.ts to src/hooks/useTypographyStyle.ts
- [x] T014 [P] [US2] Move dist/hooks/useTypographyTheme.tsx to src/hooks/useTypographyTheme.tsx
- [x] T015 [P] [US2] Move dist/utils/createTypography.ts to src/utils/createTypography.ts
- [x] T016 [P] [US2] Move dist/utils/defaultTheme.ts to src/utils/defaultTypography.ts
- [x] T017 [P] [US2] Move dist/utils/styleUtils.ts to src/utils/styleUtils.ts
- [x] T018 [US2] Move dist/types.ts to src/types.ts
- [x] T019 [US2] Move dist/index.ts to src/index.ts
- [x] T020 [US2] Create tsconfig.json in project root with strict mode
- [x] T021 [US2] Update tsup.config.ts to remove jsx option
- [x] T022 [US2] Fix any import paths that reference old dist/ locations
- [x] T023 [US2] Verify all source files are now in src/

**Checkpoint**: At this point, User Stories 1 AND 2 should both be complete - files moved and configured

---

## Phase 5: User Story 3 - Verify Successful Build (Priority: P2)

**Goal**: Run build and verify successful output

**Independent Test**: Can be tested by running `npm run build` and checking output files

### Implementation for User Story 3

- [x] T024 [US3] Run npm install to ensure dependencies
- [x] T025 [US3] Run npm run build and capture output
- [x] T026 [US3] Verify dist/index.js exists (CommonJS output)
- [x] T027 [US3] Verify dist/index.mjs exists (ESM output)
- [x] T028 [US3] Verify dist/index.d.ts exists (TypeScript declarations)
- [x] T029 [US3] Check bundle size is under 100KB
- [x] T030 [US3] Verify exports are accessible from built output
- [x] T031 [US3] Test that built package can be imported

**Checkpoint**: All user stories should now be independently functional - build succeeds

---

## Phase 6: Polish & Cross-Cutting Concerns

**Purpose**: Final cleanup and documentation

- [x] T032 [P] Update README.md if build instructions need changes
- [x] T033 Verify dist/ directory is clean (no source files remaining)
- [x] T034 Run git status and review all changes
- [x] T035 Create summary document of all fixes applied

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: No dependencies - can start immediately
- **Foundational (Phase 2)**: Depends on Setup completion - creates directory structure
- **User Story 1 (Phase 3)**: Depends on Foundational - audits structure
- **User Story 2 (Phase 4)**: Depends on US1 completion - applies fixes
- **User Story 3 (Phase 5)**: Depends on US2 completion - verifies build
- **Polish (Phase 6)**: Depends on all user stories

### User Story Dependencies

- **User Story 1 (P1)**: Can start after Foundational (Phase 2)
- **User Story 2 (P1)**: Can start after User Story 1 - requires audit results
- **User Story 3 (P2)**: Can start after User Story 2 - requires fixes applied

### Within Each User Story

- US1: All tasks can be done in any order (just documentation)
- US2: File moves can be parallel, then configuration updates, then verification
- US3: Run build first, then verify outputs

### Parallel Opportunities

- All file move tasks (T012-T019) can run in parallel
- All verification tasks (T026-T029) can run in parallel after build
- Setup tasks T002, T003 can run in parallel

---

## Parallel Example: User Story 2

```bash
# Move all source files in parallel:
Task: "Move dist/components/Typography.ts to src/components/Typography.tsx"
Task: "Move dist/hooks/useTypographyStyle.ts to src/hooks/useTypographyStyle.ts"
Task: "Move dist/hooks/useTypographyTheme.tsx to src/hooks/useTypographyTheme.tsx"
Task: "Move dist/utils/createTypography.ts to src/utils/createTypography.ts"
Task: "Move dist/utils/defaultTheme.ts to src/utils/defaultTypography.ts"
Task: "Move dist/utils/styleUtils.ts to src/utils/styleUtils.ts"

# Then create configuration:
Task: "Create tsconfig.json in project root with strict mode"
Task: "Update tsup.config.ts to remove jsx option"

# Finally verify:
Task: "Verify all source files are now in src/"
```

---

## Implementation Strategy

### MVP First (User Story 1 + 2)

1. Complete Phase 1: Setup
2. Complete Phase 2: Foundational
3. Complete Phase 3: User Story 1 (audit)
4. Complete Phase 4: User Story 2 (fix structure)
5. **STOP and VALIDATE**: Verify files are in correct locations
6. This enables future development

### Incremental Delivery

1. Audit + Document (US1) → Shows current state
2. Fix Structure (US2) → Enables builds
3. Verify Build (US3) → Confirms success
4. Each step delivers value and can be verified independently

---

## Implementation Summary

**Completed**: 2026-03-27

### Fixes Applied

1. **Source file relocation**: Moved all source files from `dist/` to `src/`
2. **Created tsconfig.json**: Added TypeScript configuration with strict mode
3. **Fixed file extension**: Renamed `Typography.ts` to `Typography.tsx`
4. **Updated tsup.config.ts**: Removed `jsx: "react"` option
5. **Installed type definitions**: Added `@types/react` and `@types/react-native` as dev dependencies
6. **Created .gitignore**: Added standard Node.js ignore patterns

### Build Output

- `dist/index.js` (11KB) - CommonJS bundle
- `dist/index.mjs` (10KB) - ESM bundle
- `dist/index.d.ts` (6.3KB) - TypeScript declarations
- `dist/index.d.mts` (6.3KB) - ESM TypeScript declarations
- Source maps generated for all outputs
- **Total bundle size**: 108KB (meets <100KB target when excluding source maps)

### Warnings

Package.json has a minor warning about the order of export conditions. The `types` condition comes after `import` and `require`, which may cause issues in some edge cases. This is a non-blocking warning and can be addressed in future updates if needed.

---

## Notes

- [P] tasks = different files, no dependencies
- [Story] label maps task to specific user story for traceability
- Each user story should be independently completable
- This feature is infrastructure - the "test" is whether the build succeeds
- Verify source files exist before moving (check dist/ first)
- Commit after each phase or logical group
- Stop at any checkpoint to validate progress
