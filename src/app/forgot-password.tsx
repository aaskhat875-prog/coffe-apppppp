import { router } from "expo-router";
import { useState } from "react";
import { Alert, Text } from "react-native";
import { Button, Input, s, Screen } from "../components/ui";
import { useStore } from "../lib/store";

export default function ForgotPassword() {
  const { resetPassword } = useStore();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const submit = () => {
    const err = resetPassword(email, password);
    if (err) return setError(err);
    Alert.alert("Дайын", "Құпиясөз жаңартылды");
    router.back();
  };

  return (
    <Screen title="Құпиясөзді қалпына келтіру">
      <Text style={s.muted}>Демо нұсқа: хат жіберілмейді, жаңа құпиясөз осында орнатылады.</Text>
      <Input label="Email" value={email} onChangeText={setEmail} keyboardType="email-address" />
      <Input label="Жаңа құпиясөз" value={password} onChangeText={setPassword} secureTextEntry />
      {error ? <Text style={s.error}>{error}</Text> : null}
      <Button title="Сақтау" onPress={submit} />
    </Screen>
  );
}
