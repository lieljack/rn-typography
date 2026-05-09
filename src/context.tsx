// ─────────────────────────────────────────────
// src/context.tsx
// ─────────────────────────────────────────────
import React, { createContext, useContext, useMemo } from "react";
import { TextStyle } from "react-native";
import {
  FontFamilyConfig,
  TypeCategory,
  defaultFontFamily,
  sizeScale,
  FontSourceConfig,
} from "./tokens";
import { FontLoader } from "./loaders/types";

// ─────────────────────────────────────────────
// Type scale shape
// ─────────────────────────────────────────────

type TypeScale = {
  [Cat in TypeCategory]: {
    [Size in keyof (typeof sizeScale)[Cat]]: TextStyle;
  };
};

type TypographyContextValue = {
  fonts: FontFamilyConfig;
  typeScale: TypeScale;
};

const TypographyContext = createContext<TypographyContextValue | null>(null);

// ─────────────────────────────────────────────
// Provider props
// ─────────────────────────────────────────────

export type TypographyProviderProps = {
  /**
   * Override any or all font families directly by name.
   * Use this when you are managing font loading yourself.
   *
   * @example
   * fonts={{ bold: 'Inter-Bold', medium: 'Inter-Medium', regular: 'Inter-Regular' }}
   */
  fonts?: Partial<FontFamilyConfig>;

  /**
   * Declarative font sources. Pass this together with a \`loader\` to let
   * the provider handle font loading internally.
   *
   * @example — Google Fonts (Expo)
   * import { Inter_700Bold, Inter_500Medium, Inter_400Regular } from '@expo-google-fonts/inter';
   * import { createExpoFontLoader } from 'rn-typescale';
   *
   * <TypographyProvider
   *   loader={createExpoFontLoader()}
   *   fontSources={{
   *     bold:    { type: 'google', fontObject: { Inter_700Bold },    name: 'Inter_700Bold' },
   *     medium:  { type: 'google', fontObject: { Inter_500Medium },  name: 'Inter_500Medium' },
   *     regular: { type: 'google', fontObject: { Inter_400Regular }, name: 'Inter_400Regular' },
   *   }}
   *   fallback={<SplashScreen />}
   * >
   *
   * @example — Local assets (Expo)
   * <TypographyProvider
   *   loader={createExpoFontLoader({ bold: 'Inter-Bold', medium: 'Inter-Medium', regular: 'Inter-Regular' })}
   *   fontSources={{
   *     bold:    { type: 'asset', file: require('./assets/fonts/Inter-Bold.ttf') },
   *     medium:  { type: 'asset', file: require('./assets/fonts/Inter-Medium.ttf') },
   *     regular: { type: 'asset', file: require('./assets/fonts/Inter-Regular.ttf') },
   *   }}
   *   fallback={<SplashScreen />}
   * >
   */
  fontSources?: FontSourceConfig;

  /**
   * The loader hook to use when \`fontSources\` is provided.
   * Create one with \`createExpoFontLoader()\`, \`createRNFontLoader()\`,
   * or \`createSystemFontLoader()\`, or write your own.
   */
  loader?: FontLoader;

  /**
   * Rendered while fonts are loading. Only used when \`fontSources\`
   * and \`loader\` are both provided.
   * Defaults to \`null\` (nothing rendered).
   */
  fallback?: React.ReactNode;

  /**
   * Called once fonts are successfully loaded.
   * Useful for hiding a splash screen.
   *
   * @example
   * onFontsLoaded={() => SplashScreen.hideAsync()}
   */
  onFontsLoaded?: () => void;

  /**
   * Called if the font loader encounters an error.
   */
  onFontError?: (error: Error) => void;

  children: React.ReactNode;
};

// ─────────────────────────────────────────────
// Inner component that runs the loader hook
// (hooks must be called unconditionally, so we
//  isolate this behind a conditional render)
// ─────────────────────────────────────────────

type InnerProviderProps = {
  loader: FontLoader;
  fontSources: FontSourceConfig;
  fallback: React.ReactNode;
  onFontsLoaded?: () => void;
  onFontError?: (error: Error) => void;
  children: React.ReactNode;
};

function LoadingProvider({
  loader,
  fontSources,
  fallback,
  onFontsLoaded,
  onFontError,
  children,
}: InnerProviderProps) {
  const { fonts, loaded, error } = loader(fontSources);

  // Callbacks
  const prevLoaded = React.useRef(false);
  React.useEffect(() => {
    if (loaded && !prevLoaded.current) {
      prevLoaded.current = true;
      onFontsLoaded?.();
    }
  }, [loaded, onFontsLoaded]);

  React.useEffect(() => {
    if (error) onFontError?.(error);
  }, [error, onFontError]);

  const typeScale = useMemo(() => buildTypeScale(fonts), [fonts]);

  if (!loaded) return <>{fallback ?? null}</>;

  return (
    <TypographyContext.Provider value={{ fonts, typeScale }}>
      {children}
    </TypographyContext.Provider>
  );
}

// ─────────────────────────────────────────────
// Public provider
// ─────────────────────────────────────────────

export function TypographyProvider({
  fonts,
  fontSources,
  loader,
  fallback,
  onFontsLoaded,
  onFontError,
  children,
}: TypographyProviderProps) {
  // Mode 1: declarative source loading
  if (fontSources && loader) {
    return (
      <LoadingProvider
        loader={loader}
        fontSources={fontSources}
        fallback={fallback}
        onFontsLoaded={onFontsLoaded}
        onFontError={onFontError}
      >
        {children}
      </LoadingProvider>
    );
  }

  // Mode 2: manual font names (legacy / self-managed loading)
  return (
    <ManualProvider fonts={fonts} onFontsLoaded={onFontsLoaded}>
      {children}
    </ManualProvider>
  );
}

function ManualProvider({
  fonts,
  onFontsLoaded,
  children,
}: Pick<TypographyProviderProps, "fonts" | "onFontsLoaded" | "children">) {
  const resolvedFonts = useMemo(
    () => ({ ...defaultFontFamily, ...fonts }),
    [fonts],
  );
  const typeScale = useMemo(
    () => buildTypeScale(resolvedFonts),
    [resolvedFonts],
  );

  React.useEffect(() => {
    onFontsLoaded?.();
  }, [onFontsLoaded]);

  return (
    <TypographyContext.Provider value={{ fonts: resolvedFonts, typeScale }}>
      {children}
    </TypographyContext.Provider>
  );
}

// ─────────────────────────────────────────────
// Helpers
// ─────────────────────────────────────────────

function buildTypeScale(resolvedFonts: FontFamilyConfig): TypeScale {
  const build = (
    fontFamily: string,
    sizes: Record<string, { fontSize: number; lineHeight: number }>,
  ) =>
    Object.fromEntries(
      Object.entries(sizes).map(([size, val]) => [
        size,
        { ...val, fontFamily },
      ]),
    );

  return {
    display: build(resolvedFonts.bold, sizeScale.display),
    heading: build(resolvedFonts.bold, sizeScale.heading),
    label: build(resolvedFonts.medium, sizeScale.label),
    paragraph: build(resolvedFonts.regular, sizeScale.paragraph),
  } as TypeScale;
}

// ─────────────────────────────────────────────
// Hook
// ─────────────────────────────────────────────

export function useTypographyContext(): TypographyContextValue {
  const ctx = useContext(TypographyContext);
  if (!ctx)
    throw new Error(
      "useTypographyContext must be used inside <TypographyProvider>",
    );
  return ctx;
}
