import React, { useState } from "react";
import { View, Text, ScrollView } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { SectionHeader } from "@components/common/SectionHeader";
import { Button } from "@components/buttons/Button";
import { MEMBERSHIP_PLANS } from "@constants/config";
import { useMembershipStore } from "@store/index";

export const MembershipScreen: React.FC = () => {
  const { isMember, membershipPlan } = useMembershipStore();
  const [selectedPlan, setSelectedPlan] = useState<string | null>(membershipPlan);

  const handleSelectPlan = (planId: string) => {
    setSelectedPlan(planId);
  };

  return (
    <SafeAreaView edges={["top", "left", "right"]} className="flex-1 bg-light">
      <ScrollView showsVerticalScrollIndicator={false} className="flex-1 px-4 py-6">
        <SectionHeader
          title="Membership Plans"
          subtitle="Choose the perfect plan for your business"
        />

        <View className="gap-4 mb-6">
          {MEMBERSHIP_PLANS.map((plan) => {
            const isSelected = selectedPlan === plan.id;

            return (
              <View
                key={plan.id}
                className={`border rounded-xl p-5 ${
                  isSelected
                    ? "border-primary bg-primary bg-opacity-10"
                    : "border-border bg-white"
                }`}
              >
              <View className="flex-row justify-between items-start mb-3">
                <View>
                  <Text className="text-xl font-bold text-text-primary">
                    {plan.name}
                  </Text>
                  <Text className={`text-sm mt-1 ${isSelected ? "text-dark" : "text-text-secondary"}`}>
                    {plan.duration}
                  </Text>
                </View>
                <View className="bg-primary px-3 py-1 rounded-lg">
                  <Text className="text-lg font-bold text-dark">
                    ₹{plan.price.toLocaleString()}
                  </Text>
                </View>
              </View>

              <View className="gap-2 mb-4">
                {plan.features.map((feature, idx) => (
                  <View key={idx} className="flex-row items-start gap-2">
                    <View className="w-1.5 h-1.5 bg-primary rounded-full mt-2" />
                    <Text className={`text-xs flex-1 ${isSelected ? "text-dark" : "text-text-secondary"}`}>
                      {feature}
                    </Text>
                  </View>
                ))}
              </View>

              <Button
                title={isSelected ? "Selected" : "Choose Plan"}
                onPress={() => handleSelectPlan(plan.id)}
                variant={isSelected ? "primary" : "outline"}
                size="sm"
              />
              </View>
            );
          })}
        </View>

        {selectedPlan && (
          <>
            <View className="bg-primary bg-opacity-10 border border-primary rounded-xl p-4 mb-6">
              <Text className="text-sm font-bold text-dark mb-2">
                Ready to get started?
              </Text>
              <Text className="text-xs text-dark mb-4">
                Complete your membership registration and start accessing 100+ new projects
                daily.
              </Text>
              <Button
                title="Proceed to Enrollment"
                onPress={() => {}}
                variant="primary"
                size="md"
              />
            </View>
          </>
        )}

        <View className="bg-white border border-border rounded-xl p-4">
          <Text className="text-sm font-bold text-text-primary mb-3">
            Why Master KP Global?
          </Text>
          <View className="gap-2">
            <Text className="text-xs text-text-secondary">
              • Access to 1500+ verified business opportunities
            </Text>
            <Text className="text-xs text-text-secondary">
              • Real-time project updates and notifications
            </Text>
            <Text className="text-xs text-text-secondary">
              • Advanced filtering and search capabilities
            </Text>
            <Text className="text-xs text-text-secondary">
              • Expert support and consultation
            </Text>
          </View>
        </View>

        <View className="pb-20" />
      </ScrollView>
    </SafeAreaView>
  );
};

export default MembershipScreen;
