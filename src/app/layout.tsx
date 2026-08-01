import type { Metadata } from "next";
import { Cormorant_Garamond, Inter } from "next/font/google";
import "./globals.css";

const cormorantGaramond = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Shalima Ceremony • Adan & Furqan | January 7, 2027",
  description:
    "You are cordially invited to celebrate the Shalima Ceremony of Adan Asim and Furqan Ahmed Khan — Barat & Walima, January 7-8, 2027, Lahore, Pakistan.",
  keywords: [
    "wedding",
    "invitation",
    "shalima",
    "Adan Asim",
    "Furqan Ahmed Khan",
    "Pakistani wedding",
    "2027",
  ],
  icons: {
    icon: "/icon.svg",
    shortcut: "/icon.svg",
    apple: "/icon.svg",
  },
  openGraph: {
    title: "Shalima Ceremony • Adan & Furqan",
    description:
      "Celebrating the union of Adan Asim & Furqan Ahmed Khan • January 7, 2027 • Lahore, Pakistan",
    type: "website",
    siteName: "Adan & Furqan — Shalima 2027",
    locale: "en_US",
    url: "https://adanandfurqan.com",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Shalima Ceremony — Adan Asim & Furqan Ahmed Khan, January 7, 2027",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Shalima Ceremony • Adan & Furqan",
    description:
      "You are cordially invited — January 7, 2027, Lahore, Pakistan",
    images: ["/og-image.png"],
  },
  metadataBase: new URL("https://adanandfurqan.com"),
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${cormorantGaramond.variable} ${inter.variable} lenis lenis-smooth h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-background text-foreground">
        {children}
      </body>
    </html>
  );
}