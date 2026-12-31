"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import "./site-header.css";

const links = [
  ["/", "Home"], ["/about", "About us"], ["/services", "Services"], ["/gallery", "Cases"],
  ["/pricing", "Pricing"], ["/store", "Store"], ["/feedback", "Feedback"], ["/contact", "Contact"]
];
const socials = [
  ["Bē", "Behance", "https://www.behance.net/chenithakodithu"],
  ["Up", "Upwork", "https://www.upwork.com/freelancers/~0109ab4d61d2de81b0"],
  ["fi", "Fiverr", "https://www.fiverr.com/s/qbjaReV"]
];

/* Floating glass navigation bar. It stays on screen while the page scrolls. */
export default function SiteHeader() {
  const path = usePathname().replace(/\/$/, "") || "/";
  const [scrolled, setScrolled] = useState(false);
  const nav = useRef<HTMLElement>(null);

  // On narrow screens the menu scrolls sideways; keep the current page in view.
  useEffect(() => {
    const menu = nav.current;
    const active = menu?.querySelector<HTMLElement>("[aria-current]");
    if (menu && active) menu.scrollLeft = active.offsetLeft - (menu.clientWidth - active.offsetWidth) / 2;
  }, [path]);

  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 16);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  return <header className={`gnav${scrolled ? " is-scrolled" : ""}`}>
    <Link className="gnav-logo" href="/" aria-label="BLOOM CREATIVES home">
      <Image src="/assets/Bloom%20White%20Symbol%20Removebg.png" alt="" width={28} height={28} priority/>Bloom
    </Link>
    <nav ref={nav} className="gnav-links" aria-label="Main navigation">
      {links.map(([href, label]) => <Link key={href} href={href} aria-current={path === href ? "page" : undefined}>{label}</Link>)}
    </nav>
    <div className="gnav-social">
      {socials.map(([mark, name, href]) => <a key={name} href={href} aria-label={name} target="_blank" rel="noreferrer">{mark}</a>)}
    </div>
  </header>;
}
