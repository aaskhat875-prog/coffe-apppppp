import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { Image, Pressable, Text, View } from "react-native";
import { Button, Empty, s, Screen } from "../../components/ui";
import { coffees, money } from "../../lib/data";
import { useStore } from "../../lib/store";
import { colors } from "../../lib/theme";

export default function Cart() {
  const { cart, changeQty, price, subtotal } = useStore();

  const footer = cart.length ? (
    <>
      <View style={s.between}>
        <Text style={s.h2}>Жиыны</Text>
        <Text style={s.price}>{money(subtotal)}</Text>
      </View>
      <Button title="Рәсімдеу" onPress={() => router.push("/checkout")} />
    </>
  ) : null;

  return (
    <Screen footer={footer}>
      <Text style={s.h1}>Себет</Text>
      {!cart.length && <Empty icon="bag-outline" text="Себет бос" />}
      {cart.map((i) => {
        const item = coffees.find((c) => c.id === i.id)!;
        return (
          <View key={i.id + i.size} style={[s.card, { flexDirection: "row", alignItems: "center" }]}>
            <Image source={item.image} style={{ width: 64, height: 64, borderRadius: 12 }} />
            <View style={{ flex: 1 }}>
              <Text style={s.h2}>{item.name}</Text>
              <Text style={s.muted}>Өлшемі: {i.size}</Text>
              <Text style={s.price}>{money(price(i))}</Text>
            </View>
            <Pressable onPress={() => changeQty(i.id, i.size, -1)}>
              <Ionicons name="remove-circle-outline" size={30} color={colors.primary} />
            </Pressable>
            <Text style={s.h2}>{i.qty}</Text>
            <Pressable onPress={() => changeQty(i.id, i.size, 1)}>
              <Ionicons name="add-circle" size={30} color={colors.primary} />
            </Pressable>
          </View>
        );
      })}
    </Screen>
  );
}
