# Research: Custom Font Family Support

## Context

The `rn-typography` library currently restricts font family keys to exactly 4 predefined categories (`sans`, `serif`, `mono`, `display?`). The feature request is to allow arbitrary custom font family keys so developers can map typography variants to any font they choose.

## Technical Decisions

### Decision 1: How to extend `FontFamily` to accept custom keys

**Decision**: Use a TypeScript index signature `[key: string]: string` on the `FontFamily` interface.

**Rationale**:
- Simplest approach with minimal API surface change
- Maintains backwards compatibility (existing `sans`, `serif`, `mono`, `display` keys still work)
- Aligns with the spec's FR-001 requirement for arbitrary string keys
- The `mergeTheme` utility already uses shallow spread (`{ ...base.fonts, ...override.fonts }`), which naturally supports additional keys with an index signature

**Alternatives considered**:
- **Generic type parameter on `TypographyTheme`**: Would provide better autocomplete for custom keys but requires changing `createTypography` and `TypographyProvider` signatures, increasing complexity significantly. Better suited as a future enhancement.
- **`Record<string, string>`**: Too loose — loses the semantic meaning of the built-in keys entirely.
- **Intersection type (`FontFamily & Record<string, string>`)**: Equivalent to index signature approach but more verbose.

### Decision 2: How to handle `TypographyScale.family` type

**Decision**: Change from `keyof FontFamily` to `string`.

**Rationale**:
- `keyof FontFamily` with an index signature resolves to `string` anyway
- Makes the intent explicit
- Allows both theme keys and direct font name strings

### Decision 3: How to handle `TypographyProps.family` prop

**Decision**: Add `family?: string` to `TypographyProps`.

**Rationale**:
- The `family` prop does not currently exist on `TypographyProps` — it needs to be added
- When `family` is provided as a prop, resolve it first as a theme key lookup, then fall back to treating it as a direct font name string
- This dual-resolution approach supports both use cases from User Story 2

### Decision 4: Font family resolution logic update

**Decision**: When resolving `family` from a prop override (not from variant scale), check theme keys first, then use the string directly as a font family name.

**Rationale**:
- If `family="heading"` is passed and `heading` exists in `theme.fonts`, resolve to the mapped value
- If `family="CustomFont_400"` is passed and it doesn't match any theme key, use it as-is
- This is intuitive: named keys take priority, raw strings work as fallback

### Decision 5: Testing approach

**Decision**: Use Vitest (per constitution) with tests covering:
- Custom family keys in theme configuration
- Variant assignment to custom families
- Prop-level `family` override with theme key lookup
- Prop-level `family` override with direct font name
- Theme merging preserves custom keys
- Fallback behavior for missing keys

**Rationale**: Constitution mandates TDD with 80%+ coverage. Tests must be written before implementation.

## Summary

All technical unknowns resolved. The approach is a backwards-compatible extension of the `FontFamily` interface with an index signature, a new `family` prop, and updated resolution logic. No new dependencies required. No breaking changes to existing API.
