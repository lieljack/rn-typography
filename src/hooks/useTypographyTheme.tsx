import React, { createContext, useContext, useMemo } from "react";
import type { TypographyProviderProps, TypographyTheme } from "../types";
import { defaultTheme } from "../utils/defaultTheme";
import { mergeTheme } from "../utils/styleUtils";

const TypographyContext = createContext<TypographyTheme>(defaultTheme);

/**
 * Wrap your app (or a subtree) with TypographyProvider to inject a custom theme.
 *
 * ```tsx
 * <TypographyProvider theme={{ fonts: { sans: 'Inter_400Regular' } }}>
 *   <App />
 * </TypographyProvider>
 * ```
 */
export function TypographyProvider({
  children,
  theme,
}: TypographyProviderProps) {
  const resolved = useMemo(() => mergeTheme(defaultTheme, theme), [theme]);
  return (
    <TypographyContext.Provider value={resolved}>
      {children}
    </TypographyContext.Provider>
  );
}

/** Access the active typography theme anywhere in the tree. */
export function useTypographyTheme(): TypographyTheme {
  return useContext(TypographyContext);
}
