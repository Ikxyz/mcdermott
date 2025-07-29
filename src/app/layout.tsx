import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/sonner";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "McDermott Investor Platform",
  description: "Comprehensive investment platform for McDermott International Limited - Discover investment opportunities, track your portfolio, and access company information.",
  keywords: ["McDermott", "Investment", "Energy", "Offshore", "Onshore", "ROI", "Portfolio"],
  authors: [{ name: "McDermott International Limited" }],
  openGraph: {
    title: "McDermott Investor Platform",
    description: "Comprehensive investment platform for McDermott International Limited",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
        <Toaster />
      </body>
    </html>
  );
}
