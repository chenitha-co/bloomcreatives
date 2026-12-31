import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";

export const metadata = { title: "About the Designer", description: "Meet Chenitha Kodithuwakku, the designer behind BLOOM CREATIVES. Explore graphic design, web development and UI/UX work." };

export default function AboutPage() {
  return <main className="inner-page">
    <SiteHeader/>
    <section className="inner-hero section-wrap"><Link className="text-link" href="/"><ArrowLeft size={15}/> BACK HOME</Link><p className="eyebrow">ABOUT THE STUDIO</p><h1>Meet the<br/><span>designer.</span></h1>
      <div className="about-layout"><div className="about-portrait"><Image src="/assets/chenitha-portrait.png" alt="Chenitha Kodithuwakku" fill sizes="(max-width: 700px) 100vw, 42vw"/></div><div className="about-copy"><p className="eyebrow">CHENITHA KODITHUWAKKU</p><h2>Independent Graphic Designer<br/>& Web Designer.</h2><p>I’m Chenitha, the creative mind behind BLOOM CREATIVES. I work across graphic design, visual identity and digital experiences, turning ideas into clear and memorable visuals.</p><p>My interests span graphic design, web development and UI/UX — bringing visual thinking and practical digital skills together.</p><Link className="text-link" href="/gallery">EXPLORE MY WORK <ArrowUpRight size={16}/></Link></div></div>
    </section>
    <SiteFooter/>
  </main>;
}
