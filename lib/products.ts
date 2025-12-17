export interface Product {
  id: string
  name: string
  description: string
  price: number
  image: string
  category: string
}

export const products: Product[] = [
  {
    id: "1",
    name: "Minimalist Oak Chair",
    description: "Handcrafted solid oak dining chair with ergonomic design",
    price: 299,
    image: "/minimalist-oak-wooden-chair-on-beige-background.jpg",
    category: "Furniture",
  },
  {
    id: "2",
    name: "Ceramic Vase Collection",
    description: "Set of three artisan ceramic vases in muted tones",
    price: 149,
    image: "/elegant-ceramic-vases-on-beige-background.jpg",
    category: "Decor",
  },
  {
    id: "3",
    name: "Linen Table Runner",
    description: "Premium Belgian linen runner in natural beige",
    price: 79,
    image: "/beige-linen-table-runner-folded-on-white-backgroun.jpg",
    category: "Textiles",
  },
  {
    id: "4",
    name: "Walnut Serving Board",
    description: "Large format serving board crafted from sustainable walnut",
    price: 189,
    image: "/walnut-wood-serving-board-on-neutral-background.jpg",
    category: "Kitchen",
  },
  {
    id: "5",
    name: "Brass Candlestick Pair",
    description: "Hand-finished brass candlesticks with timeless appeal",
    price: 129,
    image: "/brass-candlesticks-on-beige-background.jpg",
    category: "Decor",
  },
  {
    id: "6",
    name: "Merino Wool Throw",
    description: "Luxuriously soft merino wool throw in warm neutral",
    price: 249,
    image: "/folded-beige-wool-blanket-on-neutral-background.jpg",
    category: "Textiles",
  },
]
