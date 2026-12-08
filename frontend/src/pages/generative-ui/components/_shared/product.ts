/**
 * ADDED: NOT DOC CODE. The Catalogs and Surfaces pages import `type { Product } from "../product"`
 * and tell the agent to copy values "from a product of a tool result", but publish neither the type
 * nor a product source. This list is the harness's; `ProductsContext.vue` gives it to the agent.
 */
export interface Product {
  id: string;
  name: string;
  price: number;
  imageUrl: string;
}

const swatch = (hue: number, label: string) =>
  `data:image/svg+xml;utf8,${encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="160" height="100"><rect width="160" height="100" fill="hsl(${hue} 70% 85%)"/><text x="80" y="58" font-family="sans-serif" font-size="16" text-anchor="middle" fill="hsl(${hue} 50% 30%)">${label}</text></svg>`,
  )}`;

export const PRODUCTS: Product[] = [
  { id: "rs-01", name: "Road Runner Running Shoe", price: 59, imageUrl: swatch(10, "Road Runner") },
  { id: "rs-02", name: "Trail Sprint Running Shoe", price: 74, imageUrl: swatch(100, "Trail Sprint") },
  { id: "rs-03", name: "Carbon Elite Running Shoe", price: 219, imageUrl: swatch(220, "Carbon Elite") },
  { id: "kb-01", name: "Mechanical Keyboard", price: 129, imageUrl: swatch(20, "Keyboard") },
  { id: "ms-02", name: "Wireless Mouse", price: 49, imageUrl: swatch(200, "Mouse") },
  { id: "hd-03", name: "Noise-cancelling Headphones", price: 249, imageUrl: swatch(280, "Headphones") },
];
