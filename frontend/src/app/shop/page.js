import { Suspense } from "react";
import ShopClient from "./ShopClient";

export const metadata = {
  title: "Shop",
  description: "Shop the Nami's Collection: casual, Eastern, Western, formal, summer, accessories and modest wear, thoughtfully curated for timeless, confident style.",
  openGraph: {
    title: "Shop | Nami's Collection",
    description: "Shop the Nami's Collection: casual, Eastern, Western, formal, summer, accessories and modest wear."
  }
};

export default function ShopPage() {
  return (
    <Suspense>
      <ShopClient />
    </Suspense>
  );
}
