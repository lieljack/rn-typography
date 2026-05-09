// ─────────────────────────────────────────────
// src/loaders/SystemFontLoader.ts
// No-op loader for system fonts — always returns loaded immediately
// ─────────────────────────────────────────────
import { FontFamilyConfig, FontSourceConfig } from '../tokens';
import { FontLoader, FontLoaderResult } from './types';

/**
 * Creates a loader for projects using only system fonts.
 * Since system fonts require no loading, this returns \`loaded: true\`
 * synchronously with no side effects.
 *
 * All sources passed to this loader must have \`type: 'system'\`.
 *
 * @example
 * const useMyFonts = createSystemFontLoader();
 *
 * // In TypographyProvider:
 * fontSources={{
 *   bold:    { type: 'system', name: 'Georgia' },
 *   medium:  { type: 'system', name: 'Georgia' },
 *   regular: { type: 'system', name: 'Georgia' },
 * }}
 */
export function createSystemFontLoader(): FontLoader {
    return function useSystemFontLoader(
        sources: FontSourceConfig,
    ): FontLoaderResult {
        const fonts: FontFamilyConfig = {
            bold: sources.bold.type === 'system' ? sources.bold.name : '',
            medium: sources.medium.type === 'system' ? sources.medium.name : '',
            regular: sources.regular.type === 'system' ? sources.regular.name : '',
        };

        return { fonts, loaded: true, error: null };
    };
}