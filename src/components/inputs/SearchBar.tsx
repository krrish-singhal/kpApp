import React from "react";
import { TextInput, View, Text } from "react-native";
import { Search } from "lucide-react-native";
import { COLORS } from "@constants/config";

interface SearchBarProps {
  placeholder?: string;
  onChangeText: (text: string) => void;
  value: string;
  className?: string;
}

export const SearchBar: React.FC<SearchBarProps> = ({
  placeholder = "Search projects...",
  onChangeText,
  value,
  className = "",
}) => {
  return (
    <View className={`min-h-12 flex-row items-center rounded-lg border border-border bg-white px-4 ${className}`}>
      <Search size={19} color={COLORS.text.secondary} />
      <TextInput
        placeholder={placeholder}
        value={value}
        onChangeText={onChangeText}
        placeholderTextColor={COLORS.text.secondary}
        className="ml-3 flex-1 py-3 text-base text-text-primary"
      />
    </View>
  );
};
