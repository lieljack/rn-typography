import type { TextStyle } from 'react-native';
import type { TypographyProps, TypographyTheme, TypographyVariant } from '../types';
import { defaultTheme } from './defaultTheme';
import { FONT_SIZE_MAP, LETTER_SPACING_MAP, LINE_HEIGHT_MAP, mergeTheme, resolveDecoration, resolveWeight } from './styleUtils';

/**
 * Factory for creating a sealed typography system with a fixed theme.
 *
 * Use this when you want to ship a pre-configured system as part
 * of a design system package without requiring a Provider in the tree.
 *
 * @example
 * // design-system/typography.ts
 * export const { getStyle, getVariants } = createTypography({
 *   fonts: { sans: 'Inter_400Regular', display: 'Playfair_700Bold' },
 * });
 */
export function createTypography(themeOverride?: Partial<TypographyTheme>) {
    const theme = mergeTheme(defaultTheme, themeOverride);

    /**
     * Resolve a plain TextStyle object for any variant + prop overrides.
     * Useful for StyleSheet.create() or Reanimated shared values.
     */
    function getStyle(props: TypographyProps = {}): TextStyle {
        const {
            variant = 'body-md',
            size,
            weight,
            lineHeight,
            tracking,
            color,
            transform,
            decoration,
            italic,
            family,
            style: styleProp,
        } = props;

        const variantDef = theme.scale[variant];
        let fontFamily: string;

        if (family) {
            // Family prop: resolve as theme key first, then use as direct font name
            fontFamily = theme.fonts[family] ?? family;
        } else {
            // Variant family: look up in theme, fallback to sans
            fontFamily = variantDef.family
                ? theme.fonts[variantDef.family] ?? theme.fonts.sans
                : theme.fonts.sans;
        }

        let resolved: TextStyle = {
            fontFamily,
            fontSize: variantDef.size,
            lineHeight: variantDef.lineHeight,
            fontWeight: variantDef.weight,
            letterSpacing: variantDef.letterSpacing ?? 0,
            textTransform: (variantDef.transform as TextStyle['textTransform']) ?? 'none',
        };

        if (size) {
            const fs = FONT_SIZE_MAP[size];
            resolved.fontSize = fs;
            if (!lineHeight) resolved.lineHeight = fs * 1.5;
        }

        if (weight) resolved.fontWeight = resolveWeight(weight);

        if (lineHeight) {
            const fs = resolved.fontSize ?? variantDef.size;
            resolved.lineHeight = fs * LINE_HEIGHT_MAP[lineHeight];
        }

        if (tracking) resolved.letterSpacing = LETTER_SPACING_MAP[tracking];
        if (transform) resolved.textTransform = transform as TextStyle['textTransform'];
        if (italic) resolved.fontStyle = 'italic';
        if (color && (color.startsWith('#') || color.startsWith('rgb'))) resolved.color = color;

        Object.assign(resolved, resolveDecoration(decoration));

        if (styleProp) resolved = { ...resolved, ...styleProp };

        return resolved;
    }

    /**
     * Returns all variant style objects — handy for building a StyleSheet
     * from your entire scale in one call.
     *
     * @example
     * const styles = StyleSheet.create(getVariants());
     */
    function getVariants(): Record<TypographyVariant, TextStyle> {
        return Object.fromEntries(
            Object.keys(theme.scale).map((v) => [v, getStyle({ variant: v as TypographyVariant })]),
        ) as Record<TypographyVariant, TextStyle>;
    }

    return { theme, getStyle, getVariants };
}