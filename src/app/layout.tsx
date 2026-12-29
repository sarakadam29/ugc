import type { Metadata } from "next";
import { DM_Sans, Lilita_One } from "next/font/google";
import "./globals.css";
import { SITE_CONFIG } from "@/data/portfolioConfig";

const lilitaOne = Lilita_One({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-serif",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: `${SITE_CONFIG.fullName} — ${SITE_CONFIG.role}`,
  description:
    "Sara is an AI & Tech UGC Creator turning innovative AI tools, apps, and software into aesthetic, relatable short-form content brands and audiences actually want to watch.",
  keywords: [
    "AI UGC Creator",
    "Tech UGC Creator",
    "SaaS UGC",
    "App Demo Creator",
    "Instagram Reels Creator",
    "Sara UGC",
    "Short-form tech content",
  ],
  authors: [{ name: SITE_CONFIG.fullName }],
  openGraph: {
    title: `${SITE_CONFIG.fullName} — ${SITE_CONFIG.role}`,
    description:
      "I turn innovative technology into content people actually want to watch. Explore Sara's interactive Reels portfolio, services, and collaboration process.",
    type: "website",
    siteName: `${SITE_CONFIG.brandName} ♡`,
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE_CONFIG.fullName} — ${SITE_CONFIG.role}`,
    description:
      "Aesthetic, engaging AI & Tech UGC crafted for startups, SaaS brands, and app developers.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${lilitaOne.variable} ${dmSans.variable}`}>
      <body className="min-h-screen bg-cream text-ink font-sans antialiased">
        {children}
      </body>
    </html>
  );
}
