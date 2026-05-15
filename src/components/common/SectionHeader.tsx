import React from "react";
import { View, Text } from "react-native";
import { COLORS } from "@constants/config";

interface SectionHeaderProps {
  title: string;
  subtitle?: string;
  actionLabel?: string;
  onAction?: () => void;
  className?: string;
}

export const SectionHeader: React.FC<SectionHeaderProps> = ({
  title,
  subtitle,
  actionLabel,
  onAction,
  className = "",
}) => {
  return (
    <View className={`mb-5 ${className}`}>
      <View className="flex-row items-start justify-between gap-3">
        <View className="flex-1">
          <Text className="text-2xl font-extrabold text-text-primary" numberOfLines={2}>
            {title}
          </Text>
        </View>
        {actionLabel && (
          <Text onPress={onAction} className="mt-1 text-sm font-bold text-primary">
            {actionLabel}
          </Text>
        )}
      </View>
      {subtitle && <Text className="mt-1 text-sm leading-5 text-text-secondary">{subtitle}</Text>}
    </View>
  );
};
