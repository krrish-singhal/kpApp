import React, { useState, useEffect } from "react";
import { Platform, View } from "react-native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Home, Layers, Image, Users, UserCircle } from "lucide-react-native";
import { COLORS } from "@constants/config";

import SplashScreen from "@screens/SplashScreen";
import { LoginScreen } from "@screens/LoginScreen";
import DashboardScreen from "@screens/DashboardScreen";
import ProjectsViewScreen from "@screens/ProjectsViewScreen";
import GalleryScreen from "@screens/GalleryScreen";
import MembershipScreen from "@screens/MembershipScreen";
import AboutScreen from "@screens/AboutScreen";
import AdminPanel from "@screens/AdminPanel";
import EnrollmentScreen from "@screens/EnrollmentScreen";
import { ClockTicker } from "@components/common/ClockTicker";
import { useAppStore } from "@store/index";

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

const DashboardStack = () => (
  <Stack.Navigator
    screenOptions={{
      headerShown: false,
    }}
  >
    <Stack.Screen name="DashboardMain" component={DashboardScreen} />
  </Stack.Navigator>
);

const ProjectsStack = () => (
  <Stack.Navigator
    screenOptions={{
      headerShown: false,
    }}
  >
    <Stack.Screen name="ProjectsMain" component={ProjectsViewScreen} />
  </Stack.Navigator>
);

const GalleryStack = () => (
  <Stack.Navigator
    screenOptions={{
      headerShown: false,
    }}
  >
    <Stack.Screen name="GalleryMain" component={GalleryScreen} />
  </Stack.Navigator>
);

const MembershipStack = () => (
  <Stack.Navigator
    screenOptions={{
      headerShown: false,
    }}
  >
    <Stack.Screen name="MembershipMain" component={MembershipScreen} />
    <Stack.Screen name="Enrollment" component={EnrollmentScreen} />
  </Stack.Navigator>
);

const AccountStack = () => (
  <Stack.Navigator
    screenOptions={{
      headerShown: false,
    }}
  >
    <Stack.Screen name="AboutMain" component={AboutScreen} />
    <Stack.Screen name="AdminMain" component={AdminPanel} />
  </Stack.Navigator>
);

const MainTabs = () => {
  const insets = useSafeAreaInsets();
  const bottomInset = Platform.OS === "ios" ? insets.bottom : 0;
  const tabBarHeight = 66 + bottomInset;

  return (
    <View className="flex-1 bg-light">
      <Tab.Navigator
        screenOptions={{
          headerShown: false,
          tabBarActiveTintColor: COLORS.primary,
          tabBarInactiveTintColor: COLORS.text.secondary,
          tabBarStyle: {
            backgroundColor: COLORS.light,
            borderTopColor: COLORS.border,
            borderTopWidth: 1,
            height: tabBarHeight,
            paddingBottom: Math.max(bottomInset, 8),
            paddingTop: 8,
          },
          tabBarLabelStyle: {
            fontSize: 11,
            fontWeight: "700",
            marginTop: -2,
          },
        }}
      >
        <Tab.Screen
          name="Home"
          component={DashboardStack}
          options={{
            tabBarLabel: "Home",
            tabBarIcon: ({ color }) => <Home size={24} color={color} />,
          }}
        />
        <Tab.Screen
          name="Projects"
          component={ProjectsStack}
          options={{
            tabBarLabel: "Projects",
            tabBarIcon: ({ color }) => <Layers size={24} color={color} />,
          }}
        />
        <Tab.Screen
          name="Gallery"
          component={GalleryStack}
          options={{
            tabBarLabel: "Gallery",
            tabBarIcon: ({ color }) => <Image size={24} color={color} />,
          }}
        />
        <Tab.Screen
          name="Membership"
          component={MembershipStack}
          options={{
            tabBarLabel: "Membership",
            tabBarIcon: ({ color }) => <Users size={24} color={color} />,
          }}
        />
        <Tab.Screen
          name="Account"
          component={AccountStack}
          options={{
            tabBarLabel: "Account",
            tabBarIcon: ({ color }) => <UserCircle size={24} color={color} />,
          }}
        />
      </Tab.Navigator>

      <ClockTicker />
    </View>
  );
};

export const RootNavigator = () => {
  const [showSplash, setShowSplash] = useState(true);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const { initializeProjects } = useAppStore();

  useEffect(() => {
    initializeProjects();
  }, []);

  if (showSplash) {
    return (
      <SplashScreen onContinue={() => setShowSplash(false)} />
    );
  }

  if (!isLoggedIn) {
    return (
      <LoginScreen onLoginSuccess={() => setIsLoggedIn(true)} />
    );
  }

  return <MainTabs />;
};

export default RootNavigator;
