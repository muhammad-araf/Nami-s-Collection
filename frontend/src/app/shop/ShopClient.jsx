"use client";

import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { useRouter, useSearchParams } from "next/navigation";
import { products } from "@/data/products";

export default function ShopClient() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const [category, setCategory] = useState(searchParams.get("category") || "All");
  const [search, setSearch] = useState("");
  const categories = ["All", "Casual Wear", "Eastern Wear", "Western Wear", "Formal Wear", "Summer Collection", "Accessories", "Modest Wear"];
  const selectCategory = (nextCategory) => {
    setCategory(nextCategory);
    if (nextCategory === "All") router.push("/shop", { scroll: false });
    else router.push(`/shop?category=${encodeURIComponent(nextCategory)}`, { scroll: false });
  };
  const filtered = useMemo(() => products.filter(p =>
    (category === "All" || p.category === category) &&
    p.name.toLowerCase().includes(search.toLowerCase())
  ), [category, search]);

  return (
    <main className="shop-page">
      <section className="page-banner"><p className="eyebrow">THE COLLECTION</p><h1>Shop by Style</h1></section>
      <section className="shop-toolbar">
        <div className="category-tabs">{categories.map(c => <button className={category === c ? "active" : ""} key={c} onClick={() => selectCategory(c)}>{c}</button>)}</div>
        <label className="search-box"><Search size={18} /><input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search products" /></label>
      </section>
      <section className="section"><p className="result-count">{filtered.length} pieces</p><div className="product-grid">{filtered.map(p => <article className="product-card" key={p.id}><Link href={`/product/${p.id}`} className="product-image"><Image src={p.image} alt={p.name} width={900} height={1200} sizes="(max-width: 620px) 50vw, 300px" /></Link><p>{p.category}</p><Link href={`/product/${p.id}`}><h3>{p.name}</h3></Link><div className="product-bottom"><strong>PKR {p.price.toLocaleString()}</strong><Link href={`/product/${p.id}`}>View Details</Link></div></article>)}</div></section>
    </main>
  );
}
