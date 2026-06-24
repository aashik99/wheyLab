import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono, Space_Grotesk } from "next/font/google";
import { Navbar } from "@/components/nav/Navbar";
import { Footer } from "@/components/nav/Footer";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const display = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

const mono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#0A0A0A",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL("https://wheylab.com"),
  title: {
    default: "WheyLab — Build Your Shake.",
    template: "%s · WheyLab",
  },
  description:
    "Custom protein nutrition engineered for performance. Build your shake from clean ingredients in minutes.",
  keywords: [
    "protein shake",
    "custom protein",
    "whey isolate",
    "sports nutrition",
    "shake bar",
    "fitness",
  ],
  openGraph: {
    title: "WheyLab — Build Your Shake.",
    description:
      "Custom protein nutrition engineered for performance.",
    type: "website",
    siteName: "WheyLab",
  },
  twitter: { card: "summary_large_image", title: "WheyLab — Build Your Shake." },
  icons: { icon: "/logo-mark.svg" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${display.variable} ${mono.variable}`}>
      <body className="min-h-screen bg-bg text-ink antialiased font-sans">
        <Navbar />
        <main className="pt-20">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
