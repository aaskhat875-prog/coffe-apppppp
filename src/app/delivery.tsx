import { Ionicons } from "@expo/vector-icons";
import { useEffect, useState } from "react";
import { Text, View } from "react-native";
import { Row, s, Screen } from "../components/ui";
import { useStore } from "../lib/store";
import { colors } from "../lib/theme";

const steps = ["Қабылданды", "Дайындалуда", "Жолда", "Жеткізілді"];

export default function Delivery() {
  const { orders } = useStore();
  const [step, setStep] = useState(0);

  // Демо: күй әр 4 секунд сайын өзгереді
  useEffect(() => {
    const timer = setInterval(() => setStep((v) => Math.min(v + 1, steps.length - 1)), 4000);
    return () => clearInterval(timer);
  }, []);

  return (
    <Screen title="Жеткізу">
      {/* Карта орнына қарапайым сызба */}
      <View style={{ height: 260, borderRadius: 24, backgroundColor: "#ECEAE6", padding: 40 }}>
        <View style={{ flex: 1, borderLeftWidth: 5, borderBottomWidth: 5, borderColor: colors.primary }} />
        <Ionicons name="location" size={36} color={colors.primary} style={{ position: "absolute", left: 24, top: 16 }} />
        <Ionicons name="bicycle" size={36} color={colors.dark} style={{ position: "absolute", bottom: 44, right: 40 + step * 70 }} />
      </View>
      <Text style={[s.h2, { textAlign: "center" }]}>{steps[step]}</Text>
      <View style={{ flexDirection: "row", gap: 8 }}>
        {steps.map((x, i) => (
          <View key={x} style={{ flex: 1, height: 5, borderRadius: 3, backgroundColor: i <= step ? colors.green : colors.line }} />
        ))}
      </View>
      <Text style={[s.muted, { textAlign: "center" }]}>Мекенжай: {orders[0]?.address}</Text>
      <Row icon="person-circle-outline" title="Курьер: Арман" right={<Ionicons name="call-outline" size={22} color={colors.primary} />} />
    </Screen>
  );
}
