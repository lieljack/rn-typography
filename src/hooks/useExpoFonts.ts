
// ─────────────────────────────────────────────
// src/useExpoFonts.ts
// Expo-specific font loader helper
// ─────────────────────────────────────────────
import { FontSource, useFonts } from 'expo-font';
import { defaultFontFamily, FontFamilyConfig } from '../tokens';

export type FontAssets = {
    bold: FontSource;
    medium: FontSource;
    regular: FontSource;
};

/**
 * Loads fonts with expo-font and returns the loading state.
 * The keys passed here must match what you provide to <TypographyProvider fonts={...} />.
 *
 * @example
 * const [loaded, error] = useTypographyFonts(
 *   {
 *     bold:    require('../assets/fonts/Inter-Bold.ttf'),
 *     medium:  require('../assets/fonts/InterText-Medium.ttf'),
 *     regular: require('../assets/fonts/InterText-Regular.ttf'),
 *   },
 *   {
 *     bold:    'Inter-Bold',
 *     medium:  'InterText-Medium',
 *     regular: 'InterText-Regular',
 *   }
 * );
 */
export function useTypographyFonts(
    assets: FontAssets,
    names: FontFamilyConfig = defaultFontFamily,
) {
    return useFonts({
        [names.bold]: assets.bold,
        [names.medium]: assets.medium,
        [names.regular]: assets.regular,
    });
}

