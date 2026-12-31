"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  ["/", "Home"], ["/about", "About us"], ["/services", "Services"], ["/gallery", "Cases"],
  ["/pricing", "Pricing"], ["/store", "Store"], ["/feedback", "Feedback"], ["/contact", "Contact"]
];
const socials = [
  ["Bē", "Behance", "https://www.behance.net/chenithakodithu"],
  ["Up", "Upwork", "https://www.upwork.com/freelancers/~0109ab4d61d2de81b0"],
  ["fi", "Fiverr", "https://www.fiverr.com/s/qbjaReV"]
];

export default function SiteHeader() {
  const path = usePathname().replace(/\/$/, "") || "/";
  return <header className="oh">
    <Link className="oh-logo" href="/" aria-label="BLOOM CREATIVES home">
      <Image src="/assets/Bloom%20White%20Symbol%20Removebg.png" alt="" width={28} height={28} priority/>Bloom
    </Link>
    <nav className="oh-nav" aria-label="Main navigation">
      {links.map(([href, label]) => <Link key={href} href={href} aria-current={path === href ? "page" : undefined}>{label}</Link>)}
    </nav>
    <div className="oh-social">
      {socials.map(([mark, name, href]) => <a key={name} href={href} aria-label={name} target="_blank" rel="noreferrer">{mark}</a>)}
    </div>
  </header>;
}
