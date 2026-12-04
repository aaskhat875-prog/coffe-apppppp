import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { useState } from "react";
import { Image, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from "react-native";
import { CoffeeGrid } from "../../components/CoffeeCard";
import { Empty, s, Screen } from "../../components/ui";
import { categories, coffees, images } from "../../lib/data";
import { useStore } from "../../lib/store";
import { colors } from "../../lib/theme";

export default function Home() {
  const { user } = useStore();
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState(categories[0]);
  const items = coffees.filter(
    (c) => (category === categories[0] || c.category === category) && c.name.toLowerCase().includes(query.trim().toLowerCase())
  );

  return (
    <Screen>
      <View style={h.top}>
        <Text style={{ color: colors.gray }}>Сәлем, {user?.name}</Text>
        <Text style={h.location}>{user?.address || "Мекенжай көрсетілмеген"}</Text>
        <View style={{ flexDirection: "row", gap: 10 }}>
          <TextInput style={h.search} placeholder="Кофе іздеу" placeholderTextColor={colors.gray} value={query} onChangeText={setQuery} />
          <Pressable style={h.filter} onPress={() => router.push("/categories")}>
            <Ionicons name="options" size={22} color={colors.white} />
          </Pressable>
        </View>
      </View>

      <View style={h.promo}>
        <View style={{ flex: 1, gap: 8 }}>
          <Text style={h.badge}>Акция</Text>
          <Text style={h.promoText}>Біреуін ал, екіншісі тегін көңіл-күй!</Text>
        </View>
        <Image source={images.latte} style={h.promoImage} />
      </View>

      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 10 }}>
        {categories.map((c) => (
          <Pressable key={c} onPress={() => setCategory(c)} style={[h.chip, c === category && { backgroundColor: colors.primary }]}>
            <Text style={{ color: c === category ? colors.white : colors.text, fontWeight: "600" }}>{c}</Text>
          </Pressable>
        ))}
      </ScrollView>

      {items.length ? <CoffeeGrid items={items} /> : <Empty icon="search" text="Ештеңе табылмады" />}
      <Text style={s.muted}> </Text>
    </Screen>
  );
}

const h = StyleSheet.create({
  top: { backgroundColor: colors.dark, borderRadius: 24, padding: 18, gap: 8 },
  location: { color: colors.white, fontWeight: "700", marginBottom: 8 },
  search: { flex: 1, backgroundColor: "#383838", color: colors.white, borderRadius: 14, paddingHorizontal: 14, height: 50 },
  filter: { width: 50, height: 50, borderRadius: 14, backgroundColor: colors.primary, alignItems: "center", justifyContent: "center" },
  promo: { flexDirection: "row", backgroundColor: "#9C7458", borderRadius: 20, padding: 16, gap: 12, alignItems: "center" },
  badge: { alignSelf: "flex-start", backgroundColor: colors.red, color: colors.white, borderRadius: 8, paddingHorizontal: 10, paddingVertical: 4, overflow: "hidden" },
  promoText: { color: colors.white, fontSize: 21, fontWeight: "800" },
  promoImage: { width: 100, height: 100, borderRadius: 50 },
  chip: { backgroundColor: colors.white, borderRadius: 10, paddingHorizontal: 14, paddingVertical: 9 },
});
