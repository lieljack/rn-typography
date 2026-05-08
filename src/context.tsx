import React, { createContext, useContext, useMemo } from "react";
import { TextStyle } from "react-native";
import {
  FontFamilyConfig,
  TypeCategory,
  defaultFontFamily,
  sizeScale,
} from "./tokens";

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

export type TypographyProviderProps = {
  /**
   * Override any or all font families.
   *
   * @example
   * fonts={{ bold: 'Poppins-Bold', medium: 'Poppins-Medium', regular: 'Poppins-Regular' }}
   */
  fonts?: Partial<FontFamilyConfig>;
  children: React.ReactNode;
};

export function TypographyProvider({
  fonts,
  children,
}: TypographyProviderProps) {
  const resolvedFonts: FontFamilyConfig = useMemo(
    () => ({ ...defaultFontFamily, ...fonts }),
    [fonts],
  );

  const typeScale = useMemo(() => {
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
  }, [resolvedFonts]);

  return (
    <TypographyContext.Provider value={{ fonts: resolvedFonts, typeScale }}>
      {children}
    </TypographyContext.Provider>
  );
}

export function useTypographyContext(): TypographyContextValue {
  const ctx = useContext(TypographyContext);
  if (!ctx)
    throw new Error(
      "useTypographyContext must be used inside <TypographyProvider>",
    );
  return ctx;
}
