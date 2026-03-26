import React from 'react';
import { Text } from 'react-native';
import type { TypographyProps } from '../types';
import { useTypographyStyle } from '../hooks/useTypographyStyle';

/**
 * `Typography` — the base component for all text in the system.
 *
 * Composes variant definitions, prop overrides, Tailwind classNames,
 * and inline styles into a single unified `Text`.
 *
 * @example
 * // Simple variant usage
 * <Typography variant="h1">Hello world</Typography>
 *
 * @example
 * // Prop overrides
 * <Typography variant="body-md" weight="semibold" align="center" color="#6366f1">
 *   Semibold, centered, indigo
 * </Typography>
 *
 * @example
 * // With Tailwind className (Uniwind)
 * <Typography variant="label-sm" className="text-primary opacity-70">
 *   Muted label
 * </Typography>
 */
export function Typography({
    variant = 'body-md',
    children,
    truncate,
    ...props
}: TypographyProps) {
    const { style, className } = useTypographyStyle({ variant, truncate, ...props });

    return (
        <Text
      className= { className || undefined
}
style = { style }
numberOfLines = { truncate }
{...(props as any) }
    >
    { children }
    </Text>
  );
}

// ─── Convenience aliases ──────────────────────────────────────────────────────

type Alias = Omit<TypographyProps, 'variant'>;

export const Display = (p: Alias) => <Typography variant="display-md" {...p } />;
export const H1 = (p: Alias) => <Typography variant="h1" {...p } />;
export const H2 = (p: Alias) => <Typography variant="h2" {...p } />;
export const H3 = (p: Alias) => <Typography variant="h3" {...p } />;
export const H4 = (p: Alias) => <Typography variant="h4" {...p } />;
export const H5 = (p: Alias) => <Typography variant="h5" {...p } />;
export const H6 = (p: Alias) => <Typography variant="h6" {...p } />;
export const Body = (p: Alias) => <Typography variant="body-md" {...p } />;
export const BodySm = (p: Alias) => <Typography variant="body-sm" {...p } />;
export const BodyLg = (p: Alias) => <Typography variant="body-lg" {...p } />;
export const Label = (p: Alias) => <Typography variant="label-md" {...p } />;
export const Caption = (p: Alias) => <Typography variant="caption" {...p } />;
export const Overline = (p: Alias) => <Typography variant="overline" {...p } />;
export const Code = (p: Alias) => <Typography variant="code" {...p } />;
export const Quote = (p: Alias) => <Typography variant="quote" {...p } />;