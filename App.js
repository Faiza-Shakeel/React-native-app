import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { Ionicons } from "@expo/vector-icons";
import { StatusBar } from 'expo-status-bar';
/* ---------- SCREENS ---------- */
import LoginScreen from "./LoginScreen";
import HomeScreen from "./screens/HomeScreen";
import EntriesScreen from "./screens/EntriesScreen";
import AddEntryScreen from "./screens/AddEntryScreen";
import EntryDetailScreen from "./screens/EntryDetailScreen";
import ArchiveEntriesScreen from "./screens/ArchiveEntriesScreen";
import SettingsScreen from "./screens/SettingsScreen";
import PrivacyPolicyScreen from "./screens/PrivacyPolicyScreen";
import SearchScreen from "./screens/SearchScreen";
import PremiumScreen from "./screens/PremiumScreen";
/* ---------- NAVIGATORS ---------- */
const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

/* ---------- BOTTOM TABS ---------- */
function MainTabs() {
  return (
     <Tab.Navigator
      screenOptions={({ route }) => (
        {
        headerShown: false,
        tabBarActiveTintColor: '#118e2e',
        tabBarInactiveTintColor: 'black',
      
        tabBarIcon: ({ color, size }) => {
          let icon;

          if (route.name === "Home") icon = "home-outline";
          if (route.name === "Entries") icon = "document-text-outline";
          if (route.name === "Archive") icon = "archive-outline";
         

          return <Ionicons name={icon} size={size} color={color} />;
        },
      })}
    >
      <Tab.Screen name="Home" component={HomeScreen} />
      <Tab.Screen name="Entries" component={EntriesScreen} />
      

    </Tab.Navigator>
  );
}

/* ---------- ROOT STACK ---------- */
export default function App() {
  return (
    <NavigationContainer  >
      <StatusBar style="dark" backgroundColor="#118e2e" translucent={false} />
      <Stack.Navigator>

        {/* Login */}
        <Stack.Screen
          name="Login"
          component={LoginScreen}
          options={{ headerShown: false }}
        />

        {/* Tabs */}
        <Stack.Screen
          name="MainTabs"
          component={MainTabs}
          options={{ headerShown: false }}
        />

        {/* Stack Screens (NOT tabs) */}
        <Stack.Screen
          name="AddEntry"
          component={AddEntryScreen}
          options={{ title: "Add / Edit Entry" }}
        />

        <Stack.Screen
          name="EntryDetail"
          component={EntryDetailScreen}
          options={{ title: "Entry Details" }}
        />
        <Stack.Screen
          name="Search"
          component={SearchScreen}
          options={{ title: "Search Entries" }}
        />
        <Stack.Screen
          name="Settings"
          component={SettingsScreen}
          options={{ title: "Settings" }}
        />
        <Stack.Screen name="Premium" component={PremiumScreen} />
      <Stack.Screen
          name="Archive"
          component={ArchiveEntriesScreen}
          options={{ title: "Archived Entries" }}
        />
        <Stack.Screen
          name="PrivacyPolicy"
          component={PrivacyPolicyScreen}
          options={{ title: "Privacy Policy" }}
        />

      </Stack.Navigator>
      
    </NavigationContainer>

  );
}

      