import { router } from "expo-router";
import { useState } from "react";
import { Text } from "react-native";
import { Button, Input, s, Screen } from "../components/ui";
import { useStore } from "../lib/store";

export default function EditProfile() {
  const { user, updateUser } = useStore();
  const [name, setName] = useState(user?.name ?? "");
  const [phone, setPhone] = useState(user?.phone ?? "");
  const [address, setAddress] = useState(user?.address ?? "");
  const [error, setError] = useState("");

  const save = () => {
    if (!name.trim()) return setError("Атыңды жаз");
    updateUser({ name: name.trim(), phone: phone.trim(), address: address.trim() });
    router.back();
  };

  return (
    <Screen title="Профильді өңдеу">
      <Input label="Аты" value={name} onChangeText={setName} autoCapitalize="words" />
      <Input label="Телефон" value={phone} onChangeText={setPhone} keyboardType="phone-pad" />
      <Input label="Мекенжай" value={address} onChangeText={setAddress} />
      {error ? <Text style={s.error}>{error}</Text> : null}
      <Button title="Сақтау" onPress={save} />
    </Screen>
  );
}
