import { Alert, Switch } from "react-native";
import { Row, Screen } from "../components/ui";
import { useStore } from "../lib/store";
import { colors } from "../lib/theme";

export default function Settings() {
  const { notify, setNotify } = useStore();
  return (
    <Screen title="Баптаулар">
      <Row icon="notifications-outline" title="Хабарламалар"
        right={<Switch value={notify} onValueChange={setNotify} trackColor={{ true: colors.primary }} />} />
      <Row icon="information-circle-outline" title="Қосымша туралы" onPress={() => Alert.alert("CoffeeMood", "Нұсқа 1.0")} />
      <Row icon="help-circle-outline" title="Көмек" onPress={() => Alert.alert("Көмек", "Кофе таңда, себетке қос, тапсырыс бер.")} />
    </Screen>
  );
}
