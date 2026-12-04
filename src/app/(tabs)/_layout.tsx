import { Ionicons } from "@expo/vector-icons";
import { Redirect, Tabs } from "expo-router";
import { useStore } from "../../lib/store";
import { colors } from "../../lib/theme";

const tabs = [
  { name: "home", title: "Басты", icon: "home" },
  { name: "favorites", title: "Таңдаулы", icon: "heart" },
  { name: "cart", title: "Себет", icon: "bag" },
  { name: "notifications", title: "Хабарлама", icon: "notifications" },
  { name: "profile", title: "Профиль", icon: "person" },
] as const;

export default function TabsLayout() {
  const { ready, user, cart } = useStore();
  if (!ready) return null;
  if (!user) return <Redirect href="/login" />;
  const count = cart.reduce((n, i) => n + i.qty, 0);

  return (
    <Tabs screenOptions={{ headerShown: false, tabBarActiveTintColor: colors.primary }}>
      {tabs.map((t) => (
        <Tabs.Screen
          key={t.name}
          name={t.name}
          options={{
            title: t.title,
            tabBarBadge: t.name === "cart" && count ? count : undefined,
            tabBarIcon: ({ color, size }) => <Ionicons name={t.icon} color={color} size={size} />,
          }}
        />
      ))}
    </Tabs>
  );
}
