import React, { useState } from "react";
import { View, Text, ScrollView, TouchableOpacity, Alert, TextInput } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Button } from "@components/buttons/Button";
import { COLORS } from "@constants/config";
import { validatePhone } from "@utils/helpers";
import { Building2 } from "lucide-react-native";

interface LoginScreenProps {
  onLoginSuccess: () => void;
}

export const LoginScreen: React.FC<LoginScreenProps> = ({ onLoginSuccess }) => {
  const [phoneNumber, setPhoneNumber] = useState("");
  const [isValidating, setIsValidating] = useState(false);

  const handlePhoneChange = (text: string) => {
    const cleaned = text.replace(/[^\d]/g, "");
    setPhoneNumber(cleaned);
  };

  const handleContinue = () => {
    if (!phoneNumber.trim()) {
      Alert.alert("Error", "Please enter your mobile number");
      return;
    }

    const isValid = validatePhone(phoneNumber);
    
    if (!isValid) {
      Alert.alert("Invalid Number", "Please enter a valid 10-digit mobile number");
      return;
    }

    setIsValidating(true);
    
    setTimeout(() => {
      setIsValidating(false);
      Alert.alert("Success", `Login initiated for ${phoneNumber}`, [
        {
          text: "Continue",
          onPress: onLoginSuccess,
        },
      ]);
    }, 1000);
  };

  return (
    <SafeAreaView edges={["top", "left", "right"]} className="flex-1 bg-light">
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ flexGrow: 1, justifyContent: "center" }}
        className="flex-1"
      >
        <View className="px-6 py-8">
          {/* Logo Section */}
          <View className="items-center mb-6">
            <View
              className="w-16 h-16 rounded-2xl items-center justify-center mb-3"
              style={{ backgroundColor: COLORS.primary }}
            >
              <Building2 size={32} color="white" />
            </View>
            <Text
              className="text-2xl font-bold"
              style={{ color: COLORS.text.primary }}
            >
              KP Global
            </Text>
            <Text
              className="text-xs mt-1"
              style={{ color: COLORS.text.secondary }}
            >
              B2B Supplier Discovery Platform
            </Text>
          </View>

          {/* Welcome Section */}
          <View className="mb-6">
            <Text
              className="text-2xl font-bold mb-1"
              style={{ color: COLORS.text.primary }}
            >
              Welcome Back
            </Text>
            <Text
              className="text-sm"
              style={{ color: COLORS.text.secondary }}
            >
              Enter your mobile number to continue
            </Text>
          </View>

          {/* Phone Input */}
          <View className="mb-5">
            <Text
              className="text-xs font-semibold mb-2"
              style={{ color: COLORS.text.primary }}
            >
              Mobile Number
            </Text>

            <View 
              className="flex-row border rounded-lg overflow-hidden" 
              style={{ borderColor: COLORS.border, height: 48 }}
            >
              <View
                className="px-3 items-center justify-center"
                style={{ backgroundColor: COLORS.light }}
              >
                <Text
                  className="text-sm font-semibold"
                  style={{ color: COLORS.text.secondary }}
                >
                  +91
                </Text>
              </View>
              <View className="flex-1 border-l px-3 items-center justify-center" style={{ borderColor: COLORS.border }}>
                <TextInput
                  placeholder="Enter 10-digit number"
                  placeholderTextColor={COLORS.text.secondary}
                  value={phoneNumber}
                  onChangeText={handlePhoneChange}
                  keyboardType="phone-pad"
                  maxLength={10}
                  style={{
                    fontSize: 14,
                    color: COLORS.text.primary,
                    flex: 1,
                    width: "100%",
                  }}
                />
              </View>
            </View>
          </View>

          {/* Terms & Privacy */}
          <View className="mb-6">
            <Text
              className="text-xs text-center leading-4"
              style={{ color: COLORS.text.secondary }}
            >
              By continuing, you agree to our{" "}
              <Text
                style={{ color: COLORS.primary, fontWeight: "600" }}
                onPress={() => Alert.alert("Terms of Service", "Terms of Service content")}
              >
                Terms of Service
              </Text>
              {" "}and{" "}
              <Text
                style={{ color: COLORS.primary, fontWeight: "600" }}
                onPress={() => Alert.alert("Privacy Policy", "Privacy Policy content")}
              >
                Privacy Policy
              </Text>
            </Text>
          </View>

          {/* Continue Button */}
          <View className="mb-4">
            <Button
              title={isValidating ? "Validating..." : "Continue"}
              onPress={handleContinue}
              disabled={isValidating}
              variant="primary"
              size="lg"
            />
          </View>

          {/* Demo Helper */}
          <View className="items-center">
            <TouchableOpacity
              className="px-3 py-2 rounded-lg"
              style={{ backgroundColor: COLORS.primary + "15" }}
              onPress={() => setPhoneNumber("9876543210")}
            >
              <Text
                className="text-xs font-semibold"
                style={{ color: COLORS.primary }}
              >
                Use Test Number: 9876543210
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default LoginScreen;
