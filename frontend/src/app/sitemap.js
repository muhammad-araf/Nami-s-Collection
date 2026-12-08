import { products } from "@/data/products";

export default function sitemap() {
  const base = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";
  const staticRoutes = ["", "/shop", "/about", "/contact", "/login", "/signup"].map((path) => ({
    url: `${base}${path}`,
    changeFrequency: path === "" || path === "/shop" ? "weekly" : "monthly",
    priority: path === "" ? 1 : path === "/shop" ? 0.9 : 0.6
  }));
  const productRoutes = products.map((p) => ({
    url: `${base}/product/${p.id}`,
    changeFrequency: "weekly",
    priority: 0.8
  }));
  return [...staticRoutes, ...productRoutes];
}
