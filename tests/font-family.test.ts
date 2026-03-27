import { describe, it, expect } from 'vitest';
import { createTypography } from '../src/utils/createTypography';

describe('Custom Font Family Keys', () => {
    it('resolves custom family key from theme in variant scale', () => {
        const { getStyle, theme } = createTypography({
            fonts: {
                sans: 'Inter',
                serif: 'Georgia',
                mono: 'Courier',
                heading: 'PlayfairDisplay_Bold',
            },
            scale: {
                ...createTypography().theme.scale,
                h1: { size: 32, lineHeight: 40, weight: '700', family: 'heading' },
            },
        });

        const style = getStyle({ variant: 'h1' });
        expect(style.fontFamily).toBe('PlayfairDisplay_Bold');
    });

    it('resolves built-in family keys still work after adding custom keys', () => {
        const { getStyle } = createTypography({
            fonts: {
                sans: 'Inter',
                serif: 'Georgia',
                mono: 'Courier',
                heading: 'PlayfairDisplay_Bold',
            },
        });

        // code variant uses mono family by default
        const codeStyle = getStyle({ variant: 'code' });
        expect(codeStyle.fontFamily).toBe('Courier');

        // quote variant uses serif family by default
        const quoteStyle = getStyle({ variant: 'quote' });
        expect(quoteStyle.fontFamily).toBe('Georgia');
    });

    it('resolves multiple custom family keys', () => {
        const { getStyle, theme } = createTypography({
            fonts: {
                sans: 'Inter',
                serif: 'Georgia',
                mono: 'Courier',
                heading: 'Montserrat_Bold',
                brand: 'Poppins_SemiBold',
            },
            scale: {
                ...createTypography().theme.scale,
                h1: { size: 32, lineHeight: 40, weight: '700', family: 'heading' },
                'body-md': { size: 16, lineHeight: 24, weight: '400', family: 'brand' },
            },
        });

        const h1Style = getStyle({ variant: 'h1' });
        expect(h1Style.fontFamily).toBe('Montserrat_Bold');

        const bodyStyle = getStyle({ variant: 'body-md' });
        expect(bodyStyle.fontFamily).toBe('Poppins_SemiBold');
    });

    it('falls back to sans when variant family key is missing from theme', () => {
        const { getStyle, theme } = createTypography({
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

    it('falls back to sans when variant has no family specified', () => {
        const { getStyle } = createTypography({
            fonts: {
                sans: 'Inter',
                serif: 'Georgia',
                mono: 'Courier',
            },
        });

        // body-md has no family in default scale
        const bodyMd = createTypography().theme.scale['body-md'];
        // body-md uses 'sans' by default
        const style = getStyle({ variant: 'body-md' });
        expect(style.fontFamily).toBe('Inter');
    });

    it('getVariants() includes custom family keys in all variant styles', () => {
        const { getVariants } = createTypography({
            fonts: {
                sans: 'Inter',
                serif: 'Georgia',
                mono: 'Courier',
                heading: 'Montserrat_Bold',
            },
            scale: {
                ...createTypography().theme.scale,
                h1: { size: 32, lineHeight: 40, weight: '700', family: 'heading' },
            },
        });

        const variants = getVariants();
        expect(variants['h1'].fontFamily).toBe('Montserrat_Bold');
        expect(variants['body-md'].fontFamily).toBe('Inter');
    });
});

describe('Family Prop Resolution', () => {
    it('resolves family prop as theme key lookup', () => {
        const { getStyle } = createTypography({
            fonts: {
                sans: 'Inter',
                serif: 'Georgia',
                mono: 'Courier',
                heading: 'PlayfairDisplay_Bold',
            },
        });

        const style = getStyle({ variant: 'body-md', family: 'heading' });
        expect(style.fontFamily).toBe('PlayfairDisplay_Bold');
    });

    it('resolves family prop as direct font name when not a theme key', () => {
        const { getStyle } = createTypography({
            fonts: {
                sans: 'Inter',
                serif: 'Georgia',
                mono: 'Courier',
            },
        });

        const style = getStyle({ variant: 'body-md', family: 'CustomFont_400' });
        expect(style.fontFamily).toBe('CustomFont_400');
    });

    it('resolves family prop with built-in theme key', () => {
        const { getStyle } = createTypography({
            fonts: {
                sans: 'Inter',
                serif: 'Georgia',
                mono: 'Courier',
            },
        });

        const style = getStyle({ variant: 'body-md', family: 'mono' });
        expect(style.fontFamily).toBe('Courier');
    });

    it('family prop overrides variant family', () => {
        const { getStyle } = createTypography({
            fonts: {
                sans: 'Inter',
                serif: 'Georgia',
                mono: 'Courier',
                heading: 'Montserrat_Bold',
            },
        });

        // h1 uses 'sans' by default, but family prop overrides to 'heading'
        const style = getStyle({ variant: 'h1', family: 'heading' });
        expect(style.fontFamily).toBe('Montserrat_Bold');
    });

    it('family prop as direct name overrides variant family', () => {
        const { getStyle } = createTypography({
            fonts: {
                sans: 'Inter',
                serif: 'Georgia',
                mono: 'Courier',
            },
        });

        const style = getStyle({ variant: 'h1', family: 'DirectFont_700' });
        expect(style.fontFamily).toBe('DirectFont_700');
    });

    it('undefined family prop falls back to variant resolution', () => {
        const { getStyle } = createTypography({
            fonts: {
                sans: 'Inter',
                serif: 'Georgia',
                mono: 'Courier',
                heading: 'Montserrat_Bold',
            },
            scale: {
                ...createTypography().theme.scale,
                h1: { size: 32, lineHeight: 40, weight: '700', family: 'heading' },
            },
        });

        // No family prop — uses variant's family
        const style = getStyle({ variant: 'h1' });
        expect(style.fontFamily).toBe('Montserrat_Bold');
    });
});
