import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import "./site-footer.css";

export default function SiteFooter() {
  return <footer className="of">
    <h2>Let&apos;s make <span>something.</span></h2>
    <p>Have a project, collaboration or creative idea? Tell me a little about it.</p>
    <Link className="of-cta" href="/contact">Contact us <i><ArrowUpRight size={18}/></i></Link>
    <div className="of-bottom">
      <span>© {new Date().getFullYear()} BLOOM CREATIVES</span>
      <span><a href="https://www.behance.net/chenithakodithu" target="_blank" rel="noreferrer">Behance</a><a href="https://www.upwork.com/freelancers/~0109ab4d61d2de81b0" target="_blank" rel="noreferrer">Upwork</a><a href="https://www.fiverr.com/s/qbjaReV" target="_blank" rel="noreferrer">Fiverr</a></span>
    </div>
  </footer>;
}
