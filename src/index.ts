// ─── Components ──────────────────────────────────────────────────────────────
export {
    Body, BodyLg, BodySm, Caption, Code, Display,
    H1, H2, H3, H4, H5, H6, Label, Overline, Quote, Typography
} from './components/Typography';

// ─── Provider & hook ──────────────────────────────────────────────────────────
export { TypographyProvider, useTypographyTheme } from './hooks/useTypographyTheme';

// ─── Style hook ───────────────────────────────────────────────────────────────
export { useTypographyStyle } from './hooks/useTypographyStyle';

// ─── Factory ─────────────────────────────────────────────────────────────────
export { createTypography } from './utils/createTypography';

// ─── Default theme ───────────────────────────────────────────────────────────
export { defaultTheme } from './utils/defaultTheme';

// ─── Types ────────────────────────────────────────────────────────────────────
export type {
    FontFamily,
    FontSize,
    FontWeight, LetterSpacing, LineHeight, TextAlign, TextDecoration, TextTransform, TypographyProps, TypographyProviderProps,
    TypographyScale,
    TypographyScaleMap, TypographyTheme, TypographyVariant
} from './types';
