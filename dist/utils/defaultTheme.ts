import type { TypographyScaleMap, TypographyTheme } from '../types';

/**
 * Default scale — mirrors common design system conventions.
 * All sizes are in px. Line heights are absolute px values.
 */
const defaultScale: TypographyScaleMap = {
    // ─── Display ──────────────────────────────────────────────────────
    'display-xl': { size: 72, lineHeight: 80, weight: '700', letterSpacing: -2, family: 'display' },
    'display-lg': { size: 60, lineHeight: 68, weight: '700', letterSpacing: -1.5, family: 'display' },
    'display-md': { size: 48, lineHeight: 56, weight: '700', letterSpacing: -1, family: 'display' },
    'display-sm': { size: 36, lineHeight: 44, weight: '600', letterSpacing: -0.5, family: 'display' },

    // ─── Headings ─────────────────────────────────────────────────────
    h1: { size: 32, lineHeight: 40, weight: '700', letterSpacing: -0.5, family: 'sans' },
    h2: { size: 28, lineHeight: 36, weight: '700', letterSpacing: -0.25, family: 'sans' },
    h3: { size: 24, lineHeight: 32, weight: '600', letterSpacing: 0, family: 'sans' },
    h4: { size: 20, lineHeight: 28, weight: '600', letterSpacing: 0, family: 'sans' },
    h5: { size: 18, lineHeight: 26, weight: '600', letterSpacing: 0, family: 'sans' },
    h6: { size: 16, lineHeight: 24, weight: '600', letterSpacing: 0, family: 'sans' },

    // ─── Body ─────────────────────────────────────────────────────────
    'body-xl': { size: 20, lineHeight: 32, weight: '400', letterSpacing: 0, family: 'sans' },
    'body-lg': { size: 18, lineHeight: 28, weight: '400', letterSpacing: 0, family: 'sans' },
    'body-md': { size: 16, lineHeight: 24, weight: '400', letterSpacing: 0, family: 'sans' },
    'body-sm': { size: 14, lineHeight: 20, weight: '400', letterSpacing: 0, family: 'sans' },
    'body-xs': { size: 12, lineHeight: 18, weight: '400', letterSpacing: 0, family: 'sans' },

    // ─── Labels ───────────────────────────────────────────────────────
    'label-lg': { size: 16, lineHeight: 20, weight: '500', letterSpacing: 0, family: 'sans' },
    'label-md': { size: 14, lineHeight: 18, weight: '500', letterSpacing: 0, family: 'sans' },
    'label-sm': { size: 12, lineHeight: 16, weight: '500', letterSpacing: 0, family: 'sans' },

    // ─── Utility ──────────────────────────────────────────────────────
    caption: { size: 12, lineHeight: 16, weight: '400', letterSpacing: 0, family: 'sans' },
    overline: {
        size: 11,
        lineHeight: 16,
        weight: '600',
        letterSpacing: 1.5,
        family: 'sans',
        transform: 'uppercase',
    },
    code: { size: 14, lineHeight: 22, weight: '400', letterSpacing: 0, family: 'mono' },
    quote: {
        size: 18,
        lineHeight: 28,
        weight: '400',
        letterSpacing: 0.25,
        family: 'serif',
    },
};

export const defaultTheme: TypographyTheme = {
    fonts: {
        sans: 'System',
        serif: 'Georgia',
        mono: 'Courier',
        display: 'System',
    },
    baseFontSize: 16,
    scale: defaultScale,
};