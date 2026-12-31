"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export default function SiteHeader() {
  return <header className="site-header">
    <Link className="brand" href="/" aria-label="BLOOM CREATIVES home">
      <Image src="/assets/Bloom%20White%20Symbol%20Removebg.png" alt="BLOOM CREATIVES" width={42} height={42} priority/>
      <span>BLOOM <i>CREATIVES</i></span>
    </Link>
    <nav className="desktop-nav" aria-label="Main navigation">
      <Link href="/about">About</Link><Link href="/services">Services</Link><Link href="/pricing">Pricing</Link><Link href="/store">Digital Store</Link><Link href="/gallery">Selected work</Link><Link href="/feedback">Feedback</Link><Link href="/contact">Contact</Link>
    </nav>
    <details className="mobile-menu">
      <summary>MENU <span>＋</span></summary>
      <nav aria-label="Mobile navigation">
        <Link href="/about">About</Link><Link href="/services">Services</Link><Link href="/pricing">Pricing</Link><Link href="/store">Digital Store</Link><Link href="/gallery">Selected work</Link><Link href="/feedback">Feedback</Link><Link href="/contact">Contact</Link>
      </nav>
    </details>
    <Link className="header-cta" href="/contact">LET&apos;S CONNECT <ArrowUpRight size={15}/></Link>
  </header>;
}
