# rn-typography

A customizable, type-safe typography system for React Native — built to integrate cleanly with **Expo**, **Uniwind** (Tailwind v4), and **HeroUI Native**.

---

## Features

- **Variant-based system** — 24 pre-defined variants across Display, Headings, Body, Labels, and Utilities
- **Prop overrides** — `weight`, `size`, `tracking`, `lineHeight`, `align`, `color`, `italic`, `truncate`, and more
- **Tailwind / Uniwind className passthrough** — `light-dark()`, platform selectors, CSS variables all work
- **Theme provider** — inject custom fonts & scale overrides once at the app root
- **`createTypography` factory** — generate sealed `StyleSheet`-compatible style objects without a Provider
- **`useTypographyStyle` hook** — extract raw `TextStyle` for Reanimated or custom wrappers
- **Fully typed** — complete TypeScript API with autocomplete on every prop

---

## Installation

```bash
# The package lives in your monorepo or local path — no npm publish required
# Just import from the relative path or configure paths in tsconfig.json
```

---

## Quick Start

### 1. Wrap your app

```tsx
// app/_layout.tsx
import { TypographyProvider } from "rn-typography";

export default function RootLayout({ children }) {
  return (
    <TypographyProvider
      theme={{
        fonts: {
          sans: "Inter_400Regular",
          display: "Playfair_700Bold",
          mono: "JetBrainsMono_400Regular",
          serif: "Lora_400Regular",
        },
      }}
    >
      {children}
    </TypographyProvider>
  );
}
```

### 2. Use components

```tsx
import { H1, H2, Body, BodySm, Label, Caption, Overline, Code, Quote, Typography } from 'rn-typography';

// Convenience aliases
<H1>Page title</H1>
<Body className="text-foreground/70">Paragraph text</Body>
<Overline className="text-primary">Section</Overline>
<Caption>Published · 2026</Caption>

// Full control via <Typography>
<Typography
  variant="body-lg"
  weight="semibold"
  align="center"
  color="#6366f1"
  tracking="wide"
  truncate={2}
>
  Custom styled text
</Typography>
```

---

## API

### `<Typography>` props

| Prop         | Type                | Description                                      |
| ------------ | ------------------- | ------------------------------------------------ |
| `variant`    | `TypographyVariant` | Predefined style variant (default: `body-md`)    |
| `className`  | `string`            | Tailwind/Uniwind className string                |
| `style`      | `TextStyle`         | Inline style overrides (highest priority)        |
| `weight`     | `FontWeight`        | `thin` → `black` or `'100'` → `'900'`            |
| `size`       | `FontSize`          | `xs` → `9xl`                                     |
| `lineHeight` | `LineHeight`        | `none` `tight` `snug` `normal` `relaxed` `loose` |
| `tracking`   | `LetterSpacing`     | `tighter` → `widest`                             |
| `align`      | `TextAlign`         | `left` `center` `right` `justify`                |
| `transform`  | `TextTransform`     | `none` `uppercase` `lowercase` `capitalize`      |
| `decoration` | `TextDecoration`    | `underline` `line-through` etc.                  |
| `color`      | `string`            | Hex / rgb / Tailwind color class                 |
| `italic`     | `boolean`           | Italic font style                                |
| `truncate`   | `number`            | `numberOfLines` — clamps to N lines              |

### Variants

| Category  | Variants                                            |
| --------- | --------------------------------------------------- |
| Display   | `display-xl` `display-lg` `display-md` `display-sm` |
| Headings  | `h1` `h2` `h3` `h4` `h5` `h6`                       |
| Body      | `body-xl` `body-lg` `body-md` `body-sm` `body-xs`   |
| Labels    | `label-lg` `label-md` `label-sm`                    |
| Utilities | `caption` `overline` `code` `quote`                 |

### Convenience components

`Display` `H1` `H2` `H3` `H4` `H5` `H6` `Body` `BodyLg` `BodySm` `Label` `Caption` `Overline` `Code` `Quote`

---

## `createTypography` — no-Provider factory

```ts
import { createTypography } from "rn-typography";
import { StyleSheet } from "react-native";

const { getStyle, getVariants } = createTypography({
  fonts: { sans: "Inter_400Regular", display: "Playfair_700Bold" },
});

// Pre-bake entire scale for StyleSheet
const styles = StyleSheet.create(getVariants());

// One-off resolved style
const heroStyle = getStyle({
  variant: "display-xl",
  weight: "black",
  tracking: "tighter",
});
```

---

## Theming

```ts
// Full theme shape
interface TypographyTheme {
  fonts: {
    sans: string;
    serif: string;
    mono: string;
    display?: string;
  };
  baseFontSize: number;
  scale: Record<TypographyVariant, TypographyScale>;
}

interface TypographyScale {
  size: number; // px
  lineHeight: number; // px
  weight: TextStyle["fontWeight"];
  letterSpacing?: number;
  family?: "sans" | "serif" | "mono" | "display";
  transform?: TextTransform;
}
```

Theme is **deep-merged** — you only need to override what changes.

---

## Uniwind / HeroUI Native integration

### className passthrough

All `className` props pass straight to Uniwind, giving you full access to:

```tsx
<Typography
  variant="body-md"
  className="text-foreground ios:tracking-tight android:tracking-normal"
>
  Platform-aware text
</Typography>
```

### CSS variable colors

```tsx
<H2 className="text-primary">Primary colored heading</H2>
<Body className="text-foreground/70">Muted body text</Body>
```

### Custom Uniwind utilities

```css
/* global.css */
@utility type-hero {
  font-size: 56px;
  line-height: 64px;
  font-weight: 800;
  letter-spacing: -1.5px;
  color: light-dark(#0f172a, #f8fafc);
}
```

```tsx
<Typography className="type-hero">Hero text</Typography>
```

### With HeroUI Native components

```tsx
import { Card } from "heroui-native";
import { Overline, H3, BodySm } from "rn-typography";

<Card>
  <Card.Body>
    <Overline className="text-primary">New</Overline>
    <H3>Card Title</H3>
    <BodySm className="text-default-500">Short description.</BodySm>
  </Card.Body>
</Card>;
```

---

## File structure

```
rn-typography/
├── src/
│   ├── components/
│   │   └── Typography.tsx       # Core component + convenience aliases
│   ├── hooks/
│   │   ├── useTypographyTheme.tsx  # Context provider + hook
│   │   └── useTypographyStyle.ts   # Style resolution hook
│   ├── utils/
│   │   ├── defaultTheme.ts      # 24-variant default scale
│   │   ├── styleUtils.ts        # Maps + helper functions
│   │   └── createTypography.ts  # Factory for StyleSheet usage
│   ├── types/
│   │   └── index.ts             # All TypeScript types
│   └── index.ts                 # Public API barrel
├── example/
│   └── usage.tsx                # Full usage examples
├── package.json
├── tsconfig.json
└── README.md
```
