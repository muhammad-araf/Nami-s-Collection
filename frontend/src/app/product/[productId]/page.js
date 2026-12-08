import Link from "next/link";
import Image from "next/image";
import { ArrowLeft } from "lucide-react";
import { products } from "@/data/products";
import AddToCart from "./AddToCart";

export function generateStaticParams() {
  return products.map((p) => ({ productId: String(p.id) }));
}

export async function generateMetadata({ params }) {
  const { productId } = await params;
  const product = products.find((item) => item.id === Number(productId));
  if (!product) return { title: "Product" };
  return {
    title: product.name,
    description: product.description || `${product.name} — ${product.category} from Nami's Collection. PKR ${product.price.toLocaleString()}. Complimentary delivery, easy 7-day returns.`,
    openGraph: {
      title: `${product.name} | Nami's Collection`,
      description: product.description || `${product.category} — PKR ${product.price.toLocaleString()}`,
      images: [{ url: product.image, alt: product.name }]
    }
  };
}

export default async function ProductDetailPage({ params }) {
  const { productId } = await params;
  const product = products.find((item) => item.id === Number(productId));

  if (!product) {
    return <main className="empty-state"><h1>We couldn't find that piece.</h1><Link className="button primary" href="/shop">Back to Shop</Link></main>;
  }

  return (
    <main className="detail-page">
      <div className="detail-breadcrumb"><Link href="/shop"><ArrowLeft size={16} /> Back to collection</Link></div>
      <section className="detail-layout">
        <div className="detail-image"><Image src={product.image} alt={product.name} width={900} height={1200} sizes="(max-width: 620px) 100vw, 600px" priority /></div>
        <div className="detail-info">
          <p className="eyebrow">{product.category}</p>
          <h1>{product.name}</h1>
          <strong className="detail-price">PKR {product.price.toLocaleString()}</strong>
          <p className="detail-description">{product.description || "Thoughtfully selected for effortless, everyday elegance. Made with beautiful details and a comfortable fit, this piece brings a refined touch to your wardrobe."}</p>
          <p className="detail-note">Complimentary delivery on your order. Easy returns within 7 days.</p>
          <AddToCart product={product} />
          <Link className="continue-shopping" href="/shop">Continue browsing</Link>
        </div>
      </section>
    </main>
  );
}
