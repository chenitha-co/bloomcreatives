import type { Metadata, Viewport } from "next";
import "./globals.css";
import ScrollEffects from "@/components/ScrollEffects";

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
    icon: "/assets/favicon-large.svg",
    shortcut: "/assets/favicon-large.svg"
  },
  openGraph: {
    title: "BLOOM CREATIVES",
    description: "Designing the next visual era.",
    type: "website",
    url: "/",
    siteName: "BLOOM CREATIVES",
    images: [{ url: "/assets/Orginal Logo Symbol 04.png", alt: "BLOOM CREATIVES" }]
  },
  twitter: {
    card: "summary_large_image",
    title: "BLOOM CREATIVES",
    description: "Designing the next visual era.",
    images: ["/assets/Orginal Logo Symbol 04.png"]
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
