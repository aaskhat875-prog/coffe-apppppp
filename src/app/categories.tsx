import { useState } from "react";
import { CoffeeGrid } from "../components/CoffeeCard";
import { Row, Screen } from "../components/ui";
import { categories, coffees } from "../lib/data";

export default function Categories() {
  const [open, setOpen] = useState("");
  return (
    <Screen title="Санаттар">
      {categories.slice(1).map((c) => (
        <Section key={c} name={c} open={open === c} onPress={() => setOpen(open === c ? "" : c)} />
      ))}
    </Screen>
  );
}

function Section({ name, open, onPress }: { name: string; open: boolean; onPress: () => void }) {
  return (
    <>
      <Row icon="cafe-outline" title={name} onPress={onPress} />
      {open && <CoffeeGrid items={coffees.filter((c) => c.category === name)} />}
    </>
  );
}
