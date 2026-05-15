import React from "react";
import { Text, View, TouchableOpacity, ActivityIndicator } from "react-native";

interface ButtonProps {
  onPress: () => void;
  title: string;
  variant?: "primary" | "secondary" | "outline";
  size?: "sm" | "md" | "lg";
  loading?: boolean;
  disabled?: boolean;
  className?: string;
  icon?: React.ReactNode;
}

export const Button: React.FC<ButtonProps> = ({
  onPress,
  title,
  variant = "primary",
  size = "md",
  loading = false,
  disabled = false,
  className = "",
  icon,
}) => {
  const baseStyles = "flex-row items-center justify-center rounded-lg";

  const variantStyles = {
    primary: "bg-primary",
    secondary: "bg-amber",
    outline: "border border-primary bg-white",
  };

  const sizeStyles = {
    sm: "min-h-10 px-4 py-2",
    md: "min-h-12 px-5 py-3",
    lg: "min-h-14 px-6 py-4",
  };

  const textSizeStyles = {
    sm: "text-sm",
    md: "text-base",
    lg: "text-base",
  };

  const textColorStyle = variant === "outline" ? "text-primary" : "text-dark";

  return (
    <TouchableOpacity
      onPress={onPress}
      disabled={disabled || loading}
      className={`${baseStyles} ${variantStyles[variant]} ${sizeStyles[size]} ${
        disabled ? "opacity-50" : ""
      } ${className}`}
    >
      {loading ? (
        <ActivityIndicator color={variant === "outline" ? "#F97316" : "#111827"} />
      ) : (
        <View className="flex-row items-center justify-center gap-2">
          {icon}
          <Text
            className={`${textSizeStyles[size]} font-bold ${textColorStyle}`}
            numberOfLines={1}
          >
            {title}
          </Text>
        </View>
      )}
    </TouchableOpacity>
  );
};
