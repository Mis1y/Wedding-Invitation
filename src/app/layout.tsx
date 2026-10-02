import type { Metadata } from "next";
import { Cormorant_Garamond, Inter } from "next/font/google";
import "./globals.css";
import ClarityAnalytics from "@/components/ClarityAnalytics";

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
  title: "Adan & Furqan's Wedding",
  description: "You are invited to celebrate our special day",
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
    title: "Adan & Furqan's Wedding",
    description: "You are invited to celebrate our special day",
    url: "https://shalima-invitation.vercel.app",
    type: "website",
    siteName: "Adan & Furqan — Shalima 2027",
    locale: "en_US",
    images: [
      {
        url: "https://shalima-invitation.vercel.app/assets/og-image.png",
        width: 1200,
        height: 630,
        alt: "Adan & Furqan's Wedding Invitation",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Adan & Furqan's Wedding",
    description: "You are invited to celebrate our special day",
    images: ["https://shalima-invitation.vercel.app/assets/og-image.png"],
  },
  metadataBase: new URL("https://shalima-invitation.vercel.app"),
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
        <ClarityAnalytics />
        {children}
      </body>
    </html>
  );
}