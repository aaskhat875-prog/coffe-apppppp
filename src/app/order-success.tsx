import { router, useLocalSearchParams } from "expo-router";
import { Text } from "react-native";
import { Button, Empty, s, Screen } from "../components/ui";

export default function OrderSuccess() {
  const { delivery } = useLocalSearchParams<{ delivery: string }>();
  return (
    <Screen>
      <Empty icon="checkmark-circle" text="Тапсырысың қабылданды!" />
      <Text style={[s.muted, { textAlign: "center" }]}>Кофең дайындалып жатыр ☕</Text>
      {delivery === "1" && <Button title="Жеткізуді бақылау" onPress={() => router.replace("/delivery")} />}
      <Button title="Басты бетке" outline onPress={() => router.replace("/home")} />
    </Screen>
  );
}
