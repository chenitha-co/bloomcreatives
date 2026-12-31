"use client";

import Link from "next/link";
import { ArrowLeft, ArrowUpRight, LockKeyhole } from "lucide-react";
import { useMemo, useState } from "react";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";

const freeItems = [
  { title: "Event Flyer", category: "Event", theme: "violet", palette: "Violet · Lilac · Soft Pink", cover: "MAKE IT\nAN EVENT", sub: "EVENT FLYER / A4", note: "Editable A4 event flyer layout", url: "https://canva.link/2piuge0hx1jao2c" },
  { title: "Minimal CV", category: "CV", theme: "blue", palette: "Navy · Ice Blue · White", cover: "YOUR NEXT\nCHAPTER", sub: "CV / RESUME / A4", note: "Clean, professional resume layout", url: "https://canva.link/7dmapjsggvc3non" },
  { title: "Project Presentation", category: "Project", theme: "teal", palette: "Teal · Deep Green · Mist", cover: "IDEAS INTO\nIMPACT", sub: "PROJECT DECK / 16:9", note: "Editable presentation for project ideas", url: "https://canva.link/a8xu1w70paz0lua" },
  { title: "Proposal Document", category: "Proposal", theme: "sand", palette: "Sand · Cocoa · Warm Cream", cover: "A CLEARER\nPROPOSAL", sub: "PROPOSAL / A4", note: "Structured proposal document layout", url: "https://canva.link/zn8pkdo6d4ojur2" },
  { title: "Social Media Carousel", category: "Social", theme: "coral", palette: "Coral · Rose · Blush", cover: "SCROLL\nSTOPPING", sub: "SOCIAL CAROUSEL / 5 SLIDES", note: "Five-slide Instagram carousel layout", url: "https://canva.link/q02z2jttcdljmf4" },
  { title: "Invoice Template", category: "Business", theme: "sky", palette: "Sky Blue · Slate · White", cover: "BUSINESS,\nIN ORDER.", sub: "INVOICE / A4", note: "Simple invoice for client projects", url: "https://canva.link/lph4cj8zw86j86o" },
  { title: "Weekly Planner", category: "Planner", theme: "sage", palette: "Sage · Olive · Soft Cream", cover: "MAKE ROOM\nFOR WHAT MATTERS", sub: "WEEKLY PLANNER / A4", note: "Weekly planning and organisation sheet", url: "https://canva.link/35bxsbnrqw4y7or" },
  { title: "Mini Brand Identity Kit", category: "Brand", theme: "gold", palette: "Black · Champagne · Gold", cover: "BUILD A\nBRAND WORLD", sub: "BRAND IDENTITY / 5 SLIDES", note: "A starter kit for visual brand direction", url: "https://canva.link/ji0f94sw2rj989n" }
];
const categories = ["All", "Event", "CV", "Project", "Proposal", "Social", "Business", "Planner", "Brand"];

export default function StorePage() {
  const [category, setCategory] = useState("All");
  const visibleItems = useMemo(() => category === "All" ? freeItems : freeItems.filter(item => item.category === category), [category]);
  return <main className="inner-page store-page">
    <SiteHeader/>
    <section className="section-wrap store-hero">
      <Link className="text-link" href="/"><ArrowLeft size={15}/> BACK HOME</Link>
      <p className="eyebrow">BLOOM CREATIVES — DIGITAL STORE</p>
      <h1>Useful things.<br/><span>Beautifully made.</span></h1>
      <p className="page-lead">Explore thoughtfully designed digital resources and editable Canva templates, each with its own colour direction.</p>
      <a className="store-scroll-link" href="#free-templates">EXPLORE THE COLLECTION <ArrowUpRight size={15}/></a>
    </section>
    <section className="section-wrap store-section" id="free-templates">
      <div className="store-section-heading"><div><p className="eyebrow">01 — TEMPLATE COLLECTION</p><h2>Made to <span>make.</span></h2></div><p>Choose a layout, open it in Canva,<br/>and customise it your way.</p></div>
      <div className="store-categories" aria-label="Filter templates by category">
        {categories.map(item => <button key={item} type="button" className={category === item ? "active" : ""} onClick={() => setCategory(item)}>{item}</button>)}
      </div>
      <div className="template-grid">
        {visibleItems.map((item, index) => <article className="template-card" key={item.title}>
          <a className={`template-cover ${item.theme}`} href={item.url} target="_blank" rel="noreferrer" aria-label={`Open ${item.title} in Canva`}>
            <span className="cover-brand">BLOOM CREATIVES <i> / DIGITAL TEMPLATE</i></span>
            <strong>{item.cover.split("\n").map((line, i) => <span key={i}>{line}</span>)}</strong>
            <span className="cover-bottom"><span>{item.sub}</span><span>EDIT IN CANVA ↗</span></span>
          </a>
          <div className="template-meta"><div><span>{item.category} TEMPLATE</span><h3>{item.title}</h3><p>{item.note}</p></div><span>0{index + 1}</span></div>
          <div className="template-palette"><span className={`palette-dots ${item.theme}`} aria-hidden="true"><i/><i/><i/><i/></span><span>{item.palette}</span></div>
          <a className="template-open" href={item.url} target="_blank" rel="noreferrer">OPEN TEMPLATE <ArrowUpRight size={15}/></a>
        </article>)}
      </div>
      <p className="price-note">Templates open in Canva. Sign in to Canva to edit and save your own copy.</p>
    </section>
    <section className="section-wrap store-section premium-section" id="premium-templates">
      <div className="store-section-heading"><div><p className="eyebrow">02 — EXCLUSIVE COLLECTION</p><h2>Premium <span>templates.</span></h2></div><p>More considered layouts<br/>for your next big idea.</p></div>
      <article className="premium-card">
        <div className="premium-art"><div className="premium-art-inner"><span>BLOOM / DIGITAL</span><strong>PROPOSAL<br/><i>TEMPLATE</i></strong><small>MAKE YOUR NEXT IDEA CLEAR.</small></div></div>
        <div className="premium-copy"><p className="eyebrow">PREMIUM DIGITAL TEMPLATE</p><h3>Creative Proposal<br/><span>Canva Template.</span></h3><p>A polished proposal template designed to help present your ideas with clarity and confidence. Opens in Canva.</p><div className="premium-access"><span><LockKeyhole size={14}/> PREMIUM ACCESS</span><a href="https://canva.link/urp4bv3dgsulfxj" target="_blank" rel="noreferrer">VIEW TEMPLATE <ArrowUpRight size={16}/></a></div><p className="price-note">This is a premium template, not a free download. Price and purchase details are provided through the template access page.</p></div>
      </article>
    </section>
    <SiteFooter/>
  </main>;
}
