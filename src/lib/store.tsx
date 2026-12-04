import AsyncStorage from "@react-native-async-storage/async-storage";
import { createContext, ReactNode, useContext, useEffect, useState } from "react";
import { coffees, Size, sizeExtra } from "./data";

// Бұл демо: деректер тек телефонда сақталады, нақты сервер жоқ.
export type User = { name: string; email: string; password: string; phone: string; address: string };
export type CartItem = { id: string; size: Size; qty: number };
export type Order = { id: string; date: string; total: number; count: number; address: string };

type Data = {
  users: User[];
  email: string | null;
  cart: CartItem[];
  favorites: string[];
  orders: Order[];
  notify: boolean;
};

const empty: Data = { users: [], email: null, cart: [], favorites: [], orders: [], notify: true };
const KEY = "coffeemood";

function useStoreValue() {
  const [data, setData] = useState<Data>(empty);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    AsyncStorage.getItem(KEY)
      .then((raw) => raw && setData({ ...empty, ...JSON.parse(raw) }))
      .catch(() => {})
      .finally(() => setReady(true));
  }, []);

  useEffect(() => {
    if (ready) AsyncStorage.setItem(KEY, JSON.stringify(data)).catch(() => {});
  }, [data, ready]);

  const patch = (p: Partial<Data>) => setData((d) => ({ ...d, ...p }));
  const user = data.users.find((u) => u.email === data.email) ?? null;
  const price = (i: CartItem) => (coffees.find((c) => c.id === i.id)!.price + sizeExtra[i.size]) * i.qty;
  const subtotal = data.cart.reduce((s, i) => s + price(i), 0);

  return {
    ...data,
    ready,
    user,
    price,
    subtotal,

    // Қате болса мәтін қайтарады, сәтті болса null
    register(name: string, email: string, password: string) {
      const mail = email.trim().toLowerCase();
      if (!name.trim()) return "Атыңызды жазыңыз";
      if (!/^\S+@\S+\.\S+$/.test(mail)) return "Email дұрыс емес";
      if (password.length < 6) return "Құпиясөз кемінде 6 таңба болуы керек";
      if (data.users.some((u) => u.email === mail)) return "Бұл email тіркелген";
      patch({ users: [...data.users, { name: name.trim(), email: mail, password, phone: "", address: "" }], email: mail });
      return null;
    },
    login(email: string, password: string) {
      const mail = email.trim().toLowerCase();
      if (!data.users.some((u) => u.email === mail && u.password === password)) return "Email немесе құпиясөз қате";
      patch({ email: mail });
      return null;
    },
    resetPassword(email: string, password: string) {
      const mail = email.trim().toLowerCase();
      if (!data.users.some((u) => u.email === mail)) return "Мұндай email табылмады";
      if (password.length < 6) return "Құпиясөз кемінде 6 таңба болуы керек";
      patch({ users: data.users.map((u) => (u.email === mail ? { ...u, password } : u)) });
      return null;
    },
    logout: () => patch({ email: null, cart: [] }),
    updateUser: (p: Partial<User>) =>
      patch({ users: data.users.map((u) => (u.email === data.email ? { ...u, ...p } : u)) }),

    addToCart(id: string, size: Size = "M") {
      setData((d) => {
        const found = d.cart.some((i) => i.id === id && i.size === size);
        const cart = found
          ? d.cart.map((i) => (i.id === id && i.size === size ? { ...i, qty: i.qty + 1 } : i))
          : [...d.cart, { id, size, qty: 1 }];
        return { ...d, cart };
      });
    },
    changeQty(id: string, size: Size, delta: number) {
      setData((d) => ({
        ...d,
        cart: d.cart
          .map((i) => (i.id === id && i.size === size ? { ...i, qty: i.qty + delta } : i))
          .filter((i) => i.qty > 0),
      }));
    },
    toggleFavorite: (id: string) =>
      setData((d) => ({
        ...d,
        favorites: d.favorites.includes(id) ? d.favorites.filter((f) => f !== id) : [...d.favorites, id],
      })),
    placeOrder(total: number, address: string) {
      const order: Order = {
        id: String(Date.now()).slice(-6),
        date: new Date().toLocaleDateString(),
        total,
        count: data.cart.reduce((s, i) => s + i.qty, 0),
        address,
      };
      patch({ orders: [order, ...data.orders], cart: [] });
    },
    setNotify: (notify: boolean) => patch({ notify }),
  };
}

const Ctx = createContext<ReturnType<typeof useStoreValue> | null>(null);

export function StoreProvider({ children }: { children: ReactNode }) {
  const value = useStoreValue();
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export const useStore = () => useContext(Ctx)!;
