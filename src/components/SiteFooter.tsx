"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export default function SiteFooter() {
  return <footer className="footer section-wrap">
    <p className="eyebrow">HAVE A PROJECT, COLLABORATION OR CREATIVE IDEA?</p>
    <h2>Let&apos;s make <span>something.</span></h2>
    <p className="footer-copy">Have a project, collaboration or creative idea? Tell me a little about it. Let&apos;s bring it to life with thoughtful design.</p>
    <Link className="footer-cta" href="/contact">CONTACT US <ArrowUpRight size={18}/></Link>
    <div className="footer-bottom">
      <span>© {new Date().getFullYear()} BLOOM CREATIVES</span>
      <div><Link href="https://www.behance.net/chenithakodithu" target="_blank" rel="noreferrer">BEHANCE</Link><Link href="https://www.upwork.com/freelancers/~0109ab4d61d2de81b0" target="_blank" rel="noreferrer">UPWORK</Link><Link href="https://www.fiverr.com/s/qbjaReV" target="_blank" rel="noreferrer">FIVERR</Link></div>
      <span>DESIGNED WITH INTENTION.</span>
    </div>
  </footer>;
}
