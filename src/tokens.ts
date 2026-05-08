
// ─────────────────────────────────────────────
// src/tokens.ts
// ─────────────────────────────────────────────
export type FontFamilyConfig = {
    /** Bold (700) — used for Display & Heading */
    bold: string;
    /** Medium (500) — used for Label */
    medium: string;
    /** Regular (400) — used for Paragraph */
    regular: string;
};

/** Default font family names — override via TypographyProvider */
export const defaultFontFamily: FontFamilyConfig = {
    bold: 'UberMove-Bold',
    medium: 'UberMoveText-Medium',
    regular: 'UberMoveText-Regular',
};

export const sizeScale = {
    display: {
        large: { fontSize: 96, lineHeight: 112 },
        medium: { fontSize: 52, lineHeight: 64 },
        small: { fontSize: 44, lineHeight: 52 },
        xSmall: { fontSize: 36, lineHeight: 44 },
    },
    heading: {
        xxLarge: { fontSize: 40, lineHeight: 52 },
        xLarge: { fontSize: 36, lineHeight: 44 },
        large: { fontSize: 32, lineHeight: 40 },
        medium: { fontSize: 28, lineHeight: 36 },
        small: { fontSize: 24, lineHeight: 32 },
        xSmall: { fontSize: 20, lineHeight: 28 },
    },
    label: {
        large: { fontSize: 18, lineHeight: 24 },
        medium: { fontSize: 16, lineHeight: 20 },
        small: { fontSize: 14, lineHeight: 16 },
        xSmall: { fontSize: 12, lineHeight: 16 },
    },
    paragraph: {
        large: { fontSize: 18, lineHeight: 28 },
        medium: { fontSize: 16, lineHeight: 24 },
        small: { fontSize: 14, lineHeight: 20 },
        xSmall: { fontSize: 12, lineHeight: 20 },
    },
} as const;

export type DisplaySize = keyof typeof sizeScale.display;
export type HeadingSize = keyof typeof sizeScale.heading;
export type LabelSize = keyof typeof sizeScale.label;
export type ParagraphSize = keyof typeof sizeScale.paragraph;
export type TypeCategory = keyof typeof sizeScale;