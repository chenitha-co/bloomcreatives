import type { Metadata, Viewport } from "next";
import "./globals.css";
import "./theme.css";
import "./fonts.css";
import "@fontsource/inter-tight/400.css";
import "@fontsource/inter-tight/500.css";
import ScrollEffects from "@/components/ScrollEffects";

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export const metadata: Metadata = {
  metadataBase: new URL("https://bloom-creatives.pages.dev"),
  title: {
    default: "BLOOM CREATIVES — Designing the next visual era.",
    template: "%s | BLOOM CREATIVES"
  },
  description: "Independent creative studio crafting thoughtful visual identities, graphic design and digital experiences.",
  applicationName: "BLOOM CREATIVES",
  alternates: { canonical: "/" },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" }
  },
  icons: {
    icon: `${basePath}/assets/favicon-large.svg`,
    shortcut: `${basePath}/assets/favicon-large.svg`
  },
  openGraph: {
    title: "BLOOM CREATIVES",
    description: "Designing the next visual era.",
    type: "website",
    url: "/",
    siteName: "BLOOM CREATIVES",
    images: [{ url: `${basePath}/assets/Orginal Logo Symbol 04.png`, alt: "BLOOM CREATIVES" }]
  },
  twitter: {
    card: "summary_large_image",
    title: "BLOOM CREATIVES",
    description: "Designing the next visual era.",
    images: [`${basePath}/assets/Orginal Logo Symbol 04.png`]
  }
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#000000"
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}<ScrollEffects /></body>
    </html>
  );
}
