# Quickstart: Custom Font Family Support

## Prerequisites

- `rn-typography` installed in a React Native / Expo project
- Fonts loaded externally (e.g., via `expo-font` or `useFonts`)

## Usage 1: Custom Families via TypographyProvider

```tsx
import { TypographyProvider, H1, Body } from 'rn-typography';

function App() {
  return (
    <TypographyProvider
      theme={{
        fonts: {
          sans: 'Inter_400Regular',
          serif: 'Georgia',
          mono: 'Courier',
          display: 'PlayfairDisplay_700Bold',
          heading: 'Montserrat_700Bold',    // Custom key
          brand: 'Poppins_600SemiBold',     // Custom key
        },
        scale: {
          h1: { size: 32, lineHeight: 40, weight: '700', family: 'heading' },
          h2: { size: 28, lineHeight: 36, weight: '700', family: 'heading' },
        },
      }}
    >
      <H1>Uses Montserrat (custom "heading" family)</H1>
      <Body>Uses Inter (default "sans" family)</Body>
    </TypographyProvider>
  );
}
```

## Usage 2: Custom Families via createTypography

```typescript
import { createTypography } from 'rn-typography';

const { getStyle, getVariants } = createTypography({
  fonts: {
    sans: 'Inter_400Regular',
    serif: 'Georgia',
    mono: 'JetBrainsMono_400Regular',
    heading: 'Montserrat_700Bold',
  },
});

const h1Style = getStyle({ variant: 'h1' });
// h1Style.fontFamily === 'Montserrat_700Bold' (if scale maps h1 → heading)
```

## Usage 3: Per-Instance Override with family Prop

```tsx
import { Typography } from 'rn-typography';

// Uses a custom theme key
<Typography variant="body-md" family="brand">
  This text uses the "brand" font family from your theme.
</Typography>

// Uses a direct font name (bypasses theme lookup)
<Typography variant="body-md" family="CustomFont_400">
  This text uses a specific font directly.
</Typography>
```

## Verification

1. Render a `<Typography>` component with `family` pointing to a custom key
2. Verify `fontFamily` in the resolved style matches the expected font name
3. Verify missing keys fall back to `theme.fonts.sans`
4. Verify theme merging preserves custom keys
