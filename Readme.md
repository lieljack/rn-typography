# rn-typescale

A customizable, type-safe typography system for React Native and Expo. Define your type scale once and consume it via components, hooks, or NativeWind / Tailwind CSS classes.

---

## Features

- **Type-safe** — fully typed variants for `display`, `heading`, `label`, and `paragraph` categories
- **Composable** — use the `<Typography>` base component, pre-built shorthand variants, or the `useTypography` hook
- **Themeable** — swap font families at runtime via `<TypographyProvider>`
- **Three font source types** — local asset files, Google Fonts, or system fonts
- **Built-in font loading** — pass sources and a loader; the provider handles loading and fallback UI internally
- **Framework-agnostic loaders** — separate adapters for Expo, bare React Native CLI, and system fonts; bring your own if needed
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

### 1. Choose a font source

rn-typescale supports three font source types:

| Type | Description |
|---|---|
| `'google'` | Fonts from `@expo-google-fonts/*` packages |
| `'asset'` | Local `.ttf` / `.otf` files bundled with your app |
| `'system'` | Fonts already available on the device — no loading needed |

You can mix and match types across the three font roles (`bold`, `medium`, `regular`).

### 2. Pick a loader

| Loader | Use when |
|---|---|
| `createExpoFontLoader()` | Expo managed or bare workflow |
| `createRNFontLoader()` | Bare React Native CLI without Expo |
| `createSystemFontLoader()` | All fonts are system fonts |

### 3. Wrap your app

```tsx
import { TypographyProvider, createExpoFontLoader } from 'rn-typescale';
import { Inter_700Bold, Inter_500Medium, Inter_400Regular } from '@expo-google-fonts/inter';

const loader = createExpoFontLoader();

export default function App() {
  return (
    <TypographyProvider
      loader={loader}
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

### 4. Use the components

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

## Font Sources

### Google Fonts

Install the font package from the Expo Google Fonts registry:

```bash
npx expo install @expo-google-fonts/inter
```

Then pass the named exports as `fontObject`:

```tsx
import { Inter_700Bold, Inter_500Medium, Inter_400Regular } from '@expo-google-fonts/inter';
import { createExpoFontLoader } from 'rn-typescale';

const loader = createExpoFontLoader();

<TypographyProvider
  loader={loader}
  fontSources={{
    bold:    { type: 'google', fontObject: { Inter_700Bold },    name: 'Inter_700Bold' },
    medium:  { type: 'google', fontObject: { Inter_500Medium },  name: 'Inter_500Medium' },
    regular: { type: 'google', fontObject: { Inter_400Regular }, name: 'Inter_400Regular' },
  }}
>
```

The `name` field must match the exact export name from the package — it becomes the `fontFamily` string used in styles.

### Local Asset Files

```tsx
import { createExpoFontLoader } from 'rn-typescale';

const loader = createExpoFontLoader({
  bold:    'Inter-Bold',
  medium:  'Inter-Medium',
  regular: 'Inter-Regular',
});

<TypographyProvider
  loader={loader}
  fontSources={{
    bold:    { type: 'asset', file: require('./assets/fonts/Inter-Bold.ttf') },
    medium:  { type: 'asset', file: require('./assets/fonts/Inter-Medium.ttf') },
    regular: { type: 'asset', file: require('./assets/fonts/Inter-Regular.ttf') },
  }}
>
```

The names passed to `createExpoFontLoader()` are the strings the font files are registered under. They must match what you use in `fontFamily` styles.

### System Fonts

System fonts require no loading. Use `createSystemFontLoader()` and they are available immediately:

```tsx
import { createSystemFontLoader } from 'rn-typescale';

const loader = createSystemFontLoader();

<TypographyProvider
  loader={loader}
  fontSources={{
    bold:    { type: 'system', name: 'Georgia' },
    medium:  { type: 'system', name: 'Georgia' },
    regular: { type: 'system', name: 'Georgia' },
  }}
>
```

### Mixed Sources

You can mix source types across roles:

```tsx
const loader = createExpoFontLoader({ bold: 'MyBrand-Bold' });

<TypographyProvider
  loader={loader}
  fontSources={{
    bold:    { type: 'asset',  file: require('./MyBrand-Bold.ttf') },
    medium:  { type: 'google', fontObject: { Inter_500Medium }, name: 'Inter_500Medium' },
    regular: { type: 'system', name: 'Georgia' },
  }}
>
```

---

## Loaders

### `createExpoFontLoader(assetNames?)`

For Expo projects. Wraps `useFonts` from `expo-font`. Handles `asset`, `google`, and `system` source types.

Pass `assetNames` when any of your sources are `type: 'asset'` — these are the strings the font files will be registered under.

```tsx
import { createExpoFontLoader } from 'rn-typescale';

// Google fonts only — no assetNames needed
const loader = createExpoFontLoader();

// Asset fonts — provide names
const loader = createExpoFontLoader({
  bold:    'Inter-Bold',
  medium:  'Inter-Medium',
  regular: 'Inter-Regular',
});
```

### `createRNFontLoader(fontLoader, assetNames?)`

For bare React Native CLI projects. Accepts any object implementing `{ loadAsync(map): Promise<void> }` — typically `expo-font`'s `Font` object.

```tsx
import * as Font from 'expo-font';
import { createRNFontLoader } from 'rn-typescale';

const loader = createRNFontLoader(Font, {
  bold:    'Inter-Bold',
  medium:  'Inter-Medium',
  regular: 'Inter-Regular',
});
```

### `createSystemFontLoader()`

No-op loader for system-only font setups. Returns `loaded: true` synchronously.

```tsx
import { createSystemFontLoader } from 'rn-typescale';

const loader = createSystemFontLoader();
```

### Custom Loaders

Implement the `FontLoader` type to integrate any font loading mechanism:

```ts
import type { FontLoader } from 'rn-typescale';

const myLoader: FontLoader = (sources) => {
  // sources.bold, sources.medium, sources.regular are FontSource objects
  // load them however you need, then return:
  return {
    fonts: { bold: 'MyFont-Bold', medium: 'MyFont-Medium', regular: 'MyFont-Regular' },
    loaded: true,
    error: null,
  };
};
```

---

## TypographyProvider Props

| Prop | Type | Description |
|---|---|---|
| `loader` | `FontLoader` | Loader hook created by `createExpoFontLoader` etc. |
| `fontSources` | `FontSourceConfig` | Declarative font sources (`asset`, `google`, or `system`). |
| `fallback` | `ReactNode` | Rendered while fonts are loading. Defaults to `null`. |
| `onFontsLoaded` | `() => void` | Called once fonts finish loading. Useful for `SplashScreen.hideAsync()`. |
| `onFontError` | `(error: Error) => void` | Called if the loader encounters an error. |
| `fonts` | `Partial<FontFamilyConfig>` | Manual font names — use when managing loading yourself (legacy mode). |

When both `loader` and `fontSources` are provided, the provider manages loading internally. When only `fonts` is provided, it falls back to the original manual behaviour.

---

## Components

### `<Typography>` (base component)

Low-level component accepting explicit `category` and `size` props:

```tsx
import { Typography } from 'rn-typescale';

<Typography category="heading" size="large">Hello</Typography>
<Typography category="paragraph" size="small" style={{ color: 'gray' }}>
  Supporting text
</Typography>
```

### Shorthand Variants

All props from React Native's `<Text>` are forwarded.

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

Returns the `TextStyle` for a given token. Useful for applying typography to non-text elements.

```tsx
import { useTypography } from 'rn-typescale';

function MyInput() {
  const style = useTypography('label', 'medium');
  return <TextInput style={[style, { borderWidth: 1 }]} />;
}
```

### `useTypographyContext()`

Access the resolved font config and full type scale from context.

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

| Size | `fontSize` | `lineHeight` | Font role |
|---|---|---|---|
| `large` | 96 | 112 | Bold |
| `medium` | 52 | 64 | Bold |
| `small` | 44 | 52 | Bold |
| `xSmall` | 36 | 44 | Bold |

### Heading

| Size | `fontSize` | `lineHeight` | Font role |
|---|---|---|---|
| `xxLarge` | 40 | 52 | Bold |
| `xLarge` | 36 | 44 | Bold |
| `large` | 32 | 40 | Bold |
| `medium` | 28 | 36 | Bold |
| `small` | 24 | 32 | Bold |
| `xSmall` | 20 | 28 | Bold |

### Label

| Size | `fontSize` | `lineHeight` | Font role |
|---|---|---|---|
| `large` | 18 | 24 | Medium |
| `medium` | 16 | 20 | Medium |
| `small` | 14 | 16 | Medium |
| `xSmall` | 12 | 16 | Medium |

### Paragraph

| Size | `fontSize` | `lineHeight` | Font role |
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

All types are exported:

```ts
import type {
  // Font sources
  FontSource,
  FontSourceConfig,
  AssetFontSource,
  GoogleFontSource,
  SystemFontSource,
  FontFamilyConfig,
  // Loaders
  FontLoader,
  FontLoaderResult,
  // Scale
  TypeCategory,
  DisplaySize,
  HeadingSize,
  LabelSize,
  ParagraphSize,
  // Components
  TypographyProps,
  TypographyProviderProps,
} from 'rn-typescale';
```

---

## Migrating from v0.0.x

No breaking changes — the new `loader` + `fontSources` props are additive. The old `fonts` prop and `useTypographyFonts` hook still work.

If you were using `useTypographyFonts` directly, you can migrate to the declarative API at your own pace:

```tsx
// Before
const [loaded] = useTypographyFonts(assets, names);
if (!loaded) return null;
return <TypographyProvider fonts={names}><App /></TypographyProvider>;

// After
<TypographyProvider
  loader={createExpoFontLoader(names)}
  fontSources={{
    bold:    { type: 'asset', file: assets.bold },
    medium:  { type: 'asset', file: assets.medium },
    regular: { type: 'asset', file: assets.regular },
  }}
  fallback={null}
>
  <App />
</TypographyProvider>
```

---

## License

MIT — free to use in any project, including commercial. See [LICENSE](./LICENSE) for details.