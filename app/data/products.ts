export type Product = {
  id: string;
  name: string;
  category: string;
  price: number;
  description: string;
  details: string;
  stock: number;
  color: string;
  label?: string;
};

export const products: Product[] = [
  { id: "tide-backpack", name: "Tide Daypack", category: "Bags", price: 64, description: "A lightweight carry-all for commutes, coastlines, and everything between.", details: "A roomy main compartment, padded laptop sleeve, water-resistant finish, and easy-access front pocket make this a dependable everyday pack.", stock: 18, color: "mint", label: "Bestseller" },
  { id: "harbor-bottle", name: "Harbor Bottle", category: "Drinkware", price: 28, description: "A double-wall insulated bottle that keeps your drink ready all day.", details: "A durable stainless-steel body, leak-resistant screw cap, and comfortable shape that slips into most bag pockets.", stock: 32, color: "sand" },
  { id: "drift-speaker", name: "Drift Mini Speaker", category: "Tech", price: 79, description: "Pocket-sized sound with a weather-ready shell and big energy.", details: "Clear portable audio, simple Bluetooth pairing, and a splash-resistant exterior for everyday adventures.", stock: 9, color: "blue", label: "Low stock" },
  { id: "shore-jacket", name: "Shore Utility Jacket", category: "Apparel", price: 112, description: "A versatile outer layer with thoughtful pockets and a relaxed fit.", details: "An easy layer for changing weather, featuring a soft lining, adjustable cuffs, and practical storage without extra bulk.", stock: 14, color: "clay" },
  { id: "compass-lamp", name: "Compass Desk Lamp", category: "Home", price: 56, description: "Warm, focused light for late-night plans and early starts.", details: "A compact lamp with a weighted base, adjustable neck, and warm LED glow for desks and bedside tables.", stock: 21, color: "yellow" },
  { id: "breakwater-sneakers", name: "Breakwater Sneakers", category: "Footwear", price: 94, description: "Cushioned everyday sneakers designed to keep you moving comfortably.", details: "A breathable upper, cushioned insole, and grippy outsole make a dependable pair for weekday errands and weekend walks.", stock: 11, color: "pink" },
  { id: "signal-watch", name: "Signal Field Watch", category: "Accessories", price: 138, description: "A clean, easy-to-read watch with a durable everyday strap.", details: "A clear dial, sturdy case, and comfortable strap create an understated design for outdoors or the office.", stock: 7, color: "navy" },
  { id: "anchor-tote", name: "Anchor Canvas Tote", category: "Bags", price: 36, description: "A sturdy grab-and-go tote for market runs and daily essentials.", details: "Heavyweight canvas, reinforced handles, and a generous main compartment for groceries, books, and everyday essentials.", stock: 26, color: "cream" }
];

export function getProduct(id: string): Product | undefined {
  return products.find((product) => product.id === id);
}
