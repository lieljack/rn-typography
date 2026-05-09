// ─────────────────────────────────────────────
// src/tokens.ts
// ─────────────────────────────────────────────
import { ImageRequireSource } from 'react-native';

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

// ─────────────────────────────────────────────
// Font source types
// ─────────────────────────────────────────────

/** A local bundled font file (e.g. require('./assets/fonts/Inter-Bold.ttf')) */
export type AssetFontSource = {
    type: 'asset';
    file: ImageRequireSource;
};

/**
 * A font loaded via expo-google-fonts.
 * `fontObject` is the named export from the google fonts package.
 *
 * @example
 * import { Inter_700Bold } from '@expo-google-fonts/inter';
 * { type: 'google', fontObject: { Inter_700Bold }, name: 'Inter_700Bold' }
 */
export type GoogleFontSource = {
    type: 'google';
    /** The font object imported from \`@expo-google-fonts/xxx\` */
    fontObject: Record<string, unknown>;
    /** The exact export name — used as the fontFamily string in styles */
    name: string;
};

/**
 * A system font that is already available on the device.
 * No loading step is needed.
 *
 * @example
 * { type: 'system', name: 'Georgia' }
 */
export type SystemFontSource = {
    type: 'system';
    name: string;
};

export type FontSource = AssetFontSource | GoogleFontSource | SystemFontSource;

/** Three font sources corresponding to the bold / medium / regular roles */
export type FontSourceConfig = {
    bold: FontSource;
    medium: FontSource;
    regular: FontSource;
};

// ─────────────────────────────────────────────
// Size scale
// ─────────────────────────────────────────────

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

// ─────────────────────────────────────────────
// Internal helper — resolve a FontSource to its font family name string
// ─────────────────────────────────────────────

/**
 * Returns the font family name string from any FontSource.
 * For 'asset' sources the caller is responsible for providing the name
 * they registered the font under (via useFonts / Font.loadAsync).
 */
export function resolveFontName(source: FontSource): string {
    if (source.type === 'system') return source.name;
    if (source.type === 'google') return source.name;
    // 'asset' — name is provided separately; this branch should not be
    // reached at runtime (context builds the name map from FontFamilyConfig).
    throw new Error(
        '[rn-typescale] Cannot resolve name from an asset FontSource directly. ' +
        'Pass a FontFamilyConfig or use a GoogleFontSource / SystemFontSource.',
    );
}