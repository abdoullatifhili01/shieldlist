import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "ShieldList — Never Lose a Listing Again",
  description:
    "The compliance monitor that scans your Etsy & Shopify listings against the latest policies, flags risks before they become suspensions, and helps you sleep at night. Join 5.6M sellers who need this.",
  keywords: [
    "Etsy compliance",
    "Shopify compliance",
    "listing monitor",
    "suspension prevention",
    "Etsy seller tool",
    "Shopify seller tool",
    "e-commerce compliance",
    "listing protection",
  ],
  authors: [{ name: "ShieldList" }],
  openGraph: {
    title: "ShieldList — Never Lose a Listing Again",
    description:
      "AI-powered compliance monitoring for Etsy & Shopify sellers. Scan, detect, and fix policy violations before you get suspended.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "ShieldList — Never Lose a Listing Again",
    description:
      "AI-powered compliance monitoring for Etsy & Shopify sellers.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-background text-foreground`}
      >
        {children}
        <Toaster />
      </body>
    </html>
  );
}