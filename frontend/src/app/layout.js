import { Lato, Playfair_Display } from "next/font/google";
import Providers from "@/components/Providers";
import Chrome from "@/components/Chrome";
import "@/styles/global.css";

const lato = Lato({
  subsets: ["latin"],
  // Google Fonts serves Lato in 400/700 only; the original @import asked for
  // 500/600 too and browsers synthesize those, exactly as they do here.
  weight: ["400", "700"],
  variable: "--font-lato",
  display: "swap"
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["500", "600"],
  variable: "--font-playfair",
  display: "swap"
});

export const metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"),
  title: {
    default: "Nami's Collection",
    template: "%s | Nami's Collection"
  },
  description: "Thoughtfully curated women's fashion for timeless, confident style. Shop Eastern, Western, formal, summer and modest wear with nationwide delivery across Pakistan.",
  openGraph: {
    type: "website",
    siteName: "Nami's Collection",
    title: "Nami's Collection",
    description: "Thoughtfully curated women's fashion for timeless, confident style.",
    images: [{ url: "/images/rose-maxi.png", alt: "Nami's Collection" }]
  }
};

export const viewport = {
  themeColor: "#FAF7F2"
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${lato.variable} ${playfair.variable}`}>
      <body>
        <Providers>
          <Chrome>{children}</Chrome>
        </Providers>
      </body>
    </html>
  );
}
