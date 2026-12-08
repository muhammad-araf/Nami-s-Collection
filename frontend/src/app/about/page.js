import Image from "next/image";

export const metadata = {
  title: "About",
  description: "Born from a love of graceful fashion and thoughtful details, Nami's Collection brings together pieces that move effortlessly through every part of a woman's life.",
  openGraph: {
    title: "About | Nami's Collection",
    description: "Elegance, with intention. Designed for modern women."
  }
};

export default function AboutPage() {
  return (
    <main>
      <section className="page-banner"><p className="eyebrow">OUR STORY</p><h1>Elegance, with intention.</h1></section>
      <section className="about-section"><Image src="https://images.unsplash.com/photo-1558769132-cb1aea458c5e?auto=format&fit=crop&w=1000&q=85" alt="Nami's Collection boutique" width={1000} height={750} sizes="(max-width: 620px) 100vw, 600px" /><div><p className="eyebrow">NAMI'S COLLECTION</p><h2>Designed for modern women.</h2><p>Born from a love of graceful fashion and thoughtful details, Nami's Collection brings together pieces that move effortlessly through every part of a woman's life.</p><p>We focus on timeless cuts, refined palettes and quality fabrics, creating a wardrobe that feels personal, versatile and enduring.</p></div></section>
    </main>
  );
}
