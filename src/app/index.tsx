import { Redirect, router } from "expo-router";
import { Image, StyleSheet, Text, View } from "react-native";
import { Button } from "../components/ui";
import { images } from "../lib/data";
import { useStore } from "../lib/store";
import { colors } from "../lib/theme";

export default function Onboarding() {
  const { ready, user } = useStore();
  if (!ready) return <View style={o.screen} />;
  if (user) return <Redirect href="/home" />;

  return (
    <View style={o.screen}>
      <Image source={images.mocha} style={o.image} />
      <Text style={o.title}>Кофенің дәмін бізбен сезін</Text>
      <Text style={o.text}>Жылы кофеханамызға қош келдің. Әр кесе саған қуаныш сыйлайды.</Text>
      <Button title="Бастау" onPress={() => router.push("/login")} />
    </View>
  );
}

const o = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.black, justifyContent: "flex-end", padding: 24, paddingBottom: 48, gap: 18 },
  image: { width: "100%", height: undefined, aspectRatio: 1, borderRadius: 32 },
  title: { color: colors.white, fontSize: 32, fontWeight: "800", textAlign: "center" },
  text: { color: colors.gray, textAlign: "center", lineHeight: 22 },
});
