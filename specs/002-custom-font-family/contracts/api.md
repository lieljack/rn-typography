# Public API Contract: Custom Font Family Support

This contract defines the public API surface affected by the custom font family feature.

## Type Changes

### FontFamily Interface

```typescript
// BEFORE
interface FontFamily {
    sans: string;
    serif: string;
    mono: string;
    display?: string;
}

// AFTER
interface FontFamily {
    sans: string;
    serif: string;
    mono: string;
    display?: string;
    [key: string]: string | undefined;
}
```

**Breaking?**: No. Existing code continues to work. The index signature is additive.

### TypographyScale.family

```typescript
// BEFORE
family?: keyof FontFamily;

// AFTER
family?: string;
```

**Breaking?**: No. `keyof FontFamily` with the new index signature resolves to `string`. Existing code using `'sans'`, `'serif'`, etc. remains valid.

### TypographyProps — new `family` prop

```typescript
// BEFORE (no family prop)
interface TypographyProps extends Omit<TextProps, 'style'> {
    variant?: TypographyVariant;
    // ... other props
}

// AFTER
interface TypographyProps extends Omit<TextProps, 'style'> {
    variant?: TypographyVariant;
    family?: string;  // NEW
    // ... other props
}
```

**Breaking?**: No. New optional prop with no default.

## Resolution Contract

### Font family resolution from variant scale

```
INPUT:  theme.scale[variant].family (string | undefined)
LOOKUP: theme.fonts[familyKey] (string | undefined)
OUTPUT: fontFamily string

RULES:
  - If family key exists in theme.fonts → use mapped value
  - If family key is undefined → use theme.fonts.sans
  - If family key is missing from theme.fonts → use theme.fonts.sans
```

### Font family resolution from prop override

```
INPUT:  props.family (string | undefined)
LOOKUP: theme.fonts[family] → if found, use mapped value
        else → use props.family as direct font name string
OUTPUT: fontFamily string

RULES:
  - If family prop matches a theme key → resolve via theme
  - If family prop does not match any theme key → use as direct font name
  - If family prop is undefined → use variant's family (variant resolution)
```

### Theme merging

```
INPUT:  base theme + override (Partial<TypographyTheme>)
MERGE:  { ...base, ...override, fonts: { ...base.fonts, ...override.fonts }, scale: { ...base.scale, ...override.scale } }
OUTPUT: Merged theme with all custom keys preserved
```

## Public Exports (unchanged)

All existing exports remain. The `FontFamily` type is already exported from `src/index.ts`.

No new exports are required for this feature.
