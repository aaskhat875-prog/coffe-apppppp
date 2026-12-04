import { Text } from "react-native";
import { Empty, Row, s, Screen } from "../../components/ui";
import { useStore } from "../../lib/store";

export default function Notifications() {
  const { notify, orders } = useStore();
  return (
    <Screen>
      <Text style={s.h1}>Хабарламалар</Text>
      {!notify ? (
        <Empty icon="notifications-off-outline" text="Хабарламалар өшірілген" />
      ) : (
        <>
          {orders.map((o) => (
            <Row key={o.id} icon="cafe" title={`№${o.id} тапсырысың қабылданды`} />
          ))}
          <Row icon="gift" title="Бүгін латтеге арнайы ұсыныс!" />
        </>
      )}
    </Screen>
  );
}
