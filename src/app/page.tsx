import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Fingerprint, Globe, Image as ImageIcon, Megaphone, PenTool } from "lucide-react";
import SearchBar from "./SearchBar";
import s from "./home.module.css";
import "@fontsource/montserrat/400.css";
import "@fontsource/montserrat/500.css";
import "@fontsource/montserrat/600.css";
import "@fontsource/montserrat/700.css";
import "@fontsource/poppins/500.css";
import "@fontsource/poppins/600.css";

const chips = [["Branding", "/services"], ["Posters", "/gallery"], ["Design", "/services"], ["Templates", "/store"]];
const strip = [[Fingerprint, "Identity"], [ImageIcon, "Posters"], [Megaphone, "Social"], [Globe, "Web"], [PenTool, "Graphics"]] as const;
const cards = [
  { title: "Web Design", href: "/services", art: "ring" },
  { title: "Branding", href: "/services", art: "blades" },
  { title: "Graphic", href: "/gallery", art: "wave" }
];
const posters = [
  ["Party Poster.webp", "Illumination Inside event poster"],
  ["The Weeknd Design 03.webp", "The Weeknd music poster"],
  ["Centrak Cee 01.webp", "Central Cee music poster"],
  ["Travis Scott Design 05.png", "Travis Scott music poster"]
];

function Art({ kind }: { kind: string }) {
  const id = `g-${kind}`;
  return (
    <svg viewBox="0 0 120 90" aria-hidden="true">
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#cfe0ff" /><stop offset=".35" stopColor="#3b3fd1" />
          <stop offset=".65" stopColor="#8fc7ff" /><stop offset="1" stopColor="#e7b9ef" />
        </linearGradient>
      </defs>
      {kind === "ring" && <g fill="none" stroke={`url(#${id})`} strokeLinecap="round">
        <path strokeWidth="9" opacity=".35" d="M22 44C18 14 55 8 62 34S112 30 108 58 70 92 52 72 26 70 22 44Z" />
        <path strokeWidth="2.5" d="M18 42C16 12 58 4 66 34S116 28 112 60 68 96 50 74 20 72 18 42Z" />
        <path strokeWidth="1.5" d="M28 46C30 24 52 18 58 38S100 38 102 56 74 82 58 66 27 68 28 46Z" />
      </g>}
      {kind === "blades" && <g fill={`url(#${id})`}>
        <path d="M46-8C30 24 24 56 42 58S70 24 74-8Z" />
        <path opacity=".85" d="M70-8C50 30 66 86 86 88S90 30 92-8Z" />
        <path opacity=".9" d="M72 14C92 0 114-6 128 4V56C104 50 82 38 72 14Z" />
      </g>}
      {kind === "wave" && <g fill="none" stroke={`url(#${id})`} strokeLinecap="round">
        <path strokeWidth="16" opacity=".3" d="M20-6C24 30 48 52 70 40S98 40 128 62" />
        <path strokeWidth="3" d="M14-6C16 34 46 62 72 46S100 46 128 74" />
        <path strokeWidth="2" d="M28-6C34 24 50 40 68 32S102 28 128 48" />
        <path strokeWidth="1" d="M22-4C24 28 50 54 72 40S96 36 128 58" />
      </g>}
    </svg>
  );
}

export default function Home() {
  return (
    <main className={s.page}>
      <section className={s.hero}>
        <header className={s.header}>
          <Link className={s.logo} href="/">BLOOM</Link>
          <nav aria-label="Main navigation">
            <Link className={s.active} href="/">Home</Link><Link href="/services">Services</Link>
            <Link href="/pricing">Pricing</Link><Link href="/about">About</Link>
          </nav>
          <div className={s.headerActions}>
            <Link href="/gallery">Gallery</Link><Link href="/contact">Let&apos;s Talk</Link>
          </div>
        </header>
        <h1>Unleash Creativity<br />with Bloom Magic</h1>
        <p className={s.lead}>Transform ideas into stunning brand visuals effortlessly with the<br /> power of thoughtful design.</p>
        <SearchBar />
        <div className={s.chips}>{chips.map(([label, href]) => <Link key={label} href={href}>{label}</Link>)}</div>
        <ul className={s.strip}>{strip.map(([Icon, label]) => <li key={label}><Icon aria-hidden="true" />{label}</li>)}</ul>
      </section>

      <section className={s.talking}>
        <h2>Let Your Design Do the Talking</h2>
        <p>Make a powerful impression with visuals that speak louder<br /> than words, conveying your brand’s story effortlessly.</p>
        <div className={s.cards}>
          {cards.map((card) => (
            <Link key={card.title} className={s.card} href={card.href}>
              <div className={s.art}><Art kind={card.art} /><h3>{card.title}</h3><ArrowRight aria-hidden="true" /></div>
              <p>Make a lasting impression with<br /> visuals that tell your story.</p>
            </Link>
          ))}
        </div>
      </section>

      <section className={s.trends}>
        <h2>Explore the Latest Design Trends</h2>
        <p>Explore the latest design trends, from minimalism to vibrant<br /> and futuristic styles.</p>
        <div className={s.posters}>
          {posters.map(([file, alt]) => (
            <Link key={file} href="/gallery"><Image src={`/assets/posters/${file}`} alt={alt} fill sizes="(max-width: 700px) 50vw, 25vw" /></Link>
          ))}
        </div>
      </section>

      <footer className={s.footer}>
        <span>© {new Date().getFullYear()} BLOOM CREATIVES</span>
        <nav aria-label="Footer navigation">
          <Link href="/store">Digital Store</Link><Link href="/feedback">Feedback</Link><Link href="/contact">Contact</Link>
          <a href="https://www.behance.net/chenithakodithu" target="_blank" rel="noreferrer">Behance</a>
        </nav>
      </footer>
    </main>
  );
}
