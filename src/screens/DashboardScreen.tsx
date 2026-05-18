import React from "react";
import { View, Text, ScrollView, ActivityIndicator, RefreshControl, FlatList } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useNavigation } from "@react-navigation/native";
import { useAppStore } from "@store/index";
import { SearchBar } from "@components/inputs/SearchBar";
import { FilterChip } from "@components/buttons/FilterChip";
import { ProjectCard } from "@components/cards/ProjectCard";
import { SectionHeader } from "@components/common/SectionHeader";
import { CompassWidget } from "@components/dashboard/CompassWidget";
import { SECTORS } from "@constants/config";

export const DashboardScreen: React.FC = () => {
  const navigation = useNavigation<any>();
  const {
    projects,
    filteredProjects,
    searchQuery,
    selectedSector,
    userZone,
    setSearchQuery,
    setSelectedSector,
    setSelectedState,
    setUserZone,
    initializeProjects,
  } = useAppStore();

  const [refreshing, setRefreshing] = React.useState(false);
  const [isLoading, setIsLoading] = React.useState(true);

  React.useEffect(() => {
    setIsLoading(true);
    setTimeout(() => {
      if (projects.length === 0) {
        initializeProjects();
      }
      setIsLoading(false);
    }, 1500);
  }, []);

  const handleSearch = (text: string) => {
    setSearchQuery(text);
    const filtered = projects.filter((p) =>
      p.name.toLowerCase().includes(text.toLowerCase()) ||
      p.sector.toLowerCase().includes(text.toLowerCase()) ||
      p.state.toLowerCase().includes(text.toLowerCase())
    );
    useAppStore.setState({ filteredProjects: filtered });
  };

  const handleSectorFilter = (sector: string | null) => {
    setSelectedSector(sector);
    setSelectedState(null);
    const filtered = sector
      ? projects.filter((p) => p.sector === sector)
      : projects;
    useAppStore.setState({ filteredProjects: filtered });
  };

  const handleCompassStateSelect = (state: string, zone: string) => {
    setUserZone(zone);
    setSelectedSector(null);
    setSelectedState(state);
    const filtered = projects.filter((p) => p.state === state);
    useAppStore.setState({ filteredProjects: filtered });
    const parentNavigation = navigation.getParent();
    const targetNavigation = parentNavigation ?? navigation;
    targetNavigation.navigate("Projects", {
      screen: "ProjectsMain",
      params: { state },
    });
  };

  const handleRefresh = async () => {
    setRefreshing(true);
    await new Promise((resolve) => setTimeout(resolve, 1000));
    initializeProjects();
    setRefreshing(false);
  };

  if (isLoading) {
    return (
      <SafeAreaView edges={["top", "left", "right"]} className="flex-1 bg-light justify-center items-center">
        <ActivityIndicator size="large" color="#F97316" />
        <Text className="text-text-primary mt-4 font-semibold">Loading Projects...</Text>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView edges={["top", "left", "right"]} className="flex-1 bg-light">
      <FlatList
        data={filteredProjects}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <ProjectCard project={item} onPress={() => {}} />
        )}
        ListHeaderComponent={
          <ScrollView
            scrollEnabled={false}
            showsVerticalScrollIndicator={false}
            className="px-4 pt-4"
          >
            <SectionHeader
              title="100 New Projects"
              subtitle="Today in India"
            />

            <CompassWidget
              userZone={userZone}
              onZoneSelect={setUserZone}
              onStateSelect={handleCompassStateSelect}
            />

            <SearchBar
              value={searchQuery}
              onChangeText={handleSearch}
              className="mb-4"
            />

            <Text className="text-xs font-bold text-text-secondary mb-3 uppercase">
              Filter by Sector
            </Text>
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              className="mb-4 gap-2"
            >
              <View className="flex-row gap-2">
                <FilterChip
                  label="All"
                  selected={selectedSector === null}
                  onPress={() => handleSectorFilter(null)}
                />
                {SECTORS.map((sector) => (
                  <FilterChip
                    key={sector}
                    label={sector}
                    selected={selectedSector === sector}
                    onPress={() => handleSectorFilter(sector)}
                  />
                ))}
              </View>
            </ScrollView>

            <SectionHeader
              title={`${filteredProjects.length} Projects Found`}
              subtitle="Scroll to view more"
            />
          </ScrollView>
        }
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={handleRefresh} />
        }
        contentContainerStyle={{ paddingHorizontal: 16, paddingBottom: 112 }}
      />
    </SafeAreaView>
  );
};

export default DashboardScreen;
