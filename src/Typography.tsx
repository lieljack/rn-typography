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

export type TypographyProps = TypographyVariant &
  TextProps & {
    style?: TextStyle | TextStyle[];
  };

export const Typography = React.forwardRef<Text, TypographyProps>(
  (
    { category, size, style, ...rest }: TypographyProps,
    ref: React.Ref<Text>,
  ) => {
    const { typeScale } = useTypographyContext();
    const token = (typeScale[category] as Record<string, TextStyle>)[
      size as string
    ];
    return <Text ref={ref} style={[token, style]} {...rest} />;
  },
);
Typography.displayName = "Typography";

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
