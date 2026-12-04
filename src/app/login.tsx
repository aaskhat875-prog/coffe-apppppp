import { router } from "expo-router";
import { useState } from "react";
import { Text } from "react-native";
import { Button, Input, s, Screen } from "../components/ui";
import { useStore } from "../lib/store";

export default function Login() {
  const { login } = useStore();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const submit = () => {
    const err = login(email, password);
    if (err) setError(err);
    else router.replace("/home");
  };

  return (
    <Screen>
      <Text style={[s.h1, { marginTop: 60 }]}>Қош келдің ☕</Text>
      <Text style={s.muted}>Жалғастыру үшін аккаунтқа кір</Text>
      <Input label="Email" value={email} onChangeText={setEmail} keyboardType="email-address" placeholder="name@mail.com" />
      <Input label="Құпиясөз" value={password} onChangeText={setPassword} secureTextEntry placeholder="••••••" />
      {error ? <Text style={s.error}>{error}</Text> : null}
      <Text style={[s.link, { textAlign: "right" }]} onPress={() => router.push("/forgot-password")}>Құпиясөзді ұмыттың ба?</Text>
      <Button title="Кіру" onPress={submit} />
      <Button title="Тіркелу" outline onPress={() => router.push("/register")} />
    </Screen>
  );
}
