import React, { useState } from "react";
import { View, Text, ScrollView, ActivityIndicator, Alert } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { SectionHeader } from "@components/common/SectionHeader";
import { Button } from "@components/buttons/Button";
import { SearchBar } from "@components/inputs/SearchBar";
import { PAYMENT_METHODS } from "@constants/config";

export const EnrollmentScreen: React.FC = () => {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    company: "",
    businessType: "",
    selectedPlan: "professional",
    selectedPayment: "",
  });
  const [isLoading, setIsLoading] = useState(false);

  const handleNext = () => {
    if (step < 4) {
      setStep(step + 1);
    }
  };

  const handleBack = () => {
    if (step > 1) {
      setStep(step - 1);
    }
  };

  const handleComplete = async () => {
    setIsLoading(true);
    await new Promise((resolve) => setTimeout(resolve, 2000));
    setIsLoading(false);
    Alert.alert("Success", "Membership activated successfully!");
  };

  const renderStep = () => {
    switch (step) {
      case 1:
        return (
          <View>
            <SectionHeader title="Personal Details" subtitle="Step 1 of 4" />
            <View className="gap-4">
              <View className="border border-border rounded-lg bg-white p-3">
                <Text className="text-xs text-text-secondary mb-1">Full Name</Text>
                <Text className="text-base text-text-primary">Rishabh Golchha</Text>
              </View>
              <View className="border border-border rounded-lg bg-white p-3">
                <Text className="text-xs text-text-secondary mb-1">Email Address</Text>
                <Text className="text-base text-text-primary">rishabh@masterkpglobal.com</Text>
              </View>
              <View className="border border-border rounded-lg bg-white p-3">
                <Text className="text-xs text-text-secondary mb-1">Phone Number</Text>
                <Text className="text-base text-text-primary">+91 98765 43210</Text>
              </View>
            </View>
          </View>
        );

      case 2:
        return (
          <View>
            <SectionHeader title="Business Details" subtitle="Step 2 of 4" />
            <View className="gap-4">
              <View className="border border-border rounded-lg bg-white p-3">
                <Text className="text-xs text-text-secondary mb-1">Company Name</Text>
                <Text className="text-base text-text-primary">Master KP Global</Text>
              </View>
              <View className="border border-border rounded-lg bg-white p-3">
                <Text className="text-xs text-text-secondary mb-1">Business Type</Text>
                <Text className="text-base text-text-primary">B2B Services</Text>
              </View>
              <View className="border border-border rounded-lg bg-white p-3">
                <Text className="text-xs text-text-secondary mb-1">Industry Focus</Text>
                <Text className="text-base text-text-primary">Technology & Manufacturing</Text>
              </View>
            </View>
          </View>
        );

      case 3:
        return (
          <View>
            <SectionHeader title="Choose Plan" subtitle="Step 3 of 4" />
            <View className="gap-3">
              {["Basic", "Professional", "Enterprise"].map((plan) => (
                <TouchableOpacity
                  key={plan}
                  onPress={() =>
                    setFormData({ ...formData, selectedPlan: plan.toLowerCase() })
                  }
                  className={`border rounded-lg p-4 ${
                    formData.selectedPlan === plan.toLowerCase()
                      ? "border-primary bg-primary bg-opacity-10"
                      : "border-border bg-white"
                  }`}
                >
                  <View className="flex-row justify-between items-center">
                    <Text className="text-base font-bold text-text-primary">
                      {plan} Plan
                    </Text>
                    <View
                      className={`w-5 h-5 rounded-full border-2 items-center justify-center ${
                        formData.selectedPlan === plan.toLowerCase()
                          ? "border-primary"
                          : "border-border"
                      }`}
                    >
                      {formData.selectedPlan === plan.toLowerCase() && (
                        <View className="w-3 h-3 bg-primary rounded-full" />
                      )}
                    </View>
                  </View>
                </TouchableOpacity>
              ))}
            </View>
          </View>
        );

      case 4:
        return (
          <View>
            <SectionHeader title="Payment Method" subtitle="Step 4 of 4" />
            <View className="gap-3">
              {PAYMENT_METHODS.map((method) => (
                <TouchableOpacity
                  key={method.id}
                  onPress={() =>
                    setFormData({ ...formData, selectedPayment: method.id })
                  }
                  className={`border rounded-lg p-4 ${
                    formData.selectedPayment === method.id
                      ? "border-primary bg-primary bg-opacity-10"
                      : "border-border bg-white"
                  }`}
                >
                  <View className="flex-row justify-between items-center">
                    <Text className="text-base font-bold text-text-primary">
                      {method.name}
                    </Text>
                    <View
                      className={`w-5 h-5 rounded-full border-2 items-center justify-center ${
                        formData.selectedPayment === method.id
                          ? "border-primary"
                          : "border-border"
                      }`}
                    >
                      {formData.selectedPayment === method.id && (
                        <View className="w-3 h-3 bg-primary rounded-full" />
                      )}
                    </View>
                  </View>
                </TouchableOpacity>
              ))}
            </View>
          </View>
        );

      default:
        return null;
    }
  };

  return (
    <SafeAreaView edges={["top", "left", "right"]} className="flex-1 bg-light">
      <ScrollView showsVerticalScrollIndicator={false} className="flex-1 px-4 py-6">
        <View className="mb-6">
          <View className="flex-row gap-2">
            {[1, 2, 3, 4].map((s) => (
              <View
                key={s}
                className={`flex-1 h-2 rounded-full ${
                  s <= step ? "bg-primary" : "bg-border"
                }`}
              />
            ))}
          </View>
        </View>

        {renderStep()}

        <View className="gap-3 mt-8 mb-6">
          {step > 1 && (
            <Button
              title="Back"
              onPress={handleBack}
              variant="outline"
              size="md"
            />
          )}
          {step < 4 ? (
            <Button
              title="Next"
              onPress={handleNext}
              variant="primary"
              size="md"
            />
          ) : (
            <Button
              title={isLoading ? "Processing..." : "Complete Enrollment"}
              onPress={handleComplete}
              loading={isLoading}
              variant="primary"
              size="md"
            />
          )}
        </View>

        <View className="pb-20" />
      </ScrollView>
    </SafeAreaView>
  );
};

import { TouchableOpacity } from "react-native";

export default EnrollmentScreen;
