import { Text, View } from "react-native";
import { Empty, s, Screen } from "../components/ui";
import { money } from "../lib/data";
import { useStore } from "../lib/store";

export default function Orders() {
  const { orders } = useStore();
  return (
    <Screen title="Тапсырыстарым">
      {!orders.length && <Empty icon="receipt-outline" text="Тапсырыс әлі жоқ" />}
      {orders.map((o) => (
        <View key={o.id} style={s.card}>
          <View style={s.between}><Text style={s.h2}>№{o.id}</Text><Text style={s.muted}>{o.date}</Text></View>
          <Text style={s.muted}>{o.count} кофе • {o.address}</Text>
          <Text style={s.price}>{money(o.total)}</Text>
        </View>
      ))}
    </Screen>
  );
}
