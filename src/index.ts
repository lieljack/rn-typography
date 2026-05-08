import { buildNativeWindTypography } from "./nativewind";
import { sizeScale, defaultFontFamily, FontFamilyConfig, TypeCategory, DisplaySize, HeadingSize, LabelSize, ParagraphSize } from "./tokens";
import { TypographyProvider, TypographyProviderProps, useTypographyContext } from "./context";
import { Typography, TypographyProps, Display, Heading, Label, Paragraph } from "./Typography";
import { useTypography } from "./hooks/useTypography";
import { useTypographyFonts } from "./hooks/useExpoFonts";

// ─────────────────────────────────────────────
// src/index.ts
// ─────────────────────────────────────────────
export {
    // Tokens & types
    sizeScale,
    defaultFontFamily,
    type FontFamilyConfig,
    type TypeCategory,
    type DisplaySize,
    type HeadingSize,
    type LabelSize,
    type ParagraphSize,
    // Context / Provider
    TypographyProvider,
    type TypographyProviderProps,
    useTypographyContext,
    // Components
    Typography,
    type TypographyProps,
    Display,
    Heading,
    Label,
    Paragraph,
    // Hooks
    useTypography,
    useTypographyFonts,
    // NativeWind
    buildNativeWindTypography,
};

