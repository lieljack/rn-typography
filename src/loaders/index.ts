// ─────────────────────────────────────────────
// src/loaders/index.ts
// Font loader abstraction — framework-agnostic core + platform adapters
// ─────────────────────────────────────────────

export type { FontLoaderResult, FontLoader } from './types';
export { createExpoFontLoader } from './ExpoFontLoader';
export { createRNFontLoader } from './RNFontLoader';
export { createSystemFontLoader } from './SystemFontLoader';