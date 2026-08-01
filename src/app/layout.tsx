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
  title: "Shalima Ceremony • Adan & Furqan",
  description:
    "You are cordially invited to celebrate the Shalima Ceremony of Adan Asim and Furqan Ahmed Khan.",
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
      "Celebrating the union of Adan Asim & Furqan Ahmed Khan • January 7, 2027",
    type: "website",
  },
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