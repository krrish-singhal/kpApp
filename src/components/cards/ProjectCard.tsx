import React from "react";
import { View, Text, TouchableOpacity } from "react-native";
import { MapPin, Building2, Phone, Mail } from "lucide-react-native";
import { COLORS } from "@constants/config";
import type { Project } from "@app-types/index";

interface ProjectCardProps {
  project: Project;
  onPress: () => void;
  isSaved?: boolean;
  onSaveToggle?: () => void;
}

export const ProjectCard: React.FC<ProjectCardProps> = ({
  project,
  onPress,
  isSaved = false,
  onSaveToggle,
}) => {
  const getStageColor = (stage: string) => {
    switch (stage) {
      case "Lead":
        return "#FBBF24";
      case "Negotiation":
        return "#F97316";
      case "Contract":
        return "#3B82F6";
      case "Active":
        return "#10B981";
      case "Completed":
        return "#6B7280";
      default:
        return COLORS.text.secondary;
    }
  };

  const uploadTime = new Date(project.uploadedAt);
  const timeAgo = Math.floor((Date.now() - uploadTime.getTime()) / (1000 * 60));
  const timeLabel = timeAgo < 60 ? `${timeAgo}m ago` : `${Math.floor(timeAgo / 60)}h ago`;

  return (
    <TouchableOpacity
      onPress={onPress}
      className="mb-3 rounded-xl border border-border bg-white p-4 active:opacity-80"
    >
      <View className="flex-row justify-between items-start mb-3">
        <View className="flex-1">
          <Text className="text-base font-extrabold text-text-primary" numberOfLines={1}>
            {project.name}
          </Text>
          <Text className="mt-1 text-sm font-medium text-text-secondary">{project.sector}</Text>
        </View>
        <View
          className="rounded-full px-3 py-1"
          style={{ backgroundColor: getStageColor(project.stage) + "20" }}
        >
          <Text
            className="text-xs font-bold"
            style={{ color: getStageColor(project.stage) }}
          >
            {project.stage}
          </Text>
        </View>
      </View>

      <View className="gap-2 mb-3">
        <View className="flex-row items-center gap-2">
          <MapPin size={14} color={COLORS.text.secondary} />
          <Text className="flex-1 text-xs leading-5 text-text-secondary">
            {project.state} • {project.zone}
          </Text>
        </View>

        <View className="flex-row items-center gap-2">
          <Building2 size={14} color={COLORS.text.secondary} />
          <Text className="flex-1 text-xs leading-5 text-text-secondary">{project.contact}</Text>
        </View>

        <View className="flex-row items-center gap-2">
          <Phone size={14} color={COLORS.text.secondary} />
          <Text className="text-xs leading-5 text-text-secondary">{project.phone}</Text>
        </View>

        <View className="flex-row items-center gap-2">
          <Mail size={14} color={COLORS.text.secondary} />
          <Text className="text-xs leading-5 text-text-secondary">{project.email}</Text>
        </View>
      </View>

      <View className="flex-row justify-between items-center pt-3 border-t border-border">
        <Text className="text-xs text-text-secondary">{timeLabel}</Text>
        <View className="flex-row items-center gap-2">
          <Text className="text-xs font-semibold text-text-primary">
            ₹{(project.budget / 100000).toFixed(1)}L
          </Text>
        </View>
      </View>
    </TouchableOpacity>
  );
};
