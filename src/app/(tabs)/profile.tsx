import { router } from "expo-router";
import { Text, View } from "react-native";
import { Button, Row, s, Screen } from "../../components/ui";
import { useStore } from "../../lib/store";
import { colors } from "../../lib/theme";

export default function Profile() {
  const { user, logout } = useStore();
  return (
    <Screen>
      <View style={{ alignItems: "center", gap: 6 }}>
        <View style={{ width: 90, height: 90, borderRadius: 45, backgroundColor: colors.primary, alignItems: "center", justifyContent: "center" }}>
          <Text style={{ color: colors.white, fontSize: 36, fontWeight: "800" }}>{user?.name[0]?.toUpperCase()}</Text>
        </View>
        <Text style={s.h2}>{user?.name}</Text>
        <Text style={s.muted}>{user?.email}</Text>
      </View>
      <Row icon="create-outline" title="Профильді өңдеу" onPress={() => router.push("/edit-profile")} />
      <Row icon="receipt-outline" title="Тапсырыстарым" onPress={() => router.push("/orders")} />
      <Row icon="settings-outline" title="Баптаулар" onPress={() => router.push("/settings")} />
      <Button title="Шығу" outline onPress={() => { logout(); router.replace("/login"); }} />
    </Screen>
  );
}
