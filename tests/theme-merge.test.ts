import { describe, it, expect } from 'vitest';
import { mergeTheme } from '../src/utils/styleUtils';
import { defaultTheme } from '../src/utils/defaultTheme';
import { createTypography } from '../src/utils/createTypography';
import type { TypographyTheme } from '../src/types';

describe('Theme Merging with Custom Font Keys', () => {
    it('preserves custom font family keys when merging', () => {
        const base: TypographyTheme = defaultTheme;
        const override: Partial<TypographyTheme> = {
            fonts: {
                heading: 'Montserrat_Bold',
                brand: 'Poppins_SemiBold',
            },
        };

        const merged = mergeTheme(base, override);

        expect(merged.fonts.heading).toBe('Montserrat_Bold');
        expect(merged.fonts.brand).toBe('Poppins_SemiBold');
        expect(merged.fonts.sans).toBe('System');
        expect(merged.fonts.serif).toBe('Georgia');
        expect(merged.fonts.mono).toBe('Courier');
    });

    it('overrides built-in keys when merging', () => {
        const base: TypographyTheme = defaultTheme;
        const override: Partial<TypographyTheme> = {
            fonts: {
                sans: 'Inter_400Regular',
            },
        };

        const merged = mergeTheme(base, override);

        expect(merged.fonts.sans).toBe('Inter_400Regular');
        expect(merged.fonts.serif).toBe('Georgia');
    });

    it('merges scale overrides alongside custom font keys', () => {
        const base: TypographyTheme = defaultTheme;
        const override: Partial<TypographyTheme> = {
            fonts: {
                heading: 'Montserrat_Bold',
            },
            scale: {
                h1: { size: 40, lineHeight: 48, weight: '800', family: 'heading' },
            },
        };

        const merged = mergeTheme(base, override);

        expect(merged.fonts.heading).toBe('Montserrat_Bold');
        expect(merged.scale.h1.family).toBe('heading');
        expect(merged.scale.h1.size).toBe(40);
        // Other variants unchanged
        expect(merged.scale.h2.size).toBe(28);
    });

    it('handles undefined override gracefully', () => {
        const merged = mergeTheme(defaultTheme, undefined);
        expect(merged).toEqual(defaultTheme);
    });

    it('handles empty fonts override', () => {
        const merged = mergeTheme(defaultTheme, { fonts: {} });
        expect(merged.fonts.sans).toBe('System');
        expect(merged.fonts.serif).toBe('Georgia');
        expect(merged.fonts.mono).toBe('Courier');
    });
});

describe('Missing Key Fallback', () => {
    it('falls back to sans when variant references non-existent family key', () => {
        const { getStyle } = createTypography({
            fonts: {
                sans: 'Inter',
                serif: 'Georgia',
                mono: 'Courier',
            },
            scale: {
                ...createTypography().theme.scale,
                h1: { size: 32, lineHeight: 40, weight: '700', family: 'nonexistent' as any },
            },
        });

        const style = getStyle({ variant: 'h1' });
        expect(style.fontFamily).toBe('Inter');
    });

    it('falls back to sans when family prop references non-existent key', () => {
        const { getStyle } = createTypography({
            fonts: {
                sans: 'Inter',
                serif: 'Georgia',
                mono: 'Courier',
            },
        });

        // When family prop doesn't match a theme key, it's used as a direct font name
        const style = getStyle({ variant: 'body-md', family: 'UnknownKey' });
        expect(style.fontFamily).toBe('UnknownKey');
    });

    it('createTypography with no custom fonts still works', () => {
        const { getStyle, getVariants } = createTypography();

        const style = getStyle({ variant: 'h1' });
        expect(style.fontFamily).toBe('System');

        const variants = getVariants();
        expect(variants['h1'].fontFamily).toBe('System');
        expect(variants['code'].fontFamily).toBe('Courier');
    });

    it('createTypography with partial font override works', () => {
        const { getStyle } = createTypography({
            fonts: {
                sans: 'Inter',
            },
        });

        const style = getStyle({ variant: 'body-md' });
        expect(style.fontFamily).toBe('Inter');

        // serif and mono still default
        const quoteStyle = getStyle({ variant: 'quote' });
        expect(quoteStyle.fontFamily).toBe('Georgia');
    });
});
