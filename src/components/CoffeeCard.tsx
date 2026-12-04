import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { Image, Pressable, StyleSheet, Text, View } from "react-native";
import { coffees, money } from "../lib/data";
import { useStore } from "../lib/store";
import { colors } from "../lib/theme";
import { s } from "./ui";

export function CoffeeGrid({ items }: { items: typeof coffees }) {
  const { addToCart } = useStore();
  return (
    <View style={c.grid}>
      {items.map((item) => (
        <Pressable key={item.id} style={c.card} onPress={() => router.push({ pathname: "/coffee/[id]", params: { id: item.id } })}>
          <Image source={item.image} style={c.image} />
          <Text style={s.h2} numberOfLines={1}>{item.name}</Text>
          <Text style={s.muted}>{item.note}</Text>
          <View style={s.between}>
            <Text style={[s.h2, { fontSize: 16 }]}>{money(item.price)}</Text>
            <Pressable style={c.plus} onPress={() => addToCart(item.id, "S")}>
              <Ionicons name="add" size={20} color={colors.white} />
            </Pressable>
          </View>
        </Pressable>
      ))}
    </View>
  );
}

const c = StyleSheet.create({
  grid: { flexDirection: "row", flexWrap: "wrap", justifyContent: "space-between", rowGap: 14 },
  card: { width: "48%", backgroundColor: colors.white, borderRadius: 18, padding: 8, gap: 4 },
  image: { width: "100%", height: 130, borderRadius: 14 },
  plus: { backgroundColor: colors.primary, borderRadius: 10, padding: 6 },
});
