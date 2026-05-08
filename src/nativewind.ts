
// ─────────────────────────────────────────────
// src/nativewind.ts
// NativeWind / Tailwind config helper
// ─────────────────────────────────────────────
import { sizeScale, FontFamilyConfig, defaultFontFamily } from './tokens';

/**
 * Generates Tailwind fontSize entries from the scale.
 * Inject into tailwind.config.js → theme.extend
 *
 * @example
 * // tailwind.config.js
 * const { buildNativeWindTypography } = require('your-pkg/nativewind');
 * module.exports = {
 *   theme: {
 *     extend: {
 *       ...buildNativeWindTypography(),
 *       fontFamily: {
 *         'uber-bold':    ['UberMove-Bold'],
 *         'uber-medium':  ['UberMoveText-Medium'],
 *         'uber-regular': ['UberMoveText-Regular'],
 *       },
 *     },
 *   },
 * };
 *
 * Generated class names:
 *   text-display-large  text-display-medium  text-display-small  text-display-xSmall
 *   text-heading-xxLarge … text-heading-xSmall
 *   text-label-large    … text-label-xSmall
 *   text-paragraph-large … text-paragraph-xSmall
 */
export function buildNativeWindTypography() {
    const fontSize: Record<string, [string, { lineHeight: string }]> = {};

    (Object.entries(sizeScale) as [string, Record<string, { fontSize: number; lineHeight: number }>][])
        .forEach(([cat, sizes]) => {
            Object.entries(sizes).forEach(([size, val]) => {
                fontSize[`${cat}-${size}`] = [
                    `${val.fontSize}px`,
                    { lineHeight: `${val.lineHeight}px` },
                ];
            });
        });

    return { fontSize };
}

