import React from "react";
import { View, Text } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Button } from "@components/buttons/Button";

interface SplashScreenProps {
  onContinue: () => void;
}

export const SplashScreen: React.FC<SplashScreenProps> = ({ onContinue }) => {
  return (
    <SafeAreaView edges={["top", "left", "right"]} className="flex-1 bg-light justify-center px-4">
      <View className="items-center">
        <View className="mb-6">
          <View className="w-20 h-20 bg-primary rounded-2xl items-center justify-center">
            <Text className="text-4xl font-bold text-dark">KP</Text>
          </View>
        </View>

        <View className="mb-2">
          <Text className="text-4xl font-bold text-text-primary text-center">
            Master KP Global
          </Text>
        </View>

        <View className="mb-8">
          <View className="items-center">
            <Text className="text-lg font-semibold text-text-primary text-center mb-2">
              Unlock Your Business Opportunities
            </Text>
            <Text className="text-xs text-text-secondary text-center">
              In e-commerce since 2009 • Catering technology sector since 2009
            </Text>
          </View>
        </View>

        <View className="w-full">
          <Button
            title="Continue"
            onPress={onContinue}
            variant="primary"
            size="lg"
          />
        </View>
      </View>
    </SafeAreaView>
  );
};

export default SplashScreen;
