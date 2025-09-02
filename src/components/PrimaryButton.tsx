import React from "react";
import { TouchableOpacity, Text } from "react-native";
import { colors, spacing, radius } from "../utils/theme";

type ButtonProps = {
  onPress: () => void;
  title: string;
};

const PrimaryButton: React.FC<ButtonProps> = ({ title, onPress }) => {
  return (
    <TouchableOpacity
      onPress={onPress}
      style={{
        backgroundColor: colors.primary,
        paddingVertical: spacing(1.5),
        paddingHorizontal: spacing(3),
        borderRadius: radius.md,
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <Text
        style={{
          color: colors.bg,
          fontWeight: "600",
          fontSize: 16,
        }}
      >
        {title}
      </Text>
    </TouchableOpacity>
  );
};

export default PrimaryButton;
