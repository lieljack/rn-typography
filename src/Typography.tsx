import React from "react";
import { Text, TextProps, TextStyle } from "react-native";
import { useTypographyContext } from "./context";
import {
  sizeScale,
  DisplaySize,
  HeadingSize,
  LabelSize,
  ParagraphSize,
} from "./tokens";

type TypeCategory = keyof typeof sizeScale;
type SizeFor<C extends TypeCategory> = keyof (typeof sizeScale)[C];

type TypographyVariant =
  | { category: "display"; size: DisplaySize }
  | { category: "heading"; size: HeadingSize }
  | { category: "label"; size: LabelSize }
  | { category: "paragraph"; size: ParagraphSize };

// ─────────────────────────────────────────────
// Style modifier props
// ─────────────────────────────────────────────

export type TextAlign = "left" | "center" | "right" | "justify";

export type TextWeight =
  | "normal"
  | "bold"
  | "100"
  | "200"
  | "300"
  | "400"
  | "500"
  | "600"
  | "700"
  | "800"
  | "900";

export type TypographyModifiers = {
  /**
   * Renders the text in italic.
   * @example <Paragraph.Medium italic>Note: this is optional</Paragraph.Medium>
   */
  italic?: boolean;

  /**
   * Sets the text alignment.
   * @example <Heading.Large align="center">Centered heading</Heading.Large>
   */
  align?: TextAlign;

  /**
   * Overrides the font weight.
   * Note: the weight will only render correctly if the corresponding
   * font file is loaded. Many custom fonts require a separate file per
   * weight rather than relying on this prop.
   * @example <Paragraph.Medium weight="700">Bold paragraph</Paragraph.Medium>
   */
  weight?: TextWeight;

  /**
   * Sets the text color.
   * @example <Label.Small color="#ef4444">Error message</Label.Small>
   */
  color?: string;
};

// ─────────────────────────────────────────────
// Main props type
// ─────────────────────────────────────────────

export type TypographyProps = TypographyVariant &
  TypographyModifiers &
  TextProps & {
    style?: TextStyle | TextStyle[];
  };

// ─────────────────────────────────────────────
// Resolve modifier props → TextStyle
// ─────────────────────────────────────────────

function resolveModifiers(modifiers: TypographyModifiers): TextStyle {
  const style: TextStyle = {};

  if (modifiers.italic) style.fontStyle = "italic";
  if (modifiers.align) style.textAlign = modifiers.align;
  if (modifiers.weight) style.fontWeight = modifiers.weight;
  if (modifiers.color) style.color = modifiers.color;

  return style;
}

// ─────────────────────────────────────────────
// Base component
// ─────────────────────────────────────────────

export const Typography = React.forwardRef<Text, TypographyProps>(
  (
    {
      category,
      size,
      italic,
      align,
      weight,
      color,
      style,
      ...rest
    }: TypographyProps,
    ref: React.Ref<Text>,
  ) => {
    const { typeScale } = useTypographyContext();
    const token = (typeScale[category] as Record<string, TextStyle>)[
      size as string
    ];
    const modifierStyle = resolveModifiers({ italic, align, weight, color });

    return <Text ref={ref} style={[token, modifierStyle, style]} {...rest} />;
  },
);
Typography.displayName = "Typography";

// ─────────────────────────────────────────────
// Variant factory
// ─────────────────────────────────────────────

function makeVariant<C extends TypeCategory>(category: C, size: SizeFor<C>) {
  const Component = React.forwardRef<
    Text,
    Omit<TypographyProps, "category" | "size">
  >(
    (
      props: Omit<TypographyProps, "category" | "size">,
      ref: React.Ref<Text>,
    ) => (
      <Typography
        ref={ref}
        category={category}
        size={size as never}
        {...props}
      />
    ),
  );
  Component.displayName = `${category}.${String(size)}`;
  return Component;
}

// ─────────────────────────────────────────────
// Shorthand variants
// ─────────────────────────────────────────────

export const Display = {
  Large: makeVariant("display", "large"),
  Medium: makeVariant("display", "medium"),
  Small: makeVariant("display", "small"),
  XSmall: makeVariant("display", "xSmall"),
};

export const Heading = {
  XXLarge: makeVariant("heading", "xxLarge"),
  XLarge: makeVariant("heading", "xLarge"),
  Large: makeVariant("heading", "large"),
  Medium: makeVariant("heading", "medium"),
  Small: makeVariant("heading", "small"),
  XSmall: makeVariant("heading", "xSmall"),
};

export const Label = {
  Large: makeVariant("label", "large"),
  Medium: makeVariant("label", "medium"),
  Small: makeVariant("label", "small"),
  XSmall: makeVariant("label", "xSmall"),
};

export const Paragraph = {
  Large: makeVariant("paragraph", "large"),
  Medium: makeVariant("paragraph", "medium"),
  Small: makeVariant("paragraph", "small"),
  XSmall: makeVariant("paragraph", "xSmall"),
};
