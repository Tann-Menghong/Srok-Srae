import React from "react";
import { Text, TextProps, TextStyle } from "react-native";
import { fonts } from "../theme/fonts";
import { colors } from "../theme/colors";

interface Props extends TextProps {
  variant?: "display" | "displayRegular" | "body" | "bodyBold";
  color?: string;
  size?: number;
  style?: TextStyle;
}

/** Text wrapper that defaults to our Khmer-supporting font family. */
export function KhmerText({
  variant = "body",
  color = colors.textDark,
  size = 14,
  style,
  children,
  ...rest
}: Props) {
  return (
    <Text
      {...rest}
      style={[{ fontFamily: fonts[variant], color, fontSize: size }, style]}
    >
      {children}
    </Text>
  );
}
