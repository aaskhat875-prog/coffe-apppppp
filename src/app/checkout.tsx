import { router } from "expo-router";
import { useState } from "react";
import { Pressable, Text, View } from "react-native";
import { Button, Empty, Input, Row, s, Screen } from "../components/ui";
import { DELIVERY_FEE, money } from "../lib/data";
import { useStore } from "../lib/store";
import { colors } from "../lib/theme";

export default function Checkout() {
  const { user, cart, subtotal, placeOrder, updateUser } = useStore();
  const [delivery, setDelivery] = useState(true);
  const [address, setAddress] = useState(user?.address ?? "");
  const [cash, setCash] = useState(true);
  const [error, setError] = useState("");
  const fee = delivery ? DELIVERY_FEE : 0;
  const total = subtotal + fee;

  const order = () => {
    if (delivery && !address.trim()) return setError("Мекенжайды жаз");
    if (delivery) updateUser({ address: address.trim() });
    placeOrder(total, delivery ? address.trim() : "Өзі алып кету");
    router.replace({ pathname: "/order-success", params: { delivery: delivery ? "1" : "0" } });
  };

  if (!cart.length) return <Screen title="Тапсырыс"><Empty icon="bag-outline" text="Себет бос" /></Screen>;

  return (
    <Screen title="Тапсырыс" footer={<Button title={`Тапсырыс беру • ${money(total)}`} onPress={order} />}>
      <View style={{ flexDirection: "row", backgroundColor: colors.line, borderRadius: 14, padding: 4 }}>
        {[true, false].map((v) => (
          <Pressable key={String(v)} onPress={() => setDelivery(v)}
            style={{ flex: 1, alignItems: "center", padding: 10, borderRadius: 10, backgroundColor: delivery === v ? colors.primary : "transparent" }}>
            <Text style={{ color: delivery === v ? colors.white : colors.text, fontWeight: "700" }}>{v ? "Жеткізу" : "Өзім аламын"}</Text>
          </Pressable>
        ))}
      </View>
      {delivery && <Input label="Жеткізу мекенжайы" value={address} onChangeText={setAddress} placeholder="Көше, үй, пәтер" />}
      {error ? <Text style={s.error}>{error}</Text> : null}
      <Text style={s.h2}>Төлем түрі</Text>
      <Row icon="cash-outline" title="Қолма-қол" onPress={() => setCash(true)} right={<Text style={s.price}>{cash ? "✓" : ""}</Text>} />
      <Row icon="card-outline" title="Курьерге картамен" onPress={() => setCash(false)} right={<Text style={s.price}>{cash ? "" : "✓"}</Text>} />
      <View style={s.card}>
        <View style={s.between}><Text style={s.muted}>Кофе</Text><Text>{money(subtotal)}</Text></View>
        <View style={s.between}><Text style={s.muted}>Жеткізу</Text><Text>{money(fee)}</Text></View>
        <View style={s.between}><Text style={s.h2}>Барлығы</Text><Text style={s.price}>{money(total)}</Text></View>
      </View>
    </Screen>
  );
}
