"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import "./site-header.css";

const homeLinks = [["#top", "Home"], ["#about", "About us"], ["#services", "Services"], ["/gallery", "Cases"], ["/contact", "Contact"]];
const pageLinks = [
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
  const home = path === "/";
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 16);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  return <header className={`gnav${home ? " gnav-home" : ""}${scrolled ? " is-scrolled" : ""}`}>
    <Link className="gnav-logo" href="/" aria-label="BLOOM CREATIVES home">
      <Image src="/assets/Bloom%20White%20Symbol%20Removebg.png" alt="" width={28} height={28} priority/>Bloom
    </Link>
    <nav className="gnav-links" aria-label="Main navigation">
      {(home ? homeLinks : pageLinks).map(([href, label]) => {
        const current = home ? href === "#top" : path === href;
        return href.startsWith("#")
          ? <a key={href} href={href} aria-current={current ? "page" : undefined}>{label}</a>
          : <Link key={href} href={href} aria-current={current ? "page" : undefined}>{label}</Link>;
      })}
    </nav>
    <div className="gnav-social">
      {socials.map(([mark, name, href]) => <a key={name} href={href} aria-label={name} target="_blank" rel="noreferrer">{mark}</a>)}
    </div>
  </header>;
}
