import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { ReactNode } from "react";
import { KeyboardAvoidingView, Platform, Pressable, ScrollView, StyleSheet, Text, TextInput, TextInputProps, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { colors } from "../lib/theme";

export function Screen({ title, children, footer, right }: { title?: string; children: ReactNode; footer?: ReactNode; right?: ReactNode }) {
  const insets = useSafeAreaInsets();
  return (
    <KeyboardAvoidingView style={s.screen} behavior={Platform.OS === "ios" ? "padding" : undefined}>
      <View style={{ height: insets.top }} />
      {title ? (
        <View style={s.header}>
          <Pressable style={s.side} onPress={() => (router.canGoBack() ? router.back() : router.replace("/home"))}>
            <Ionicons name="chevron-back" size={24} color={colors.text} />
          </Pressable>
          <Text style={s.title}>{title}</Text>
          <View style={[s.side, { alignItems: "flex-end" }]}>{right}</View>
        </View>
      ) : null}
      <ScrollView contentContainerStyle={s.content} keyboardShouldPersistTaps="handled">{children}</ScrollView>
      {footer ? <View style={[s.footer, { paddingBottom: insets.bottom + 16 }]}>{footer}</View> : null}
    </KeyboardAvoidingView>
  );
}

export function Button({ title, onPress, outline }: { title: string; onPress: () => void; outline?: boolean }) {
  return (
    <Pressable onPress={onPress} style={({ pressed }) => [s.button, outline && s.outline, pressed && { opacity: 0.8 }]}>
      <Text style={[s.buttonText, outline && { color: colors.primary }]}>{title}</Text>
    </Pressable>
  );
}

export function Input({ label, ...props }: TextInputProps & { label: string }) {
  return (
    <View style={{ gap: 6 }}>
      <Text style={s.label}>{label}</Text>
      <TextInput style={s.input} placeholderTextColor={colors.gray} autoCapitalize="none" {...props} />
    </View>
  );
}

export function Row({ icon, title, onPress, right }: { icon: any; title: string; onPress?: () => void; right?: ReactNode }) {
  return (
    <Pressable style={s.row} onPress={onPress}>
      <Ionicons name={icon} size={22} color={colors.primary} />
      <Text style={s.rowText}>{title}</Text>
      {right ?? <Ionicons name="chevron-forward" size={18} color={colors.gray} />}
    </Pressable>
  );
}

export function Empty({ icon, text }: { icon: any; text: string }) {
  return (
    <View style={s.empty}>
      <Ionicons name={icon} size={64} color={colors.primary} />
      <Text style={s.muted}>{text}</Text>
    </View>
  );
}

export const s = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.bg },
  header: { flexDirection: "row", alignItems: "center", paddingHorizontal: 20, paddingVertical: 12 },
  side: { width: 40 },
  title: { flex: 1, textAlign: "center", fontSize: 18, fontWeight: "700", color: colors.text },
  content: { padding: 20, gap: 14 },
  footer: { padding: 16, backgroundColor: colors.white, borderTopLeftRadius: 24, borderTopRightRadius: 24, gap: 10 },
  button: { backgroundColor: colors.primary, borderRadius: 16, paddingVertical: 16, alignItems: "center", borderWidth: 1, borderColor: colors.primary },
  outline: { backgroundColor: "transparent" },
  buttonText: { color: colors.white, fontSize: 16, fontWeight: "700" },
  label: { color: colors.text, fontWeight: "600" },
  input: { backgroundColor: colors.white, borderWidth: 1, borderColor: colors.line, borderRadius: 14, padding: 14, fontSize: 16, color: colors.text },
  row: { flexDirection: "row", alignItems: "center", gap: 12, backgroundColor: colors.white, padding: 16, borderRadius: 16 },
  rowText: { flex: 1, fontSize: 16, color: colors.text },
  card: { backgroundColor: colors.white, borderRadius: 16, padding: 16, gap: 8 },
  between: { flexDirection: "row", justifyContent: "space-between", alignItems: "center" },
  h1: { fontSize: 28, fontWeight: "800", color: colors.text },
  h2: { fontSize: 17, fontWeight: "700", color: colors.text },
  muted: { color: colors.gray, lineHeight: 20 },
  price: { fontSize: 17, fontWeight: "800", color: colors.primary },
  error: { color: colors.red },
  link: { color: colors.primary, fontWeight: "700", textAlign: "center" },
  empty: { alignItems: "center", gap: 14, paddingVertical: 80 },
});
