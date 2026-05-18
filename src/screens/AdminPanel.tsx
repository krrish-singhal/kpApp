import React, { useState } from "react";
import { View, Text, ScrollView, TouchableOpacity, Alert, TextInput } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { SectionHeader } from "@components/common/SectionHeader";
import { Button } from "@components/buttons/Button";
import { FilterChip } from "@components/buttons/FilterChip";
import { Plus, Trash2, Edit3 } from "lucide-react-native";
import { useAppStore } from "@store/index";
import { COLORS, SECTORS, ZONES } from "@constants/config";

export const AdminPanel: React.FC = () => {
  const { projects } = useAppStore();
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [adminPassword, setAdminPassword] = useState("");
  const [selectedFilter, setSelectedFilter] = useState<"all" | "sector" | "zone">("all");

  const handleAdminLogin = () => {
    if (adminPassword === "admin123") {
      setIsAuthenticated(true);
      Alert.alert("Success", "Admin access granted");
    } else {
      Alert.alert("Error", "Invalid password");
    }
  };

  if (!isAuthenticated) {
    return (
      <SafeAreaView edges={["top", "left", "right"]} className="flex-1 bg-light">
        <View className="flex-1 justify-center px-4">
          <View className="bg-white border border-border rounded-xl p-6">
            <Text className="text-2xl font-bold text-text-primary mb-2 text-center">
              Admin Panel
            </Text>
            <Text className="text-sm text-text-secondary text-center mb-6">
              Enter password to access admin panel
            </Text>

            <View className="border border-border rounded-lg p-4 mb-4">
              <Text className="text-xs text-text-secondary mb-2">Password</Text>
              <TextInput
                value={adminPassword}
                onChangeText={setAdminPassword}
                secureTextEntry
                autoCapitalize="none"
                autoCorrect={false}
                placeholder="Enter admin password"
                placeholderTextColor={COLORS.text.secondary}
                className="text-base font-semibold text-text-primary"
                onSubmitEditing={handleAdminLogin}
                returnKeyType="go"
              />
            </View>

            <Button
              title="Login as Admin"
              onPress={handleAdminLogin}
              variant="primary"
              size="md"
            />

            <Text className="text-xs text-text-secondary text-center mt-4">
              Hint: admin123
            </Text>
          </View>
        </View>
      </SafeAreaView>
    );
  }

  const stats = {
    totalProjects: projects.length,
    activeSectors: new Set(projects.map((p) => p.sector)).size,
    activeZones: new Set(projects.map((p) => p.zone)).size,
  };

  return (
    <SafeAreaView edges={["top", "left", "right"]} className="flex-1 bg-light">
      <ScrollView showsVerticalScrollIndicator={false} className="flex-1 px-4 py-6">
        <SectionHeader
          title="Admin Dashboard"
          subtitle="Manage projects and system"
        />

        {/* Statistics */}
        <View className="flex-row gap-3 mb-6">
          <View className="flex-1 bg-white border border-border rounded-xl p-4">
            <Text className="text-xs text-text-secondary mb-1">
              Total Projects
            </Text>
            <Text className="text-2xl font-bold text-primary">
              {stats.totalProjects}
            </Text>
          </View>
          <View className="flex-1 bg-white border border-border rounded-xl p-4">
            <Text className="text-xs text-text-secondary mb-1">
              Active Sectors
            </Text>
            <Text className="text-2xl font-bold text-primary">
              {stats.activeSectors}
            </Text>
          </View>
          <View className="flex-1 bg-white border border-border rounded-xl p-4">
            <Text className="text-xs text-text-secondary mb-1">
              Active Zones
            </Text>
            <Text className="text-2xl font-bold text-primary">
              {stats.activeZones}
            </Text>
          </View>
        </View>

        {/* Action Buttons */}
        <View className="gap-3 mb-6">
          <Button
            title="Add New Project"
            onPress={() => Alert.alert("Feature", "Add project modal will open")}
            icon={<Plus size={18} color="#111827" />}
            variant="primary"
            size="md"
          />
          <Button
            title="Upload Bulk Projects"
            onPress={() => Alert.alert("Feature", "Bulk upload dialog will open")}
            variant="secondary"
            size="md"
          />
        </View>

        {/* Filters */}
        <Text className="text-xs font-bold text-text-secondary mb-3 uppercase">
          Filter View
        </Text>
        <View className="flex-row gap-2 mb-6">
          <FilterChip
            label="All Projects"
            selected={selectedFilter === "all"}
            onPress={() => setSelectedFilter("all")}
          />
          <FilterChip
            label="By Sector"
            selected={selectedFilter === "sector"}
            onPress={() => setSelectedFilter("sector")}
          />
          <FilterChip
            label="By Zone"
            selected={selectedFilter === "zone"}
            onPress={() => setSelectedFilter("zone")}
          />
        </View>

        {/* Projects List */}
        <SectionHeader
          title="Recent Projects"
          subtitle={`${projects.length} total`}
        />

        <View className="gap-2 mb-6">
          {projects.slice(0, 5).map((project) => (
            <View
              key={project.id}
              className="flex-row justify-between items-center bg-white border border-border rounded-lg p-3"
            >
              <View className="flex-1">
                <Text
                  className="text-sm font-bold text-text-primary"
                  numberOfLines={1}
                >
                  {project.name}
                </Text>
                <Text className="text-xs text-text-secondary mt-1">
                  {project.sector} • {project.state}
                </Text>
              </View>
              <View className="flex-row gap-2">
                <TouchableOpacity className="p-2 bg-primary bg-opacity-10 rounded-lg">
                  <Edit3 size={14} color={COLORS.primary} />
                </TouchableOpacity>
                <TouchableOpacity className="p-2 bg-red-100 rounded-lg">
                  <Trash2 size={14} color="#EF4444" />
                </TouchableOpacity>
              </View>
            </View>
          ))}
        </View>

        {/* Activity Log */}
        <SectionHeader title="Recent Activity" />

        <View className="gap-2 mb-6">
          {[
            { action: "Project Added", time: "2 min ago", user: "Admin" },
            { action: "Project Updated", time: "15 min ago", user: "Admin" },
            { action: "Bulk Upload", time: "1 hour ago", user: "System" },
            { action: "Project Deleted", time: "3 hours ago", user: "Admin" },
          ].map((log, idx) => (
            <View
              key={idx}
              className="flex-row justify-between items-center bg-white border border-border rounded-lg p-3"
            >
              <View className="flex-1">
                <Text className="text-sm font-semibold text-text-primary">
                  {log.action}
                </Text>
                <Text className="text-xs text-text-secondary">
                  by {log.user}
                </Text>
              </View>
              <Text className="text-xs text-text-secondary">{log.time}</Text>
            </View>
          ))}
        </View>

        <View className="pb-20" />
      </ScrollView>
    </SafeAreaView>
  );
};

export default AdminPanel;
