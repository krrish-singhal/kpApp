import React, { useEffect, useMemo, useRef, useState } from "react";
import { Animated, View, Text, TouchableOpacity } from "react-native";
import { COLORS, ZONES } from "@constants/config";

interface CompassWidgetProps {
  userZone: string;
  onZoneSelect: (zone: string) => void;
  onStateSelect?: (state: string, zone: string) => void;
}

const getProjectCount = (state: string, zone: string) => {
  const seed = `${zone}-${state}`.split("").reduce((sum, char) => sum + char.charCodeAt(0), 0);
  return (seed % 44) + 7;
};

export const CompassWidget: React.FC<CompassWidgetProps> = ({
  userZone,
  onZoneSelect,
  onStateSelect,
}) => {
  const [expandedZone, setExpandedZone] = useState<string | null>(userZone);
  const pulse = useRef(new Animated.Value(1)).current;

  const isActive = (zone: string) => userZone === zone;
  const activeZone = ZONES[userZone as keyof typeof ZONES];

  const activeProjectCount = useMemo(() => {
    return activeZone.states.reduce((total, state) => total + getProjectCount(state, userZone), 0);
  }, [activeZone.states, userZone]);

  useEffect(() => {
    const animation = Animated.loop(
      Animated.sequence([
        Animated.timing(pulse, {
          toValue: 0.38,
          duration: 650,
          useNativeDriver: true,
        }),
        Animated.timing(pulse, {
          toValue: 1,
          duration: 650,
          useNativeDriver: true,
        }),
      ])
    );

    animation.start();
    return () => animation.stop();
  }, [pulse]);

  const handleZonePress = (zone: string) => {
    setExpandedZone(expandedZone === zone ? null : zone);
    onZoneSelect(zone);
  };

  return (
    <View className="mb-5 rounded-xl border border-border bg-white p-5">
      <View className="mb-4 flex-row items-start justify-between">
        <View className="flex-1">
          <Text className="text-lg font-extrabold text-text-primary">Project Compass</Text>
          <Text className="mt-1 text-sm text-text-secondary">
            Active login area: {activeZone.name} • {activeProjectCount} new projects
          </Text>
        </View>
        <View className="rounded-full bg-primary px-3 py-1">
          <Text className="text-xs font-extrabold text-dark">Live</Text>
        </View>
      </View>

      <View className="mb-4 items-center">
        <View className="relative h-52 w-52 items-center justify-center rounded-full border-2 border-border bg-light">
          <View className="absolute left-1/2 top-4 -ml-10 items-center">
            <TouchableOpacity
              onPress={() => handleZonePress("north")}
              className={`min-w-20 items-center rounded-lg border px-4 py-2 ${
                isActive("north") ? "border-primary bg-primary" : "border-border bg-white"
              }`}
            >
              <Animated.View style={{ opacity: isActive("north") ? pulse : 1 }}>
                <Text className={`text-xs font-extrabold ${isActive("north") ? "text-dark" : "text-primary"}`}>
                  North
                </Text>
              </Animated.View>
            </TouchableOpacity>
          </View>

          <View className="absolute right-4 top-1/2 -mt-5 items-center">
            <TouchableOpacity
              onPress={() => handleZonePress("east")}
              className={`min-w-16 items-center rounded-lg border px-3 py-2 ${
                isActive("east") ? "border-primary bg-primary" : "border-border bg-white"
              }`}
            >
              <Animated.View style={{ opacity: isActive("east") ? pulse : 1 }}>
                <Text className={`text-xs font-extrabold ${isActive("east") ? "text-dark" : "text-primary"}`}>
                  East
                </Text>
              </Animated.View>
            </TouchableOpacity>
          </View>

          <View className="absolute left-4 top-1/2 -mt-5 items-center">
            <TouchableOpacity
              onPress={() => handleZonePress("west")}
              className={`min-w-16 items-center rounded-lg border px-3 py-2 ${
                isActive("west") ? "border-primary bg-primary" : "border-border bg-white"
              }`}
            >
              <Animated.View style={{ opacity: isActive("west") ? pulse : 1 }}>
                <Text className={`text-xs font-extrabold ${isActive("west") ? "text-dark" : "text-primary"}`}>
                  West
                </Text>
              </Animated.View>
            </TouchableOpacity>
          </View>

          <View className="absolute bottom-4 left-1/2 -ml-10 items-center">
            <TouchableOpacity
              onPress={() => handleZonePress("south")}
              className={`min-w-20 items-center rounded-lg border px-4 py-2 ${
                isActive("south") ? "border-primary bg-primary" : "border-border bg-white"
              }`}
            >
              <Animated.View style={{ opacity: isActive("south") ? pulse : 1 }}>
                <Text className={`text-xs font-extrabold ${isActive("south") ? "text-dark" : "text-primary"}`}>
                  South
                </Text>
              </Animated.View>
            </TouchableOpacity>
          </View>

          <View className="h-5 w-5 rounded-full bg-primary" />
        </View>
      </View>

      {expandedZone && (
        <View className="mt-4 rounded-lg bg-light p-3">
          <View className="mb-3 flex-row items-center justify-between">
            <Text className="text-sm font-extrabold text-text-primary">
              {ZONES[expandedZone as keyof typeof ZONES].name} States
            </Text>
            <View className="rounded-full bg-white px-3 py-1">
              <Text className="text-xs font-bold text-primary">Active projects</Text>
            </View>
          </View>
          <View className="gap-2">
            {ZONES[expandedZone as keyof typeof ZONES].states.map((state) => (
              <TouchableOpacity
                key={state}
                onPress={() => {
                  onZoneSelect(expandedZone);
                  onStateSelect?.(state, expandedZone);
                }}
                className="min-h-11 flex-row items-center justify-between rounded-lg border border-border bg-white p-3"
              >
                <Text className="text-sm font-bold text-text-primary">{state}</Text>
                <View className="rounded-full bg-primary px-3 py-1">
                  <Text className="text-xs font-bold text-dark">
                    {getProjectCount(state, expandedZone)} new
                  </Text>
                </View>
              </TouchableOpacity>
            ))}
          </View>
        </View>
      )}
    </View>
  );
};
