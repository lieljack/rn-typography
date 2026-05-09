# rn-typescale

A customizable, type-safe typography system for React Native and Expo. Define your type scale once and consume it via components, hooks, or NativeWind / Tailwind CSS classes.

---

## Features

- **Type-safe** — fully typed variants for `display`, `heading`, `label`, and `paragraph` categories
- **Composable** — use the `<Typography>` base component, pre-built shorthand variants, or the `useTypography` hook
- **Themeable** — swap font families at runtime via `<TypographyProvider>`
- **Zero boilerplate font loading** — pass font sources directly to the provider; it handles loading and blocks rendering until ready
- **Google Fonts support** — works seamlessly with `@expo-google-fonts`
- **Framework-agnostic loaders** — built-in loaders for Expo, bare React Native CLI, and system fonts; bring your own with a simple hook interface
- **NativeWind / Tailwind support** — generate Tailwind `fontSize` config from the same scale
- **Backwards compatible** — existing `fonts` prop still works if you manage loading yourself

---

## Installation

```bash
npm install rn-typescale
# or
yarn add rn-typescale
```

### Peer Dependencies

```bash
npm install react react-native expo-font
```

---

## Quick Start

### 1. Wrap your app with `TypographyProvider`

```tsx
import { TypographyProvider, createExpoFontLoader } from 'rn-typescale';
import { Inter_700Bold, Inter_500Medium, Inter_400Regular } from '@expo-google-fonts/inter';

export default function App() {
  return (
    <TypographyProvider
      loader={createExpoFontLoader()}
      fontSources={{
        bold:    { type: 'google', fontObject: { Inter_700Bold },    name: 'Inter_700Bold' },
        medium:  { type: 'google', fontObject: { Inter_500Medium },  name: 'Inter_500Medium' },
        regular: { type: 'google', fontObject: { Inter_400Regular }, name: 'Inter_400Regular' },
      }}
      fallback={<SplashScreen />}
      onFontsLoaded={() => SplashScreen.hideAsync()}
    >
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

## Font Loading

The provider supports three font source types and three built-in loaders. Mix and match as needed.

### Font source types

| Type | Description |
|---|---|
| `'google'` | A font from `@expo-google-fonts` |
| `'asset'` | A local `.ttf` / `.otf` file bundled with your app |
| `'system'` | A font already available on the device — no loading needed |

### Google Fonts (Expo)

Install the font package from `@expo-google-fonts`:

```bash
npx expo install @expo-google-fonts/inter
```

```tsx
import { Inter_700Bold, Inter_500Medium, Inter_400Regular } from '@expo-google-fonts/inter';
import { TypographyProvider, createExpoFontLoader } from 'rn-typescale';

<TypographyProvider
  loader={createExpoFontLoader()}
  fontSources={{
    bold:    { type: 'google', fontObject: { Inter_700Bold },    name: 'Inter_700Bold' },
    medium:  { type: 'google', fontObject: { Inter_500Medium },  name: 'Inter_500Medium' },
    regular: { type: 'google', fontObject: { Inter_400Regular }, name: 'Inter_400Regular' },
  }}
  fallback={<SplashScreen />}
  onFontsLoaded={() => SplashScreen.hideAsync()}
>
  <App />
</TypographyProvider>
```

### Local Asset Files (Expo)

```tsx
import { TypographyProvider, createExpoFontLoader } from 'rn-typescale';

<TypographyProvider
  loader={createExpoFontLoader({
    bold:    'Inter-Bold',
    medium:  'Inter-Medium',
    regular: 'Inter-Regular',
  })}
  fontSources={{
    bold:    { type: 'asset', file: require('./assets/fonts/Inter-Bold.ttf') },
    medium:  { type: 'asset', file: require('./assets/fonts/Inter-Medium.ttf') },
    regular: { type: 'asset', file: require('./assets/fonts/Inter-Regular.ttf') },
  }}
  fallback={<SplashScreen />}
>
  <App />
</TypographyProvider>
```

### Mixed Sources

You can mix source types across the three roles:

```tsx
import { Inter_700Bold } from '@expo-google-fonts/inter';

<TypographyProvider
  loader={createExpoFontLoader({ medium: 'Inter-Medium', regular: 'Inter-Regular' })}
  fontSources={{
    bold:    { type: 'google', fontObject: { Inter_700Bold }, name: 'Inter_700Bold' },
    medium:  { type: 'asset', file: require('./assets/fonts/Inter-Medium.ttf') },
    regular: { type: 'system', name: 'System' },
  }}
>
  <App />
</TypographyProvider>
```

### System Fonts

System fonts require no loading step and are always immediately available:

```tsx
import { TypographyProvider, createSystemFontLoader } from 'rn-typescale';

<TypographyProvider
  loader={createSystemFontLoader()}
  fontSources={{
    bold:    { type: 'system', name: 'Georgia' },
    medium:  { type: 'system', name: 'Georgia' },
    regular: { type: 'system', name: 'Georgia' },
  }}
>
  <App />
</TypographyProvider>
```

### Bare React Native CLI

For projects without Expo, use `createRNFontLoader`. Pass any object that implements `{ loadAsync(map): Promise<void> }`:

```tsx
import * as Font from 'expo-font';
import { TypographyProvider, createRNFontLoader } from 'rn-typescale';

<TypographyProvider
  loader={createRNFontLoader(Font, {
    bold:    'Inter-Bold',
    medium:  'Inter-Medium',
    regular: 'Inter-Regular',
  })}
  fontSources={{
    bold:    { type: 'asset', file: require('./assets/fonts/Inter-Bold.ttf') },
    medium:  { type: 'asset', file: require('./assets/fonts/Inter-Medium.ttf') },
    regular: { type: 'asset', file: require('./assets/fonts/Inter-Regular.ttf') },
  }}
>
  <App />
</TypographyProvider>
```

### Custom Loader

A loader is just a React hook with this signature:

```ts
type FontLoader = (sources: FontSourceConfig) => {
  fonts: FontFamilyConfig;
  loaded: boolean;
  error: Error | null;
};
```

Write your own to integrate with any font loading library:

```ts
import { FontLoader } from 'rn-typescale';

const useMyCustomLoader: FontLoader = (sources) => {
  // load fonts however you like
  return { fonts: { bold: '...', medium: '...', regular: '...' }, loaded: true, error: null };
};

<TypographyProvider loader={useMyCustomLoader} fontSources={...} />
```

### Callbacks

The provider exposes `onFontsLoaded` and `onFontError` for reacting to loading state:

```tsx
<TypographyProvider
  loader={createExpoFontLoader()}
  fontSources={...}
  onFontsLoaded={() => SplashScreen.hideAsync()}
  onFontError={(err) => crashlytics().recordError(err)}
>
```

### Self-managed Loading (legacy)

If you prefer to handle font loading yourself, pass resolved font family name strings directly. This is the original API and remains fully supported:

```tsx
<TypographyProvider
  fonts={{
    bold:    'Inter-Bold',
    medium:  'Inter-Medium',
    regular: 'Inter-Regular',
  }}
>
  <App />
</TypographyProvider>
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
<Heading.XXLarge numberOfLines={1}>Truncated Heading</Heading.XXLarge>
<Label.Medium>Form field label</Label.Medium>
```

---

## Hooks

### `useTypography(category, size)`

Returns the `TextStyle` object for a given token. Useful when applying typography styles to non-text elements or composing styles manually.

```tsx
import { useTypography } from 'rn-typescale';

function MyComponent() {
  const style = useTypography('label', 'medium');
  return <TextInput style={[style, { borderWidth: 1 }]} />;
}
```

### `useTypographyContext()`

Access the resolved font config and full type scale directly from context.

```tsx
import { useTypographyContext } from 'rn-typescale';

function Debug() {
  const { fonts, typeScale } = useTypographyContext();
  console.log(fonts.bold);               // 'Inter_700Bold'
  console.log(typeScale.heading.large);  // { fontSize: 32, lineHeight: 40, fontFamily: 'Inter_700Bold' }
}
```

---

## Type Scale Tokens

### Display

| Size | `fontSize` | `lineHeight` | Weight |
|---|---|---|---|
| `large` | 96 | 112 | Bold |
| `medium` | 52 | 64 | Bold |
| `small` | 44 | 52 | Bold |
| `xSmall` | 36 | 44 | Bold |

### Heading

| Size | `fontSize` | `lineHeight` | Weight |
|---|---|---|---|
| `xxLarge` | 40 | 52 | Bold |
| `xLarge` | 36 | 44 | Bold |
| `large` | 32 | 40 | Bold |
| `medium` | 28 | 36 | Bold |
| `small` | 24 | 32 | Bold |
| `xSmall` | 20 | 28 | Bold |

### Label

| Size | `fontSize` | `lineHeight` | Weight |
|---|---|---|---|
| `large` | 18 | 24 | Medium |
| `medium` | 16 | 20 | Medium |
| `small` | 14 | 16 | Medium |
| `xSmall` | 12 | 16 | Medium |

### Paragraph

| Size | `fontSize` | `lineHeight` | Weight |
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
        'inter-bold':    ['Inter_700Bold'],
        'inter-medium':  ['Inter_500Medium'],
        'inter-regular': ['Inter_400Regular'],
      },
    },
  },
};
```

Generated class names follow the pattern `text-{category}-{size}`:

```tsx
<Text className="text-heading-large font-inter-bold">Hello</Text>
<Text className="text-paragraph-medium font-inter-regular">Body text</Text>
```

Full list of generated classes:

```
text-display-large    text-display-medium   text-display-small    text-display-xSmall
text-heading-xxLarge  text-heading-xLarge   text-heading-large    text-heading-medium
text-heading-small    text-heading-xSmall
text-label-large      text-label-medium     text-label-small      text-label-xSmall
text-paragraph-large  text-paragraph-medium text-paragraph-small  text-paragraph-xSmall
```

---

## TypeScript

All types are exported:

```ts
import type {
  // Font sources
  FontSource,
  FontSourceConfig,
  AssetFontSource,
  GoogleFontSource,
  SystemFontSource,
  // Font loaders
  FontLoader,
  FontLoaderResult,
  // Font family names
  FontFamilyConfig,
  // Type scale
  TypeCategory,
  DisplaySize,
  HeadingSize,
  LabelSize,
  ParagraphSize,
  // Component & provider props
  TypographyProps,
  TypographyProviderProps,
} from 'rn-typescale';
```

---

## Default Font Families

The package defaults to `UberMove` font names. Override them via `TypographyProvider` — either with the `fonts` prop (manual mode) or by setting the `name` field on each `FontSource`.

| Role | Default |
|---|---|
| `bold` | `UberMove-Bold` |
| `medium` | `UberMoveText-Medium` |
| `regular` | `UberMoveText-Regular` |

---

## License

MIT