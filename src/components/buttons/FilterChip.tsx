import React from "react";
import { TouchableOpacity, Text, View } from "react-native";
import { COLORS } from "@constants/config";

interface FilterChipProps {
  label: string;
  selected?: boolean;
  onPress: () => void;
  icon?: React.ReactNode;
}

export const FilterChip: React.FC<FilterChipProps> = ({
  label,
  selected = false,
  onPress,
  icon,
}) => {
  return (
    <TouchableOpacity
      onPress={onPress}
      className={`min-h-10 flex-row items-center gap-2 rounded-full border px-4 py-2 ${
        selected ? "bg-primary border-primary" : "bg-white border-border"
      }`}
    >
      {icon}
      <Text
        className={`text-sm font-bold ${selected ? "text-dark" : "text-text-secondary"}`}
        numberOfLines={1}
      >
        {label}
      </Text>
    </TouchableOpacity>
  );
};
