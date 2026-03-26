import type { TextStyle } from 'react-native';
import type {
    FontSize,
    FontWeight,
    LetterSpacing,
    LineHeight,
    TextDecoration,
    TypographyTheme
} from '../types';

// ─── Font size map (relative to 16px base) ─────────────────────────────────

export const FONT_SIZE_MAP: Record<FontSize, number> = {
    xs: 12,
    sm: 14,
    base: 16,
    lg: 18,
    xl: 20,
    '2xl': 24,
    '3xl': 30,
    '4xl': 36,
    '5xl': 48,
    '6xl': 60,
    '7xl': 72,
    '8xl': 96,
    '9xl': 128,
};

// ─── Line height map (multiplier × font size) ──────────────────────────────

export const LINE_HEIGHT_MAP: Record<LineHeight, number> = {
    none: 1,
    tight: 1.25,
    snug: 1.375,
    normal: 1.5,
    relaxed: 1.625,
    loose: 2,
};

// ─── Letter spacing map (em values scaled to px assuming 16px base) ─────────

export const LETTER_SPACING_MAP: Record<LetterSpacing, number> = {
    tighter: -0.8,
    tight: -0.4,
    normal: 0,
    wide: 0.4,
    wider: 0.8,
    widest: 1.6,
};

// ─── Font weight map ────────────────────────────────────────────────────────

const WEIGHT_ALIAS_MAP: Record<string, TextStyle['fontWeight']> = {
    thin: '100',
    extralight: '200',
    light: '300',
    normal: '400',
    medium: '500',
    semibold: '600',
    bold: '700',
    extrabold: '800',
    black: '900',
};

export function resolveWeight(weight: FontWeight): TextStyle['fontWeight'] {
    return (WEIGHT_ALIAS_MAP[weight] ?? weight) as TextStyle['fontWeight'];
}

// ─── Merge theme scales ──────────────────────────────────────────────────────

export function mergeTheme(
    base: TypographyTheme,
    override?: Partial<TypographyTheme>,
): TypographyTheme {
    if (!override) return base;
    return {
        ...base,
        ...override,
        fonts: { ...base.fonts, ...override.fonts },
        scale: { ...base.scale, ...override.scale },
    };
}

// ─── Resolve text decoration ────────────────────────────────────────────────

export function resolveDecoration(
    decoration?: TextDecoration,
): Pick<TextStyle, 'textDecorationLine'> {
    if (!decoration || decoration === 'none') return {};
    return {
        textDecorationLine: decoration as TextStyle['textDecorationLine'],
    };
}

// ─── Build Tailwind className string ────────────────────────────────────────

/**
 * Converts prop overrides to a Tailwind/Uniwind className string.
 * These are ADDITIVE — they layer on top of the variant base styles.
 */
export function buildClassName(params: {
    align?: string;
    italic?: boolean;
    color?: string;
    baseClass?: string;
}): string {
    const parts: string[] = [];

    if (params.baseClass) parts.push(params.baseClass);
    if (params.italic) parts.push('italic');
    if (params.align) parts.push(`text-${params.align}`);
    // If color looks like a Tailwind class, use it directly
    if (params.color && !params.color.startsWith('#') && !params.color.startsWith('rgb')) {
        parts.push(params.color);
    }

    return parts.join(' ');
}