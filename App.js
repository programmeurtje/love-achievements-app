import { Text } from "react-native";
import { NavigationContainer } from "@react-navigation/native";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { createStackNavigator } from "@react-navigation/stack";
import { AchievementProvider } from "./src/context/AchievementContext";

import HomeScreen from "./src/screens/HomeScreen";
import AddAchievementScreen from "./src/screens/AddAchievementScreen";
import CompleteAchievementScreen from "./src/screens/CompleteAchievementScreen";
import HistoryScreen from "./src/screens/HistoryScreen";
import ProfileScreen from "./src/screens/ProfileScreen";

const Tab = createBottomTabNavigator();
const Stack = createStackNavigator();

const HomeStack = () => (
  <Stack.Navigator>
    <Stack.Screen
      name="Home"
      component={HomeScreen}
      options={{ headerShown: false }}
    />
    <Stack.Screen
      name="AddAchievement"
      component={AddAchievementScreen}
      options={{ headerShown: false }}
    />
    <Stack.Screen
      name="CompleteAchievement"
      component={CompleteAchievementScreen}
      options={{ headerShown: false }}
    />
  </Stack.Navigator>
);

const MainTabs = () => (
  <Tab.Navigator
    screenOptions={{
      headerShown: false,
      tabBarActiveTintColor: "#667eea",
      tabBarInactiveTintColor: "#999",
      tabBarStyle: {
        paddingBottom: 5,
        paddingTop: 5,
        height: 60,
      },
    }}
  >
    <Tab.Screen
      name="HomeTab"
      component={HomeStack}
      options={{
        tabBarLabel: "Home",
        tabBarIcon: () => <Text style={{ fontSize: 24 }}>🏠</Text>,
      }}
    />
    <Tab.Screen
      name="History"
      component={HistoryScreen}
      options={{
        tabBarLabel: "History",
        tabBarIcon: () => <Text style={{ fontSize: 24 }}>📜</Text>,
      }}
    />
    <Tab.Screen
      name="Profile"
      component={ProfileScreen}
      options={{
        tabBarLabel: "Profile",
        tabBarIcon: () => <Text style={{ fontSize: 24 }}>👤</Text>,
      }}
    />
  </Tab.Navigator>
);

export default function App() {
  return (
    <AchievementProvider>
      <NavigationContainer>
        <MainTabs />
      </NavigationContainer>
    </AchievementProvider>
  );
}
