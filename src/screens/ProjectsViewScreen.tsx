import React, { useState } from "react";
import { View, Text, ScrollView, TouchableOpacity } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useAppStore } from "@store/index";
import { SECTORS, ZONES } from "@constants/config";
import { SectionHeader } from "@components/common/SectionHeader";
import { ProjectCard } from "@components/cards/ProjectCard";
import { groupProjectsByZone, groupProjectsBySector, groupProjectsByState } from "@utils/mockData";

export const ProjectsViewScreen: React.FC = () => {
  const [viewMode, setViewMode] = useState<"zone" | "sector" | "state" | "alphabetical">("zone");
  const { projects, selectedState, setSelectedState } = useAppStore();

  const zoneGrouped = groupProjectsByZone(projects);
  const sectorGrouped = groupProjectsBySector(projects);
  const stateGrouped = groupProjectsByState(projects);
  const viewModes = [
    { value: "zone", label: "Zone" },
    { value: "sector", label: "Sector" },
    { value: "state", label: "State" },
    { value: "alphabetical", label: "A-Z" },
  ] as const;

  const renderViewModeSelector = () => (
    <View className="flex-row gap-2 mb-4 px-4">
      {viewModes.map((mode) => (
        <TouchableOpacity
          key={mode.value}
          onPress={() => setViewMode(mode.value)}
          className={`min-h-12 flex-1 items-center justify-center rounded-lg border px-2 ${
            viewMode === mode.value
              ? "bg-primary border-primary"
              : "bg-white border-border"
          }`}
        >
          <Text
            className={`text-xs font-bold text-center capitalize ${
              viewMode === mode.value ? "text-dark" : "text-text-secondary"
            }`}
            numberOfLines={1}
          >
            {mode.label}
          </Text>
        </TouchableOpacity>
      ))}
    </View>
  );

  const renderSelectedStateProjects = () => {
    if (!selectedState) return null;

    const items = projects.filter((project) => project.state === selectedState);

    return (
      <View className="mb-6">
        <View className="mx-4 mb-4 rounded-xl border border-primary bg-white p-4">
          <View className="flex-row items-start justify-between gap-3">
            <View className="flex-1">
              <Text className="text-lg font-extrabold text-text-primary">
                {selectedState} Projects
              </Text>
              <Text className="mt-1 text-sm text-text-secondary">
                Opened from Project Compass • {items.length} projects
              </Text>
            </View>
            <TouchableOpacity
              onPress={() => setSelectedState(null)}
              className="rounded-full bg-light px-3 py-2"
            >
              <Text className="text-xs font-bold text-primary">Clear</Text>
            </TouchableOpacity>
          </View>
        </View>

        <View className="px-4 gap-3">
          {items.map((project) => (
            <ProjectCard key={project.id} project={project} onPress={() => {}} />
          ))}
        </View>
      </View>
    );
  };

  const renderZoneView = () => (
    <View>
      {Object.entries(zoneGrouped).map(([zone, items]) => (
        <View key={zone} className="mb-6">
          <SectionHeader
            title={zone.charAt(0).toUpperCase() + zone.slice(1)}
            subtitle={`${items.length} projects`}
            className="px-4"
          />
          <View className="px-4 gap-3">
            {items.slice(0, 3).map((project) => (
              <ProjectCard key={project.id} project={project} onPress={() => {}} />
            ))}
          </View>
        </View>
      ))}
    </View>
  );

  const renderSectorView = () => (
    <View>
      {SECTORS.map((sector) => {
        const items = sectorGrouped[sector];
        if (items.length === 0) return null;
        return (
          <View key={sector} className="mb-6">
            <SectionHeader
              title={sector}
              subtitle={`${items.length} projects`}
              className="px-4"
            />
            <View className="px-4 gap-3">
              {items.slice(0, 3).map((project) => (
                <ProjectCard key={project.id} project={project} onPress={() => {}} />
              ))}
            </View>
          </View>
        );
      })}
    </View>
  );

  const renderStateView = () => (
    <View>
      {Object.entries(stateGrouped).map(([state, items]) => {
        if (items.length === 0) return null;
        return (
          <View key={state} className="mb-6">
            <SectionHeader
              title={state}
              subtitle={`${items.length} projects`}
              className="px-4"
            />
            <View className="px-4 gap-3">
              {items.slice(0, 2).map((project) => (
                <ProjectCard key={project.id} project={project} onPress={() => {}} />
              ))}
            </View>
          </View>
        );
      })}
    </View>
  );

  return (
    <SafeAreaView edges={["top", "left", "right"]} className="flex-1 bg-light">
      <ScrollView showsVerticalScrollIndicator={false} className="flex-1">
        <View className="pt-4">
          <SectionHeader
            title={selectedState ? "State Projects" : "View Projects"}
            subtitle={
              selectedState
                ? `Showing projects from ${selectedState}`
                : "Browse projects in different ways"
            }
            className="px-4 mb-4"
          />
          {selectedState ? renderSelectedStateProjects() : (
            <>
              {renderViewModeSelector()}

              {viewMode === "zone" && renderZoneView()}
              {viewMode === "sector" && renderSectorView()}
              {viewMode === "state" && renderStateView()}
              {viewMode === "alphabetical" && (
                <View className="px-4">
                  {[...projects]
                    .sort((a, b) => a.name.localeCompare(b.name))
                    .slice(0, 12)
                    .map((project) => (
                      <ProjectCard key={project.id} project={project} onPress={() => {}} />
                    ))}
                </View>
              )}
            </>
          )}
        </View>

        <View className="pb-20" />
      </ScrollView>
    </SafeAreaView>
  );
};

export default ProjectsViewScreen;
