# Feature Specification: Custom Font Family Support

**Feature Branch**: `002-custom-font-family`
**Created**: 2026-03-27
**Status**: Draft
**Input**: User description: "i want to be able to use pass custom fonts to be used as font family"

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Define Custom Font Family Keys (Priority: P1)

A developer using rn-typography wants to register custom font family categories beyond the built-in `sans`, `serif`, `mono`, and `display` keys. For example, they want to define a `heading` font family that maps to a brand-specific typeface, and then assign variants to use that custom family.

**Why this priority**: This is the core capability the feature enables. Without this, developers are locked into the four predefined categories and cannot map typography variants to their own font family groupings.

**Independent Test**: Can be fully tested by configuring a theme with a custom font family key (e.g., `heading: 'PlayfairDisplay_Bold'`), assigning a variant to use that family, and verifying the resolved style contains the correct `fontFamily` value.

**Acceptance Scenarios**:

1. **Given** a developer configures a theme with `{ fonts: { heading: 'PlayfairDisplay_Bold', sans: 'Inter', serif: 'Georgia', mono: 'Courier' } }`, **When** a variant is assigned `family: 'heading'` in the scale, **Then** the resolved style uses `fontFamily: 'PlayfairDisplay_Bold'`
2. **Given** a developer merges a theme that adds a custom family key `brand: 'Montserrat'`, **When** the theme is merged, **Then** the custom key is preserved and accessible alongside the built-in keys
3. **Given** a developer uses `createTypography()` with custom font families, **When** they call `getStyle()` or `getVariants()`, **Then** custom family mappings resolve correctly without errors

### User Story 2 - Override Font Family via Typography Props (Priority: P2)

A developer wants to override the font family on individual `<Typography>` components or through `getStyle()` calls, including using custom family keys or passing a direct font name string.

**Why this priority**: Per-instance overrides provide flexibility for one-off styling without modifying the theme. This makes the library useful for ad-hoc typography needs.

**Independent Test**: Can be tested by rendering a `<Typography>` component with a `family` prop pointing to a custom key, and verifying the rendered text uses the correct font family.

**Acceptance Scenarios**:

1. **Given** a theme with custom family `heading: 'PlayfairDisplay_Bold'`, **When** a developer renders `<Typography family="heading">`, **Then** the text uses `fontFamily: 'PlayfairDisplay_Bold'`
2. **Given** a developer passes a direct font name string (e.g., `family="CustomFont_400"`), **When** the style is resolved, **Then** the `fontFamily` is set to that string directly

### User Story 3 - Type-Safe Custom Family Keys (Priority: P3)

A developer using TypeScript wants autocomplete and type checking for custom font family keys when configuring themes, assigning `family` in variant scales, or using the `family` prop on components.

**Why this priority**: Type safety is a core value proposition of rn-typography. Custom family keys should integrate seamlessly with TypeScript's type system so developers get compile-time feedback rather than silent runtime fallbacks.

**Independent Test**: Can be tested by verifying that TypeScript provides autocomplete for custom family keys defined in the theme, and reports errors for non-existent family keys.

**Acceptance Scenarios**:

1. **Given** a developer defines custom family keys in their theme, **When** they type `family="` in a component or scale definition, **Then** TypeScript suggests all available family keys (built-in and custom)
2. **Given** a developer references a family key that does not exist in their theme, **When** TypeScript checks the code, **Then** a type error is reported

### Edge Cases

- What happens when a variant references a family key that does not exist in the theme? (Current behavior: falls back to `theme.fonts.sans`)
- What happens when merging themes where one theme adds a custom family key and another does not reference it?
- How does the system handle an empty or undefined `fonts` object?

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: The `FontFamily` interface MUST accept arbitrary string keys beyond the built-in `sans`, `serif`, `mono`, and `display` categories
- **FR-002**: The `TypographyScale.family` field MUST accept any string key (not limited to `keyof FontFamily` with a fixed set)
- **FR-003**: The font family resolution logic MUST look up custom family keys in the theme's `fonts` map and resolve them to the corresponding font name string
- **FR-004**: The `family` prop on `<Typography>` and in `getStyle()` calls MUST accept both custom family keys and direct font name strings
- **FR-005**: Theme merging MUST preserve custom font family keys when combining partial theme overrides
- **FR-006**: When a referenced family key does not exist in the theme, the system MUST fall back to the `sans` font family (preserving current behavior)
- **FR-007**: The `createTypography()` factory MUST support custom font families in its configuration
- **FR-008**: The `TypographyProvider` MUST support custom font families in its theme prop

### Key Entities *(include if feature involves data)*

- **FontFamily**: A mapping from family category names to font name strings. Currently fixed to `sans`, `serif`, `mono`, `display?`. Will be extended to accept arbitrary string keys.
- **TypographyScale**: Per-variant definition that includes a `family` field referencing a key in the FontFamily map.
- **TypographyTheme**: The full theme object containing the `fonts: FontFamily` mapping among other configuration.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: Developers can define any number of custom font family keys in their theme configuration without modifying library source code
- **SC-002**: All 24 built-in typography variants can be reassigned to custom font family keys via theme configuration
- **SC-003**: Font family resolution for custom keys produces the same behavior as built-in keys (correct lookup, fallback to sans)
- **SC-004**: TypeScript provides autocomplete for custom family keys when using the Provider-based API
- **SC-005**: Theme merging preserves all custom font family keys across partial overrides

## Assumptions

- Font loading (e.g., via `expo-font` or `useFonts`) happens externally before the app renders; this feature does not include font loading capabilities
- The built-in `sans`, `serif`, `mono`, and `display` family keys remain as sensible defaults that ship with the library
- Developers using the factory-based API (`createTypography`) are responsible for providing a complete `FontFamily` type if they want type safety for custom keys
- The fallback behavior when a family key is not found (fall back to `sans`) is acceptable and does not need to be configurable
