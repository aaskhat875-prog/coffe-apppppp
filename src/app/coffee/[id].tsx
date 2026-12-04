import { Ionicons } from "@expo/vector-icons";
import { router, useLocalSearchParams } from "expo-router";
import { useState } from "react";
import { Image, Pressable, Text, View } from "react-native";
import { Button, Empty, s, Screen } from "../../components/ui";
import { coffees, money, Size, sizeExtra } from "../../lib/data";
import { useStore } from "../../lib/store";
import { colors } from "../../lib/theme";

export default function CoffeeDetails() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { favorites, toggleFavorite, addToCart } = useStore();
  const [size, setSize] = useState<Size>("M");
  const item = coffees.find((c) => c.id === id);

  if (!item) return <Screen title="Толығырақ"><Empty icon="cafe-outline" text="Кофе табылмады" /></Screen>;
  const liked = favorites.includes(item.id);

  return (
    <Screen
      title="Толығырақ"
      right={
        <Pressable onPress={() => toggleFavorite(item.id)}>
          <Ionicons name={liked ? "heart" : "heart-outline"} size={26} color={liked ? colors.red : colors.text} />
        </Pressable>
      }
      footer={
        <>
          <View style={s.between}>
            <Text style={s.muted}>Бағасы</Text>
            <Text style={s.price}>{money(item.price + sizeExtra[size])}</Text>
          </View>
          <Button title="Себетке қосу" onPress={() => { addToCart(item.id, size); router.push("/cart"); }} />
        </>
      }
    >
      <Image source={item.image} style={{ width: "100%", height: 240, borderRadius: 20 }} />
      <Text style={s.h1}>{item.name}</Text>
      <Text style={s.muted}>{item.note}  •  ⭐ {item.rating}</Text>
      <Text style={s.h2}>Сипаттама</Text>
      <Text style={s.muted}>{item.description}</Text>
      <Text style={s.h2}>Өлшемі</Text>
      <View style={{ flexDirection: "row", gap: 12 }}>
        {(["S", "M", "L"] as Size[]).map((x) => (
          <Pressable
            key={x}
            onPress={() => setSize(x)}
            style={{ flex: 1, alignItems: "center", padding: 12, borderRadius: 12, borderWidth: 1,
              borderColor: x === size ? colors.primary : colors.line, backgroundColor: x === size ? colors.primarySoft : colors.white }}
          >
            <Text style={{ color: x === size ? colors.primary : colors.text, fontWeight: "700" }}>{x}</Text>
          </Pressable>
        ))}
      </View>
    </Screen>
  );
}
