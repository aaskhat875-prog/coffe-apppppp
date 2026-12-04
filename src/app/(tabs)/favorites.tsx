import { Text } from "react-native";
import { CoffeeGrid } from "../../components/CoffeeCard";
import { Empty, s, Screen } from "../../components/ui";
import { coffees } from "../../lib/data";
import { useStore } from "../../lib/store";

export default function Favorites() {
  const { favorites } = useStore();
  const items = coffees.filter((c) => favorites.includes(c.id));
  return (
    <Screen>
      <Text style={s.h1}>Таңдаулы</Text>
      {items.length ? <CoffeeGrid items={items} /> : <Empty icon="heart-outline" text="Таңдаулы кофе әзірге жоқ" />}
    </Screen>
  );
}
