import { TextStyle } from "react-native";
import { sizeScale, TypeCategory } from "../tokens";
import { useTypographyContext } from "../context";

type SizeFor<C extends TypeCategory> = keyof typeof sizeScale[C];

export function useTypography<C extends TypeCategory>(
    category: C,
    size: SizeFor<C>,
): TextStyle {
    const { typeScale } = useTypographyContext();
    return (typeScale[category] as Record<string, TextStyle>)[size as string];
}
