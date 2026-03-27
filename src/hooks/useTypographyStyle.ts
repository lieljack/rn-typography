import { useMemo } from 'react';
import type { TextStyle } from 'react-native';
import type { TypographyProps } from '../types';
import {
    buildClassName,
    FONT_SIZE_MAP,
    LETTER_SPACING_MAP,
    LINE_HEIGHT_MAP,
    resolveDecoration,
    resolveWeight,
} from '../utils/styleUtils';
import { useTypographyTheme } from './useTypographyTheme';

interface ResolvedTypography {
    style: TextStyle;
    className: string;
}

/**
 * Resolves a full TextStyle object and Tailwind className string
 * from a set of TypographyProps.
 */
export function useTypographyStyle(props: TypographyProps): ResolvedTypography {
    const theme = useTypographyTheme();

    return useMemo(() => {
        const {
            variant = 'body-md',
            size,
            weight,
            lineHeight,
            tracking,
            color,
            align,
            transform,
            decoration,
            italic,
            truncate,
            family,
            className: baseClass,
            style: styleProp,
        } = props;

        // 1. Base from variant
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

        let resolvedStyle: TextStyle = {
            fontFamily,
            fontSize: variantDef.size,
            lineHeight: variantDef.lineHeight,
            fontWeight: variantDef.weight,
            letterSpacing: variantDef.letterSpacing ?? 0,
            textTransform: (variantDef.transform as TextStyle['textTransform']) ?? 'none',
        };

        // 2. Prop overrides
        if (size) {
            const fs = FONT_SIZE_MAP[size];
            resolvedStyle.fontSize = fs;
            // Recalculate lineHeight proportionally unless explicitly overridden
            if (!lineHeight) {
                resolvedStyle.lineHeight = fs * 1.5;
            }
        }

        if (weight) {
            resolvedStyle.fontWeight = resolveWeight(weight);
        }

        if (lineHeight) {
            const fs = resolvedStyle.fontSize ?? variantDef.size;
            resolvedStyle.lineHeight = fs * LINE_HEIGHT_MAP[lineHeight];
        }

        if (tracking) {
            resolvedStyle.letterSpacing = LETTER_SPACING_MAP[tracking];
        }

        if (transform) {
            resolvedStyle.textTransform = transform as TextStyle['textTransform'];
        }

        if (italic) {
            resolvedStyle.fontStyle = 'italic';
        }

        if (truncate !== undefined) {
            resolvedStyle.overflow = 'hidden';
        }

        // Hex / rgb color applied inline
        if (color && (color.startsWith('#') || color.startsWith('rgb'))) {
            resolvedStyle.color = color;
        }

        // Decoration
        Object.assign(resolvedStyle, resolveDecoration(decoration));

        // 3. Merge caller's style prop (highest priority)
        if (styleProp) {
            resolvedStyle = { ...resolvedStyle, ...styleProp };
        }

        // 4. Build Tailwind className string
        const className = buildClassName({ baseClass, italic, align, color });

        return { style: resolvedStyle, className };
    }, [props, theme]);
}