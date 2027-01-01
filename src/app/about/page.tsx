import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import PageHero from "@/components/PageHero";
import SiteFooter from "@/components/SiteFooter";

export const metadata = { title: "About the Designer", description: "Meet Chenitha Kodithuwakku, the designer behind BLOOM CREATIVES. Explore graphic design, web development and UI/UX work." };

export default function AboutPage() {
  return <main className="inner-page ot">
    <PageHero kicker="ABOUT THE STUDIO" title={<>Meet the<br/><span>designer.</span></>}/>
    <section className="inner-hero section-wrap">
      <div className="about-layout"><div className="about-portrait"><Image src="/assets/about-portrait.jpg" unoptimized alt="Person using a phone beside the BLOOM logo" fill sizes="(max-width: 700px) 100vw, 42vw"/></div><div className="about-copy"><p className="eyebrow">CHENITHA KODITHUWAKKU</p><h2>Independent Graphic Designer<br/>& Web Designer.</h2><p>I’m Chenitha, the creative mind behind BLOOM CREATIVES. I work across graphic design, visual identity and digital experiences, turning ideas into clear and memorable visuals.</p><p>My interests span graphic design, web development and UI/UX — bringing visual thinking and practical digital skills together.</p><Link className="text-link" href="/gallery">EXPLORE MY WORK <ArrowUpRight size={16}/></Link></div></div>
    </section>
    <SiteFooter/>
  </main>;
}
