// ─────────────────────────────────────────────
// src/loaders/ExpoFontLoader.ts
// Font loader for Expo projects (expo-font + expo-google-fonts)
// ─────────────────────────────────────────────
import { useFonts } from 'expo-font';
import {
    FontSourceConfig,
    FontFamilyConfig,
    AssetFontSource,
    GoogleFontSource,
    FontSource,
} from '../tokens';
import { FontLoader, FontLoaderResult } from './types';

/**
 * Builds an expo-font map entry from a single FontSource.
 * Returns null for system fonts (no loading needed).
 */
function buildExpoEntry(
    role: keyof FontFamilyConfig,
    source: FontSource,
    assetNames: Partial<FontFamilyConfig>,
): { name: string; entry: Record<string, any> | null } {
    if (source.type === 'system') {
        return { name: source.name, entry: null };
    }

    if (source.type === 'google') {
        return { name: source.name, entry: source.fontObject };
    }

    // asset
    const name = assetNames[role];
    if (!name) {
        throw new Error(
            `[rn-typescale] ExpoFontLoader: missing font name for role "${role}". ` +
            'Pass assetNames to createExpoFontLoader so the loader knows what to ' +
            'register the file under.',
        );
    }
    return { name, entry: { [name]: (source as AssetFontSource).file } };
}

/**
 * Creates an Expo-compatible font loader hook.
 *
 * Supports:
 *  - Local asset files (type: 'asset')  — loaded via useFonts
 *  - Google Fonts      (type: 'google') — loaded via useFonts with the
 *      font object exported from \`@expo-google-fonts/xxx\`
 *  - System fonts      (type: 'system') — returned immediately as loaded
 *
 * @param assetNames  Font family name strings to register asset fonts under.
 *   Required only when any source has type: 'asset'.
 *
 * @example — local assets
 * const useMyFonts = createExpoFontLoader({
 *   bold:    'Inter-Bold',
 *   medium:  'Inter-Medium',
 *   regular: 'Inter-Regular',
 * });
 *
 * @example — Google Fonts
 * import { Inter_700Bold, Inter_500Medium, Inter_400Regular } from '@expo-google-fonts/inter';
 *
 * const useMyFonts = createExpoFontLoader();
 * // then pass sources:
 * // bold:    { type: 'google', fontObject: { Inter_700Bold },    name: 'Inter_700Bold' }
 * // medium:  { type: 'google', fontObject: { Inter_500Medium },  name: 'Inter_500Medium' }
 * // regular: { type: 'google', fontObject: { Inter_400Regular }, name: 'Inter_400Regular' }
 *
 * @example — mixed
 * const useMyFonts = createExpoFontLoader({ bold: 'MyBrand-Bold' });
 * // bold: asset, medium+regular: google
 */
export function createExpoFontLoader(
    assetNames: Partial<FontFamilyConfig> = {},
): FontLoader {
    return function useExpoFontLoader(
        sources: FontSourceConfig,
    ): FontLoaderResult {
        const roles = ['bold', 'medium', 'regular'] as const;
        const fontMap: Record<string, any> = {};
        const resolvedNames: FontFamilyConfig = { bold: '', medium: '', regular: '' };

        for (const role of roles) {
            const { name, entry } = buildExpoEntry(role, sources[role], assetNames);
            resolvedNames[role] = name;
            if (entry) Object.assign(fontMap, entry);
        }

        // useFonts must be called unconditionally (Rules of Hooks).
        // If there are no fonts to load (all system), it still runs with {}.
        const [loaded, error] = useFonts(fontMap);

        // System-only: all fonts are immediately available
        const allSystem = roles.every((r) => sources[r].type === 'system');

        return {
            fonts: resolvedNames,
            loaded: allSystem || loaded,
            error: error ?? null,
        };
    };
}