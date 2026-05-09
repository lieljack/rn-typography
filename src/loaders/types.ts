// ─────────────────────────────────────────────
// src/loaders/types.ts
// ─────────────────────────────────────────────
import { FontFamilyConfig, FontSourceConfig } from '../tokens';

export type FontLoaderResult = {
    /** Resolved font family names to pass to TypographyProvider */
    fonts: FontFamilyConfig;
    loaded: boolean;
    error: Error | null;
};

/**
 * A font loader is a React hook that accepts a FontSourceConfig,
 * loads the fonts using whatever mechanism is appropriate for the
 * platform / framework, and returns the resolved names + loading state.
 *
 * Built-in loaders:
 *  - createExpoFontLoader()  → uses expo-font (useFonts)
 *  - createRNFontLoader()    → uses react-native's Font.loadAsync
 *  - createSystemFontLoader() → no-op (system fonts are always ready)
 *
 * You can write your own by implementing this signature.
 */
export type FontLoader = (sources: FontSourceConfig) => FontLoaderResult;