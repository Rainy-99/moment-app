import { Tabs } from "expo-router";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { colors } from "../../utils/colors";

const tabOptions = {
  headerShown: false,
  tabBarActiveTintColor: colors.accent,
  tabBarInactiveTintColor: colors.icon,
  tabBarStyle: {
    backgroundColor: colors.header,
    borderTopColor: colors.divider,
    height: 72,
    paddingTop: 8,
    paddingBottom: 10,
  },
  tabBarLabelStyle: {
    fontSize: 12,
    fontWeight: "600",
  },
};

export default function TabsLayout() {
  return (
    <Tabs
      screenOptions={{
        ...tabOptions,
        animation: "shift", 
      }}
    >
      <Tabs.Screen
        name="relation"
        options={{
          title: "關聯",
          tabBarIcon: ({ color, size }) => (
            <MaterialCommunityIcons
              name="graph-outline"
              color={color}
              size={size}
            />
          ),
        }}
      />

      <Tabs.Screen
        name="home"
        options={{
          title: "首頁",
          tabBarIcon: ({ color, size }) => (
            <MaterialCommunityIcons name="home" color={color} size={size} />
          ),
        }}
      />

      <Tabs.Screen
        name="timeline"
        options={{
          title: "時間軸",
          tabBarIcon: ({ color, size }) => (
            <MaterialCommunityIcons
              name="calendar-clock"
              color={color}
              size={size}
            />
          ),
        }}
      />
    </Tabs>
  );
}