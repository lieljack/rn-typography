# Data Model: Custom Font Family Support

## Entities

### FontFamily

**Current definition** (`src/types.ts`):
```typescript
interface FontFamily {
    sans: string;
    serif: string;
    mono: string;
    display?: string;
}
```

**Updated definition**:
```typescript
interface FontFamily {
    sans: string;
    serif: string;
    mono: string;
    display?: string;
    [key: string]: string | undefined;
}
```

**Fields**:
| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `sans` | `string` | Yes | Default sans-serif font family name |
| `serif` | `string` | Yes | Serif font family name |
| `mono` | `string` | Yes | Monospace font family name |
| `display` | `string` | No | Display/decorative font family name |
| `[key: string]` | `string \| undefined` | No | Arbitrary custom font family key |

**Validation rules**:
- Built-in keys (`sans`, `serif`, `mono`) must always be present in a valid theme
- Custom keys can be any non-empty string
- Values must be valid font name strings (already loaded externally)

### TypographyScale

**Current definition** (`src/types.ts`):
```typescript
interface TypographyScale {
    size: number;
    lineHeight: number;
    weight: TextStyle['fontWeight'];
    letterSpacing?: number;
    family?: keyof FontFamily;
    transform?: TextTransform;
}
```

**Updated definition**:
```typescript
interface TypographyScale {
    size: number;
    lineHeight: number;
    weight: TextStyle['fontWeight'];
    letterSpacing?: number;
    family?: string;
    transform?: TextTransform;
}
```

**Changes**:
- `family` field type changed from `keyof FontFamily` to `string` to accept custom family keys

### TypographyProps

**Current definition**: Does not have a `family` prop.

**Updated definition**: Add `family?: string` prop.

**Changes**:
- New `family` prop for per-instance font family override
- Accepts theme key (e.g., `"heading"`) or direct font name (e.g., `"CustomFont_400"`)

### TypographyTheme

No structural changes. The `fonts: FontFamily` field automatically supports custom keys via the updated `FontFamily` interface.

## Relationships

```
TypographyTheme
├── fonts: FontFamily          ← Extended with index signature
├── scale: TypographyScaleMap  ← Each scale entry references font family via string key
└── ...

TypographyProvider
└── theme: Partial<TypographyTheme>  ← Custom keys preserved through mergeTheme

createTypography(themeOverride)
└── Returns { theme, getStyle, getVariants }  ← Custom keys flow through to resolution
```

## Font Family Resolution Flow

```
1. From variant scale: theme.scale[variant].family → lookup in theme.fonts[key] → font name string
2. From prop override: props.family → lookup in theme.fonts[key] → fallback to string as font name
3. Missing key: fallback to theme.fonts.sans
```
