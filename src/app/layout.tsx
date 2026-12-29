import type { Metadata } from "next";
import { Geist, Geist_Mono, Instrument_Serif } from "next/font/google";
import { PRODUCTION_ORIGIN } from "@/lib/site";
import { JsonLd } from "@/components/house/answers";
import "./globals.css";

/** Who the house is, said the same way everywhere. */
const HOUSE = {
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "Organization", "@id": `${PRODUCTION_ORIGIN}/#house`, name: "MADE SAiNT", url: PRODUCTION_ORIGIN, logo: `${PRODUCTION_ORIGIN}/og.png`, slogan: "Once sinner. Made Saint.", founder: { "@type": "Person", name: "Jean Bobo" }, description: "MADE SAiNT is a made-to-order clothing and footwear house with a virtual tailor and wardrobe stylist.", knowsAbout: ["made-to-measure clothing", "virtual tailoring", "wardrobe styling", "made-to-order footwear"] },
    { "@type": "WebSite", "@id": `${PRODUCTION_ORIGIN}/#site`, name: "MADE SAiNT", url: PRODUCTION_ORIGIN, publisher: { "@id": `${PRODUCTION_ORIGIN}/#house` } },
  ],
};

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const instrument = Instrument_Serif({
  variable: "--font-instrument",
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.SITE_URL || PRODUCTION_ORIGIN),
  title: {
    default: "MADE SAiNT",
    template: "%s · MADE SAiNT",
  },
  description:
    "MADE SAiNT is a made-to-order clothing and footwear house with a virtual tailor and wardrobe stylist.",
  openGraph: {
    title: "MADE SAiNT",
    description: "Once sinner. Made Saint. Clothing and footwear, made to order.",
    images: [{ url: "/og.png", width: 1200, height: 630, alt: "MADE SAiNT" }],
  },
  robots: { index: true, follow: true, "max-image-preview": "large" },
  twitter: {
    card: "summary_large_image",
    images: ["/og.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    // The font rule is set on <html>, so the variables it reads have to be there too.
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable} ${instrument.variable}`}>
      <body className="antialiased">
        {children}
        <JsonLd data={HOUSE} />
      </body>
    </html>
  );
}
