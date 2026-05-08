# rn-typescale

A customizable, type-safe typography system for React Native and Expo. Define your type scale once and consume it via components, hooks, or NativeWind / Tailwind CSS classes.

---

## Features

- **Type-safe** — fully typed variants for `display`, `heading`, `label`, and `paragraph` categories
- **Composable** — use the `<Typography>` base component, pre-built shorthand variants, or the `useTypography` hook
- **Themeable** — swap font families at runtime via `<TypographyProvider>`
- **NativeWind / Tailwind support** — generate Tailwind `fontSize` config from the same scale
- **Expo-ready** — built-in `useTypographyFonts` hook for `expo-font` loading

---

## Installation

```bash
npm install rn-typescale
# or
yarn add rn-typescale
```

### Peer Dependencies

Make sure these are installed in your project:

```bash
npm install react react-native expo-font
```

---

## Quick Start

### 1. Wrap your app with `TypographyProvider`

```tsx
import { TypographyProvider } from 'rn-typescale';

export default function App() {
  return (
    <TypographyProvider>
      <YourApp />
    </TypographyProvider>
  );
}
```

### 2. Use the shorthand components

```tsx
import { Display, Heading, Label, Paragraph } from 'rn-typescale';

export function HomeScreen() {
  return (
    <>
      <Display.Large>Welcome</Display.Large>
      <Heading.Medium>Today's Overview</Heading.Medium>
      <Paragraph.Medium>Here is some body text content.</Paragraph.Medium>
      <Label.Small>Last updated 5 min ago</Label.Small>
    </>
  );
}
```

---

## Custom Fonts

Pass your own font family names to `TypographyProvider`. The keys map to the three font weight roles used across the scale.

```tsx
<TypographyProvider
  fonts={{
    bold: 'Inter-Bold',       // used for Display & Heading
    medium: 'InterText-Medium', // used for Label
    regular: 'InterText-Regular', // used for Paragraph
  }}
>
  <YourApp />
</TypographyProvider>
```

### Loading fonts with Expo

Use the `useTypographyFonts` hook alongside `expo-font`:

```tsx
import { useTypographyFonts, TypographyProvider } from 'rn-typescale';

const fontAssets = {
  bold:    require('./assets/fonts/Inter-Bold.ttf'),
  medium:  require('./assets/fonts/InterText-Medium.ttf'),
  regular: require('./assets/fonts/InterText-Regular.ttf'),
};

const fontNames = {
  bold: 'Inter-Bold',
  medium: 'InterText-Medium',
  regular: 'InterText-Regular',
};

export default function App() {
  const [loaded, error] = useTypographyFonts(fontAssets, fontNames);

  if (!loaded && !error) return null;

  return (
    <TypographyProvider fonts={fontNames}>
      <YourApp />
    </TypographyProvider>
  );
}
```

---

## Components

### `<Typography>` (base component)

The low-level component that accepts explicit `category` and `size` props. All shorthand variants are built on top of this.

```tsx
import { Typography } from 'rn-typescale';

<Typography category="heading" size="large">Hello</Typography>
<Typography category="paragraph" size="small" style={{ color: 'gray' }}>
  Supporting text
</Typography>
```

### Shorthand Variants

Pre-built components for every token in the scale. All props from React Native's `<Text>` are forwarded.

| Component | Sizes |
|---|---|
| `Display` | `Large`, `Medium`, `Small`, `XSmall` |
| `Heading` | `XXLarge`, `XLarge`, `Large`, `Medium`, `Small`, `XSmall` |
| `Label` | `Large`, `Medium`, `Small`, `XSmall` |
| `Paragraph` | `Large`, `Medium`, `Small`, `XSmall` |

```tsx
<Display.XSmall style={{ color: '#111' }}>Section Title</Display.XSmall>
<Heading.XXLarge numberOfLines={1}>Truncated Long Heading</Heading.XXLarge>
<Label.Medium>Form field label</Label.Medium>
```

---

## Hooks

### `useTypography(category, size)`

Returns the `TextStyle` object for a given token. Useful when you need to apply typography styles to non-text elements or compose styles manually.

```tsx
import { useTypography } from 'rn-typescale';

function MyComponent() {
  const style = useTypography('label', 'medium');
  return <TextInput style={[style, { borderWidth: 1 }]} />;
}
```

### `useTypographyContext()`

Access the resolved font config and full type scale directly from the context.

```tsx
import { useTypographyContext } from 'rn-typescale';

function Debug() {
  const { fonts, typeScale } = useTypographyContext();
  console.log(fonts.bold); // 'Inter-Bold'
  console.log(typeScale.heading.large); // { fontSize: 32, lineHeight: 40, fontFamily: 'Inter-Bold' }
}
```

---

## Type Scale Tokens

### Display

| Size | `fontSize` | `lineHeight` | Font weight |
|---|---|---|---|
| `large` | 96 | 112 | Bold |
| `medium` | 52 | 64 | Bold |
| `small` | 44 | 52 | Bold |
| `xSmall` | 36 | 44 | Bold |

### Heading

| Size | `fontSize` | `lineHeight` | Font weight |
|---|---|---|---|
| `xxLarge` | 40 | 52 | Bold |
| `xLarge` | 36 | 44 | Bold |
| `large` | 32 | 40 | Bold |
| `medium` | 28 | 36 | Bold |
| `small` | 24 | 32 | Bold |
| `xSmall` | 20 | 28 | Bold |

### Label

| Size | `fontSize` | `lineHeight` | Font weight |
|---|---|---|---|
| `large` | 18 | 24 | Medium |
| `medium` | 16 | 20 | Medium |
| `small` | 14 | 16 | Medium |
| `xSmall` | 12 | 16 | Medium |

### Paragraph

| Size | `fontSize` | `lineHeight` | Font weight |
|---|---|---|---|
| `large` | 18 | 28 | Regular |
| `medium` | 16 | 24 | Regular |
| `small` | 14 | 20 | Regular |
| `xSmall` | 12 | 20 | Regular |

---

## NativeWind / Tailwind CSS

Use `buildNativeWindTypography()` to generate Tailwind-compatible `fontSize` entries from the same token scale.

```js
// tailwind.config.js
const { buildNativeWindTypography } = require('rn-typescale/nativewind');

module.exports = {
  theme: {
    extend: {
      ...buildNativeWindTypography(),
      fontFamily: {
        'inter-bold':    ['Inter-Bold'],
        'inter-medium':  ['InterText-Medium'],
        'inter-regular': ['InterText-Regular'],
      },
    },
  },
};
```

This generates class names following the pattern `text-{category}-{size}`:

```tsx
<Text className="text-heading-large font-inter-bold">Hello</Text>
<Text className="text-paragraph-medium font-inter-regular">Body text</Text>
```

Available classes:

```
text-display-large    text-display-medium   text-display-small    text-display-xSmall
text-heading-xxLarge  text-heading-xLarge   text-heading-large    text-heading-medium
text-heading-small    text-heading-xSmall
text-label-large      text-label-medium     text-label-small      text-label-xSmall
text-paragraph-large  text-paragraph-medium text-paragraph-small  text-paragraph-xSmall
```

---

## TypeScript

All types are exported and fully inferred:

```ts
import type {
  FontFamilyConfig,
  TypeCategory,
  DisplaySize,
  HeadingSize,
  LabelSize,
  ParagraphSize,
  TypographyProps,
  TypographyProviderProps,
} from 'rn-typescale';
```

---

## Default Font Families

The package ships with `UberMove` as the default font family. You almost certainly want to override this with your own fonts via `TypographyProvider`.

| Role | Default font name |
|---|---|
| `bold` | `UberMove-Bold` |
| `medium` | `UberMoveText-Medium` |
| `regular` | `UberMoveText-Regular` |

---

## License

MIT