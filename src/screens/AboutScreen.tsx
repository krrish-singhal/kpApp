import React from "react";
import { Alert, TouchableOpacity, View, Text, ScrollView } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { SectionHeader } from "@components/common/SectionHeader";
import {
  Award,
  ChevronRight,
  Edit3,
  LockKeyhole,
  Target,
  UserCircle,
} from "lucide-react-native";
import { COLORS } from "@constants/config";

export const AboutScreen: React.FC = () => {
  const accountActions = [
    {
      label: "View your account",
      description: "Membership status, saved projects, and contact details",
      icon: UserCircle,
      onPress: () => Alert.alert("Account", "Your account profile will open here."),
    },
    {
      label: "Edit account",
      description: "Update name, phone, company, and preferences",
      icon: Edit3,
      onPress: () => Alert.alert("Edit account", "Account editing will open here."),
    },
    {
      label: "Login",
      description: "Sign in to sync your KP Global profile",
      icon: LockKeyhole,
      onPress: () => Alert.alert("Login", "Member login will open here."),
    },
  ];

  return (
    <SafeAreaView edges={["top", "left", "right"]} className="flex-1 bg-light">
      <ScrollView showsVerticalScrollIndicator={false} className="flex-1 px-4 py-6">
        <View className="items-center mb-6">
          <View className="w-24 h-24 bg-primary rounded-full items-center justify-center mb-4">
            <UserCircle size={48} color={COLORS.dark} />
          </View>
          <Text className="text-2xl font-bold text-text-primary">
            Rishabh Sunil Golchha
          </Text>
          <Text className="text-sm text-text-secondary mt-1">
            Founder & CEO
          </Text>
        </View>

        <View className="bg-white border border-border rounded-xl p-4 mb-6">
          <Text className="text-sm font-bold text-text-primary mb-2">
            Message from the CEO & Your Account
          </Text>
          <Text className="text-xs text-text-secondary leading-6">
            With over 15 years of experience in the technology and business
            sectors, I created Master KP Global to bridge the gap between
            quality business opportunities and entrepreneurs seeking growth.
            Our mission is to empower businesses through transparent, verified,
            and actionable market intelligence.
          </Text>

          <View className="mt-5 rounded-xl border border-border bg-light p-4">
            <View className="mb-4 flex-row items-center gap-3">
              <View className="h-12 w-12 items-center justify-center rounded-full bg-primary">
                <UserCircle size={26} color={COLORS.dark} />
              </View>
              <View className="flex-1">
                <Text className="text-base font-extrabold text-text-primary">
                  Your KP Global Profile
                </Text>
                <Text className="mt-1 text-xs text-text-secondary">
                  Login to view and manage your account details.
                </Text>
              </View>
            </View>

            <View className="gap-2">
              {accountActions.map((action) => {
                const Icon = action.icon;

                return (
                  <TouchableOpacity
                    key={action.label}
                    onPress={action.onPress}
                    className="min-h-14 flex-row items-center rounded-lg border border-border bg-white p-3"
                  >
                    <View className="mr-3">
                      <Icon size={18} color={COLORS.primary} />
                    </View>
                    <View className="flex-1">
                      <Text className="text-sm font-bold text-text-primary">
                        {action.label}
                      </Text>
                      <Text className="mt-1 text-xs text-text-secondary">
                        {action.description}
                      </Text>
                    </View>
                    <ChevronRight size={18} color={COLORS.text.secondary} />
                  </TouchableOpacity>
                );
              })}
            </View>
          </View>
        </View>

        <SectionHeader title="Our Vision" className="mb-4" />

        <View className="gap-3 mb-6">
          <View className="flex-row gap-3">
            <View className="w-10 h-10 bg-primary rounded-lg items-center justify-center">
              <Target size={18} color={COLORS.dark} />
            </View>
            <View className="flex-1">
              <Text className="text-sm font-bold text-text-primary">
                Transparency
              </Text>
              <Text className="text-xs text-text-secondary mt-1">
                Every opportunity is verified and vetted by our expert team
              </Text>
            </View>
          </View>

          <View className="flex-row gap-3">
            <View className="w-10 h-10 bg-primary rounded-lg items-center justify-center">
              <Award size={18} color={COLORS.dark} />
            </View>
            <View className="flex-1">
              <Text className="text-sm font-bold text-text-primary">
                Excellence
              </Text>
              <Text className="text-xs text-text-secondary mt-1">
                Premium quality opportunities across all sectors and regions
              </Text>
            </View>
          </View>

          <View className="flex-row gap-3">
            <View className="w-10 h-10 bg-primary rounded-lg items-center justify-center">
              <Target size={18} color={COLORS.dark} />
            </View>
            <View className="flex-1">
              <Text className="text-sm font-bold text-text-primary">
                Growth
              </Text>
              <Text className="text-xs text-text-secondary mt-1">
                Helping businesses scale through strategic partnerships
              </Text>
            </View>
          </View>
        </View>

        <SectionHeader title="Journey" className="mb-4" />

        <View className="gap-4 mb-6">
          {[
            { year: "2009", title: "Foundation", desc: "Started with vision to connect businesses" },
            { year: "2015", title: "Expansion", desc: "Reached 450+ verified projects" },
            { year: "2020", title: "Innovation", desc: "Launched advanced analytics platform" },
            { year: "2024", title: "Leadership", desc: "Industry leader with 1500+ projects" },
          ].map((milestone) => (
            <View
              key={milestone.year}
              className="flex-row gap-3 pb-4 border-b border-border"
            >
              <View className="w-12 h-12 bg-primary rounded-lg items-center justify-center">
                <Text className="text-sm font-bold text-dark">
                  {milestone.year.slice(-2)}
                </Text>
              </View>
              <View className="flex-1 justify-center">
                <Text className="text-sm font-bold text-text-primary">
                  {milestone.title}
                </Text>
                <Text className="text-xs text-text-secondary mt-1">
                  {milestone.desc}
                </Text>
              </View>
            </View>
          ))}
        </View>

        <View className="bg-primary bg-opacity-10 border border-primary rounded-xl p-4 mb-6">
          <Text className="text-sm font-bold text-dark mb-2">
            Our Impact
          </Text>
          <Text className="text-xs text-dark mb-4">
            Since 2009, we've successfully connected thousands of businesses
            with growth opportunities, generating millions in deals and
            creating thousands of jobs across India.
          </Text>
          <View className="grid gap-3">
            <View className="flex-row justify-between">
              <Text className="text-xs text-dark">
                Projects Connected
              </Text>
              <Text className="text-sm font-bold text-text-primary">1500+</Text>
            </View>
            <View className="flex-row justify-between">
              <Text className="text-xs text-dark">
                Active Members
              </Text>
              <Text className="text-sm font-bold text-text-primary">5000+</Text>
            </View>
            <View className="flex-row justify-between">
              <Text className="text-xs text-dark">
                Deals Facilitated
              </Text>
              <Text className="text-sm font-bold text-text-primary">₹500Cr+</Text>
            </View>
          </View>
        </View>

        <View className="pb-20" />
      </ScrollView>
    </SafeAreaView>
  );
};

export default AboutScreen;
