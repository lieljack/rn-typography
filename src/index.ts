// ─────────────────────────────────────────────
// src/index.ts
// ─────────────────────────────────────────────

// Tokens & types
export {
    sizeScale,
    defaultFontFamily,
    type FontFamilyConfig,
    type FontSourceConfig,
    type FontSource,
    type AssetFontSource,
    type GoogleFontSource,
    type SystemFontSource,
    type TypeCategory,
    type DisplaySize,
    type HeadingSize,
    type LabelSize,
    type ParagraphSize,
} from './tokens';

// Context / Provider
export {
    TypographyProvider,
    type TypographyProviderProps,
    useTypographyContext,
} from './context';

// Components
export {
    Typography,
    type TypographyProps,
    type TypographyModifiers,
    type TextAlign,
    type TextWeight,
    Display,
    Heading,
    Label,
    Paragraph,
} from './Typography';

// Hooks
export { useTypography } from './hooks/useTypography';

// Font loaders
export { createExpoFontLoader } from './loaders/ExpoFontLoader';
export { createRNFontLoader } from './loaders/RNFontLoader';
export { createSystemFontLoader } from './loaders/SystemFontLoader';
export type { FontLoader, FontLoaderResult } from './loaders/types';

// NativeWind / Tailwind
export { buildNativeWindTypography } from './nativewind';