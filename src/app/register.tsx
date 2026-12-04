import { router } from "expo-router";
import { useState } from "react";
import { Text } from "react-native";
import { Button, Input, s, Screen } from "../components/ui";
import { useStore } from "../lib/store";

export default function Register() {
  const { register } = useStore();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [repeat, setRepeat] = useState("");
  const [error, setError] = useState("");

  const submit = () => {
    const err = password !== repeat ? "Құпиясөздер сәйкес емес" : register(name, email, password);
    if (err) setError(err);
    else router.replace("/home");
  };

  return (
    <Screen title="Тіркелу">
      <Input label="Аты" value={name} onChangeText={setName} autoCapitalize="words" placeholder="Атың" />
      <Input label="Email" value={email} onChangeText={setEmail} keyboardType="email-address" placeholder="name@mail.com" />
      <Input label="Құпиясөз" value={password} onChangeText={setPassword} secureTextEntry placeholder="Кемінде 6 таңба" />
      <Input label="Құпиясөзді қайтала" value={repeat} onChangeText={setRepeat} secureTextEntry placeholder="••••••" />
      {error ? <Text style={s.error}>{error}</Text> : null}
      <Button title="Тіркелу" onPress={submit} />
    </Screen>
  );
}
