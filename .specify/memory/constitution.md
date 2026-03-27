<!--
SYNC IMPACT REPORT
==================
Version Change: 0.0.0 → 1.0.0

Modified Principles:
  - Initial constitution creation (no prior version)

Added Sections:
  - Core Principles (5 principles)
  - Technology Constraints
  - Development Workflow
  - Governance

Removed Sections:
  - None (initial version)

Templates Requiring Updates:
  ✅ .specify/templates/plan-template.md — Constitution Check section aligned
  ✅ .specify/templates/spec-template.md — Testing requirements aligned
  ✅ .specify/templates/tasks-template.md — TDD task patterns aligned

Deferred TODOs: None
-->

# rn-typography Constitution

This constitution governs all development for `rn-typography`, a TypeScript npm package providing a type-safe, customizable typography system for React Native and Expo applications.

## Core Principles

### I. Test-Driven Development (NON-NEGOTIABLE)

**Strict TDD Cycle MUST be followed for every feature:**

1. Write failing test(s) first — tests MUST fail before implementation
2. Implement minimal code to make test pass
3. Refactor while keeping tests green
4. Repeat

**Rules:**

- No implementation code is written without a failing test first
- All public API surface MUST have comprehensive test coverage
- Tests serve as documentation and specification
- Regression tests MUST be added for every bug fix
- Coverage threshold: 80% minimum, 90% target for critical paths

**Rationale:** TDD ensures correct behavior, documents usage, enables confident refactoring, and prevents regressions in a published package consumed by others.

### II. Type Safety First

**TypeScript rules:**

- `strict: true` enabled — no exceptions
- All public API MUST have explicit types — no implicit `any`
- Complex type logic MUST be tested via `expectTypeOf` or similar
- Generic constraints MUST be documented with examples
- Breaking type changes MUST trigger major version bump

**Rules:**

- Type errors are treated as runtime errors — CI MUST fail
- Exported types MUST be stable and versioned
- TypeScript declarations MUST be generated and included in package

**Rationale:** This is a TypeScript-first package. Consumers depend on accurate types for IDE autocomplete and compile-time safety. Poor typing erodes trust.

### III. Universal Compatibility

**React Native / Expo support:**

- Package MUST work in both bare React Native and Expo managed workflows
- Peer dependencies ONLY — no bundled React/React Native
- Platform-specific code MUST use `Platform.select` or separate files with `.ios`/`.android`/`.native` extensions
- Hermes and JSC engines MUST both be supported
- Metro bundler compatibility is mandatory

**Rules:**

- No native code dependencies unless absolutely necessary
- Web compatibility is a bonus but not required (native-first)
- Expo SDK versions MUST be tested in CI

**Rationale:** The package targets the React Native ecosystem which has unique constraints. Universal compatibility maximizes adoption and minimizes consumer issues.

### IV. Zero-Runtime-Overhead (where possible)

**Performance constraints:**

- Style resolution MUST happen at build time where feasible
- No heavy runtime computations on every render
- Memoization REQUIRED for computed values
- Bundle size MUST be monitored — tree-shaking must work
- Avoid dependencies that bloat bundle

**Rules:**

- Style objects SHOULD be static constants when possible
- Hooks MUST return stable references to prevent re-renders
- Performance-sensitive code MUST include benchmark tests

**Rationale:** Mobile apps have strict performance budgets. This library will be used in hot paths (every text component), so efficiency matters.

### V. Semantic Versioning & Breaking Changes

**Version policy:**

- MAJOR: Breaking API changes, dropped platform support, type changes
- MINOR: New features, non-breaking enhancements
- PATCH: Bug fixes, performance improvements, documentation

**Rules:**

- Breaking changes REQUIRE migration guide in CHANGELOG
- Deprecation warnings MUST precede removal by at least one minor version
- Changesets REQUIRED for all changes (via `@changesets/cli`)
- Pre-release versions (alpha/beta) MUST be published for major changes

**Rationale:** As a published npm package, we have a contract with consumers. Respect their time with clear versioning and migration paths.

## Technology Constraints

**MUST use:**

- TypeScript 5.x with strict mode
- React Native 0.73+ / React 18+
- Vitest for testing (not Jest — modern ESM support)
- tsup for building (dual ESM/CJS output)
- Changesets for versioning

**MUST NOT:**

- Depend on NativeWind, Uniwind, or HeroUI directly (peer/dev only)
- Include platform-specific native modules
- Expose internal utility functions as public API
- Use any bundler-specific features

## Development Workflow

**Quality Gates:**

1. Pre-commit: Format (Prettier) + Lint (ESLint) + Type check
2. Pre-push: Full test suite MUST pass
3. Pre-merge: Coverage check + Review approval
4. Pre-publish: Build + Pack dry-run + Changeset validation

**Required checks in CI:**

- TypeScript compilation (`tsc --noEmit`)
- ESLint with strict TypeScript rules
- Vitest with coverage reporting (80% threshold)
- Build produces valid ESM/CJS outputs
- Package size check (fail if >50KB gzipped)

**Branch naming:**

- `main` — production releases
- `feature/*` — new features (from issues)
- `fix/*` — bug fixes
- `docs/*` — documentation only

## Governance

**This constitution:**

- Is the supreme authority over all development decisions
- Supersedes individual preferences or expedience
- Amendments require PR with justification and team consensus

**Amendment process:**

1. Propose change via PR updating this file
2. Include rationale and impact assessment
3. Require 1 approval from maintainer
4. Update version and date stamps
5. Propagate changes to templates (see checklist in Sync Impact Report)

**Compliance:**

- All PRs MUST include constitution compliance statement
- Violations MUST be justified with documented trade-offs
- Regular review quarterly or after 3 major features

**Version**: 1.0.0 | **Ratified**: 2026-03-27 | **Last Amended**: 2026-03-27
