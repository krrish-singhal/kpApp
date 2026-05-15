import React, { useEffect, useState } from "react";
import { Platform, View, Text } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Clock, Users, Zap } from "lucide-react-native";
import { COLORS } from "@constants/config";

export const ClockTicker: React.FC = () => {
  const [time, setTime] = useState(new Date());
  const insets = useSafeAreaInsets();
  const bottomInset = Platform.OS === "ios" ? insets.bottom : 0;
  const bottomPadding = Platform.OS === "android" ? 28 : Math.max(bottomInset, 10);

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString("en-IN", {
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: true,
    });
  };

  const formatDate = (date: Date) => {
    return date.toLocaleDateString("en-IN", {
      weekday: "short",
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  };

  return (
    <View
      className="flex-row items-center justify-between border-t border-border bg-dark px-4 pt-3"
      style={{ paddingBottom: bottomPadding }}
    >
      <View className="flex-row items-center gap-2">
        <Clock size={16} color={COLORS.primary} />
        <View>
          <Text className="text-sm font-extrabold text-white">{formatTime(time)}</Text>
          <Text className="text-xs text-gray-400">{formatDate(time)}</Text>
        </View>
      </View>

      <View className="flex-row items-center gap-4">
        <View className="flex-row items-center gap-1">
          <Users size={14} color={COLORS.primary} />
          <Text className="text-xs font-bold text-white">2.3K Online</Text>
        </View>

        <View className="flex-row items-center gap-1">
          <Zap size={14} color={COLORS.primary} />
          <Text className="text-xs font-bold text-white">Live</Text>
        </View>
      </View>
    </View>
  );
};
