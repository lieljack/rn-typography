import type { TextProps, TextStyle } from 'react-native';

// ─── Scale & Token types ────────────────────────────────────────────────────

export type FontWeight =
    | '100' | '200' | '300' | '400' | '500' | '600' | '700' | '800' | '900'
    | 'thin' | 'extralight' | 'light' | 'normal' | 'medium'
    | 'semibold' | 'bold' | 'extrabold' | 'black';

export type FontSize =
    | 'xs' | 'sm' | 'base' | 'lg' | 'xl'
    | '2xl' | '3xl' | '4xl' | '5xl' | '6xl' | '7xl' | '8xl' | '9xl';

export type LineHeight = 'none' | 'tight' | 'snug' | 'normal' | 'relaxed' | 'loose';

export type LetterSpacing = 'tighter' | 'tight' | 'normal' | 'wide' | 'wider' | 'widest';

export type TextAlign = 'left' | 'center' | 'right' | 'justify';

export type TextTransform = 'none' | 'uppercase' | 'lowercase' | 'capitalize';

export type TextDecoration = 'none' | 'underline' | 'line-through' | 'underline line-through';

// ─── Variant types ──────────────────────────────────────────────────────────

export type TypographyVariant =
    // Display
    | 'display-xl' | 'display-lg' | 'display-md' | 'display-sm'
    // Headings
    | 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6'
    // Body
    | 'body-xl' | 'body-lg' | 'body-md' | 'body-sm' | 'body-xs'
    // UI
    | 'label-lg' | 'label-md' | 'label-sm'
    | 'caption' | 'overline' | 'code' | 'quote';

// ─── Theme / Config types ───────────────────────────────────────────────────

export interface FontFamily {
    sans: string;
    serif: string;
    mono: string;
    display?: string;
    [key: string]: string | undefined;
}

export interface TypographyScale {
    /** Font size in px */
    size: number;
    /** Line height multiplier or px */
    lineHeight: number;
    /** Font weight */
    weight: TextStyle['fontWeight'];
    /** Letter spacing in px */
    letterSpacing?: number;
    /** Font family key or custom family name */
    family?: string;
    /** Text transform */
    transform?: TextTransform;
}

export type TypographyScaleMap = Record<TypographyVariant, TypographyScale>;

export interface TypographyTheme {
    /** Font families */
    fonts: FontFamily;
    /** Base font size (used for rem calculations) */
    baseFontSize: number;
    /** Scale definitions */
    scale: TypographyScaleMap;
    /** Default color (Tailwind class or hex) */
    defaultColor?: string;
}

// ─── Component prop types ────────────────────────────────────────────────────

export interface TypographyProps extends Omit<TextProps, 'style'> {
    /** Predefined variant */
    variant?: TypographyVariant;
    /** Tailwind/Uniwind className (merged with variant styles) */
    className?: string;
    /** Inline style overrides */
    style?: TextStyle;
    /** Children */
    children?: React.ReactNode;
    /** Font family - theme key or direct font name */
    family?: string;
    /** Color override - Tailwind color class or hex */
    color?: string;
    /** Font size override */
    size?: FontSize;
    /** Font weight override */
    weight?: FontWeight;
    /** Line height override */
    lineHeight?: LineHeight;
    /** Letter spacing override */
    tracking?: LetterSpacing;
    /** Text alignment */
    align?: TextAlign;
    /** Text transform */
    transform?: TextTransform;
    /** Text decoration */
    decoration?: TextDecoration;
    /** Number of lines before truncation */
    truncate?: number;
    /** Italic */
    italic?: boolean;
}

export interface TypographyProviderProps {
    children: React.ReactNode;
    /** Full or partial theme override */
    theme?: Partial<TypographyTheme>;
}