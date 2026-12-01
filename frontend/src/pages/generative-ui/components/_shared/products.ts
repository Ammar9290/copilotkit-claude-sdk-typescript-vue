/**
 * Demo product data. The Catalogs and Surfaces pages refer to products "of a
 * tool result" without publishing a product source, so this list is ours.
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
  { id: "kb-01", name: "Mechanical Keyboard", price: 129, imageUrl: swatch(20, "Keyboard") },
  { id: "ms-02", name: "Wireless Mouse", price: 49, imageUrl: swatch(200, "Mouse") },
  { id: "hd-03", name: "Noise-cancelling Headphones", price: 249, imageUrl: swatch(280, "Headphones") },
  { id: "mn-04", name: "4K Monitor", price: 399, imageUrl: swatch(140, "Monitor") },
];
