import React, { useState } from "react";
import { View, Text, ScrollView, TouchableOpacity } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { SectionHeader } from "@components/common/SectionHeader";
import { COLORS } from "@constants/config";

export const GalleryScreen: React.FC = () => {
  const [selectedYear, setSelectedYear] = useState(2024);
  const years = Array.from({ length: 17 }, (_, i) => 2009 + i);

  const yearStats = {
    2009: { projects: 45, sectors: 5, growth: 100 },
    2010: { projects: 120, sectors: 8, growth: 167 },
    2015: { projects: 450, sectors: 15, growth: 280 },
    2020: { projects: 850, sectors: 20, growth: 350 },
    2024: { projects: 1500, sectors: 28, growth: 450 },
  };

  const getStatsForYear = (year: number) => {
    const interpolate = (start: number, end: number, yearVal: number, startYear: number, endYear: number) => {
      return Math.round(start + ((end - start) * (yearVal - startYear)) / (endYear - startYear));
    };

    if (yearStats[year as keyof typeof yearStats]) {
      return yearStats[year as keyof typeof yearStats];
    }
    return { projects: 1000, sectors: 20, growth: 350 };
  };

  const currentStats = getStatsForYear(selectedYear);

  return (
    <SafeAreaView edges={["top", "left", "right"]} className="flex-1 bg-light">
      <ScrollView showsVerticalScrollIndicator={false} className="flex-1 px-4 py-6">
        <SectionHeader
          title="Since 2009"
          subtitle="We cater to all sectors providing business opportunities"
        />

        <View className="bg-white border border-border rounded-xl p-4 mb-6">
          <Text className="text-sm font-bold text-text-primary mb-3">
            Select Year
          </Text>
          <View className="flex-row flex-wrap gap-2">
            {years.map((year) => (
              <TouchableOpacity
                key={year}
                onPress={() => setSelectedYear(year)}
                className={`px-4 py-2 rounded-lg border ${
                  selectedYear === year
                    ? "bg-primary border-primary"
                    : "border-border bg-white"
                }`}
              >
                <Text
                  className={`text-xs font-bold ${
                    selectedYear === year
                      ? "text-dark"
                      : "text-text-secondary"
                  }`}
                >
                  {year}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        <View className="bg-primary bg-opacity-10 border border-primary rounded-xl p-5 mb-6">
          <View className="mb-4">
            <Text className="text-sm text-dark mb-1">
              Access Free Data of
            </Text>
            <Text className="text-3xl font-bold text-dark">
              {currentStats.projects}+
            </Text>
            <Text className="text-xs text-dark">
              Projects in {currentStats.sectors} Sectors
            </Text>
          </View>

          <View className="h-1 bg-border rounded-full overflow-hidden">
            <View
              className="h-full bg-primary"
              style={{
                width: `${(currentStats.projects / 1500) * 100}%`,
              }}
            />
          </View>
        </View>

        <SectionHeader title="Timeline Highlights" className="mb-4" />

        <View className="gap-4 mb-6">
          {[
            { year: 2009, title: "Foundation", desc: "Started operations in e-commerce and tech sectors" },
            { year: 2012, title: "Expansion", desc: "Extended to 15+ sectors across India" },
            { year: 2015, title: "Growth", desc: "Reached 450+ verified projects" },
            { year: 2020, title: "Evolution", desc: "Launched advanced platform with analytics" },
            { year: 2024, title: "Leadership", desc: "Catering 1500+ projects across all sectors" },
          ].map((event) => (
            <View
              key={event.year}
              className="flex-row gap-4 pb-4 border-b border-border"
            >
              <View className="w-16 items-center">
                <View className="w-3 h-3 bg-primary rounded-full mt-1" />
                <View className="w-1 h-12 bg-border" />
              </View>
              <View className="flex-1">
                <Text className="text-sm font-bold text-text-primary">
                  {event.year} - {event.title}
                </Text>
                <Text className="text-xs text-text-secondary mt-1">
                  {event.desc}
                </Text>
              </View>
            </View>
          ))}
        </View>

        <View className="bg-white border border-border rounded-xl p-4 mb-6">
          <Text className="text-sm font-bold text-text-primary mb-3">
            Sector Coverage
          </Text>
          <View className="gap-2">
            {["IT", "Manufacturing", "Infrastructure", "Healthcare", "Renewable Energy"].map(
              (sector) => (
                <View key={sector} className="flex-row justify-between items-center">
                  <Text className="text-xs text-text-secondary">{sector}</Text>
                  <View className="flex-1 mx-3 h-1 bg-border rounded-full overflow-hidden">
                    <View
                      className="h-full bg-primary"
                      style={{ width: `${Math.random() * 80 + 20}%` }}
                    />
                  </View>
                </View>
              )
            )}
          </View>
        </View>

        <View className="pb-20" />
      </ScrollView>
    </SafeAreaView>
  );
};

export default GalleryScreen;
