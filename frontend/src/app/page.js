import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Truck, RefreshCcw, ShieldCheck } from "lucide-react";
import { products } from "@/data/products";
import NewsletterForm from "@/components/NewsletterForm";

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="hero-content">
          <p className="eyebrow">THE NEW COLLECTION</p>
          <h1>Elegance in<br />Every Detail.</h1>
          <p>Discover timeless styles, thoughtfully curated for you.</p>
          <Link className="button primary" href="/shop">Shop Now <ArrowRight size={17} /></Link>
        </div>
      </section>
      <section className="section">
        <div className="section-heading"><div><p className="eyebrow">CURATED FOR YOU</p><h2>Featured Collections</h2></div><Link href="/shop">View all <ArrowRight size={16} /></Link></div>
        <div className="category-grid">
          {[["Eastern Wear", "https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?auto=format&fit=crop&w=700&q=85"], ["Western Wear", "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=700&q=85"], ["Summer Collection", "https://images.unsplash.com/photo-1525507119028-ed4c629a60a3?auto=format&fit=crop&w=700&q=85"]].map(([name, image]) =>
            <Link className="category-card" href="/shop" key={name}><Image src={image} alt={name} width={700} height={900} sizes="(max-width: 620px) 100vw, 400px" /><div><span>{name}</span><ArrowRight size={18} /></div></Link>)}
        </div>
      </section>
      <section className="section soft-section">
        <div className="section-heading"><div><p className="eyebrow">JUST ARRIVED</p><h2>New Arrivals</h2></div></div>
        <div className="product-grid">{products.slice(0, 4).map(p => <article className="product-card" key={p.id}><Link href={`/product/${p.id}`} className="product-image"><Image src={p.image} alt={p.name} width={900} height={1200} sizes="(max-width: 620px) 50vw, 300px" /><span>New</span></Link><p>{p.category}</p><Link href={`/product/${p.id}`}><h3>{p.name}</h3></Link><div className="product-bottom"><strong>PKR {p.price.toLocaleString()}</strong><Link href={`/product/${p.id}`}>View Details</Link></div></article>)}</div>
      </section>
      <section className="modest-section">
        <div className="modest-copy"><p className="eyebrow">THOUGHTFULLY MODEST</p><h2>Modest dressing,<br />beautifully considered.</h2><p>Full-coverage, flowing maxi dresses and Dubai-inspired abayas with graceful silhouettes and considered details.</p><Link className="button primary" href="/shop?category=Modest%20Wear">Explore Modest Wear <ArrowRight size={17} /></Link></div>
        <Link className="modest-editorial" href="/shop?category=Modest%20Wear">
          <Image src="/images/modest-wear-editorial.png" alt="Two women wearing full-coverage modest outfits and hijabs" width={1200} height={1500} sizes="(max-width: 620px) 100vw, 600px" />
          <span>Explore the modest edit <ArrowRight size={16} /></span>
        </Link>
      </section>
      <section className="promo"><div><p className="eyebrow">THE OCCASION EDIT</p><h2>Effortless elegance,<br />made unforgettable.</h2><Link className="button light" href="/shop?category=Formal%20Wear">Discover the Edit</Link></div></section>
      <section className="section brand-story">
        <div><p className="eyebrow">ABOUT NAMI'S</p><h2>Clothes for the life<br />you beautifully live.</h2></div>
        <div><p>At Nami's Collection, we believe everyday dressing should feel special. Our thoughtfully selected pieces combine refined silhouettes, soft textures and enduring style.</p><Link href="/about">Our Story <ArrowRight size={16} /></Link></div>
      </section>
      <section className="benefits"><div><Truck /><span><strong>Nationwide Delivery</strong><small>Across Pakistan</small></span></div><div><RefreshCcw /><span><strong>Easy Returns</strong><small>Within 7 days</small></span></div><div><ShieldCheck /><span><strong>Secure Shopping</strong><small>Protected checkout</small></span></div></section>
      <section className="newsletter"><p className="eyebrow">THE NAMI EDIT</p><h2>Stories, style & first access.</h2><NewsletterForm /></section>
    </>
  );
}
