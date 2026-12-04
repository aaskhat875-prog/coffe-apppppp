export type Size = "S" | "M" | "L";

export const images = {
  mocha: require("../assets/mocha.png"),
  white: require("../assets/white.png"),
  latte: require("../assets/latte.png"),
  espresso: require("../assets/espresso.png"),
};

export const categories = ["Барлығы", "Мокко", "Латте", "Капучино", "Эспрессо"];

export const coffees = [
  { id: "1", name: "Caffe Mocha", category: "Мокко", note: "Шоколадпен", price: 1500, rating: 4.8, image: images.mocha,
    description: "Эспрессо, ыстық сүт және шоколад қосылған жұмсақ дәмді кофе." },
  { id: "2", name: "Flat White", category: "Латте", note: "Қос эспрессо", price: 1300, rating: 4.7, image: images.white,
    description: "Қос эспрессо мен жұқа көпіртілген сүттен жасалған қою дәмді кофе." },
  { id: "3", name: "Caramel Latte", category: "Латте", note: "Карамельмен", price: 1600, rating: 4.9, image: images.latte,
    description: "Нәзік латте мен тәтті карамель сиропы." },
  { id: "4", name: "Cappuccino", category: "Капучино", note: "Қалың көпікпен", price: 1200, rating: 4.6, image: images.white,
    description: "Эспрессо, ыстық сүт және қалың сүт көпігі тең мөлшерде." },
  { id: "5", name: "Espresso", category: "Эспрессо", note: "Классикалық", price: 800, rating: 4.5, image: images.espresso,
    description: "Күшті және хош иісті классикалық эспрессо." },
  { id: "6", name: "Mocha Fusion", category: "Мокко", note: "Қара шоколад", price: 1700, rating: 4.8, image: images.latte,
    description: "Қара шоколад пен эспрессоның бай үйлесімі." },
];

export const sizeExtra: Record<Size, number> = { S: 0, M: 200, L: 400 };
export const DELIVERY_FEE = 500;
export const money = (n: number) => `${n} ₸`;
