// ─────────────────────────────────────────────
// src/loaders/RNFontLoader.ts
// Font loader for bare React Native CLI projects (no Expo)
// Uses react-native-vector-icons / custom Font.loadAsync pattern
// ─────────────────────────────────────────────
import { useEffect, useState } from 'react';
import { FontFamilyConfig, FontSourceConfig, FontSource } from '../tokens';
import { FontLoader, FontLoaderResult } from './types';

type RNFont = {
    loadAsync(fontMap: Record<string, unknown>): Promise<void>;
};

/**
 * Creates a font loader for bare React Native CLI projects.
 *
 * Requires passing a \`fontLoader\` — typically \`expo-font\`'s \`Font\` object
 * or any object that implements \`{ loadAsync(map): Promise<void> }\`.
 *
 * Supports:
 *  - Local asset files (type: 'asset')  — loaded via Font.loadAsync
 *  - System fonts      (type: 'system') — returned immediately as loaded
 *  - Google Fonts      (type: 'google') — treated as asset via fontObject
 *
 * @example
 * import * as Font from 'expo-font';
 *
 * const useMyFonts = createRNFontLoader(Font, {
 *   bold:    'Inter-Bold',
 *   medium:  'Inter-Medium',
 *   regular: 'Inter-Regular',
 * });
 */
export function createRNFontLoader(
    fontLoader: RNFont,
    assetNames: Partial<FontFamilyConfig> = {},
): FontLoader {
    return function useRNFontLoader(sources: FontSourceConfig): FontLoaderResult {
        const [loaded, setLoaded] = useState(false);
        const [error, setError] = useState<Error | null>(null);

        useEffect(() => {
            const fontMap: Record<string, unknown> = {};
            const roles = ['bold', 'medium', 'regular'] as const;

            for (const role of roles) {
                const source: FontSource = sources[role];

                if (source.type === 'system') continue;

                if (source.type === 'google') {
                    Object.assign(fontMap, source.fontObject);
                    continue;
                }

                // asset
                const name = assetNames[role];
                if (!name) {
                    setError(
                        new Error(
                            `[rn-typescale] RNFontLoader: missing font name for role "${role}".`,
                        ),
                    );
                    return;
                }
                fontMap[name] = source.file;
            }

            if (Object.keys(fontMap).length === 0) {
                setLoaded(true);
                return;
            }

            fontLoader
                .loadAsync(fontMap)
                .then(() => setLoaded(true))
                .catch((e: unknown) =>
                    setError(e instanceof Error ? e : new Error(String(e))),
                );
        }, []); // eslint-disable-line react-hooks/exhaustive-deps

        const resolvedNames: FontFamilyConfig = {
            bold: resolveNameForRole('bold', sources.bold, assetNames),
            medium: resolveNameForRole('medium', sources.medium, assetNames),
            regular: resolveNameForRole('regular', sources.regular, assetNames),
        };

        return { fonts: resolvedNames, loaded, error };
    };
}

function resolveNameForRole(
    role: keyof FontFamilyConfig,
    source: FontSource,
    assetNames: Partial<FontFamilyConfig>,
): string {
    if (source.type === 'system') return source.name;
    if (source.type === 'google') return source.name;
    return assetNames[role] ?? '';
}