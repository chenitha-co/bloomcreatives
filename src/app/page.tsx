import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import { ArrowUpRight, ChevronDown, Film, Fingerprint, Globe, Megaphone, PenTool, Target } from "lucide-react";
import HomeMotion from "./HomeMotion";
import s from "./home.module.css";
import "@fontsource/inter-tight/400.css";
import "@fontsource/inter-tight/500.css";
import "@fontsource/inter-tight/600.css";

/* Position in the reference design's pixels, relative to its section. */
const at = (x: number, y: number, w?: number, h?: number) =>
  ({ "--x": x, "--y": y, "--w": w, "--h": h }) as CSSProperties;

const portrait = "/assets/chenitha-cutout.webp";
const thumbs = ["The Weeknd Design 03.webp", "Travis Scott Design 05.png", "Billie Eilish 04.webp"];
const socials = [
  ["Bē", "Behance", "https://www.behance.net/chenithakodithu"],
  ["Up", "Upwork", "https://www.upwork.com/freelancers/~0109ab4d61d2de81b0"],
  ["fi", "Fiverr", "https://www.fiverr.com/s/qbjaReV"]
];
const skills = [[Fingerprint, "Identity"], [Target, "Strategy"], [PenTool, "Graphics"], [Globe, "Web"], [Film, "Motion"], [Megaphone, "Social"]] as const;
const services = [
  { a: "Visual", b: "identity", text: "We design visual systems that feel right, stand out, and stay relevant over time", tone: "cream", x: 13, y: 539 },
  { a: "Brand", b: "strategy", text: "We define your brand’s direction, positioning, and strategy to help you stand out and grow", tone: "orange", x: 167.5, y: 539 },
  { a: "Creative", b: "direction", text: "Shaping the tone, message, and overall feel of your brand across every touchpoint", tone: "cream", x: 475.5, y: 539 },
  { a: "Web", b: "design", text: "Designing high-performing digital experiences that convert and engage users", tone: "cream", x: 321, y: 709 },
  { a: "Motion &", b: "content", text: "From motion design to content — we create visuals that capture attention and tell your story", tone: "orange", x: 475.5, y: 709 }
];

function Arrow() {
  return <span className={s.arrow}><ArrowUpRight aria-hidden="true" /></span>;
}

function Words({ text, accent }: { text: string; accent?: boolean }) {
  return <>{text.split(" ").map((word, i) => (
    <span key={i}><span data-word className={accent ? s.accent : s.word}>{word}</span>{" "}</span>
  ))}</>;
}

function Avatars({ more }: { more?: string }) {
  return (
    <span className={s.avatars}>
      {thumbs.map((file) => <span key={file}><Image src={`/assets/posters/${file}`} alt="" fill sizes="48px" /></span>)}
      {more && <b>{more}</b>}
    </span>
  );
}

export default function Home() {
  return (
    <HomeMotion className={s.page}>
      <div className={s.backdrop} aria-hidden="true">
        <Image data-parallax="6" src={portrait} alt="" fill sizes="100vw" />
      </div>

      <div className={s.frame} data-frame>
        <section className={s.hero} id="top" data-hero>
          <div className={s.watermark} data-depth="-18" aria-hidden="true">BLOOM</div>
          <div className={s.heroPortrait} data-depth="14">
            <div data-portrait><Image src={portrait} alt="Chenitha Kodithuwakku, founder of Bloom Creatives" fill priority sizes="(max-width: 900px) 100vw, 50vw" /></div>
          </div>

          <Link className={`${s.abs} ${s.logo}`} style={at(13, 19)} href="/" data-intro>
            <Image src="/assets/Bloom%20White%20Symbol%20Removebg.png" alt="" width={32} height={32} />Bloom
          </Link>
          <nav className={`${s.abs} ${s.nav}`} style={at(218, 12, 223, 27)} aria-label="Main navigation" data-intro>
            <a className={s.navActive} href="#top">Home</a><a href="#about">About us</a><a href="#services">Services</a>
            <Link href="/gallery">Cases</Link><Link href="/contact">Contact</Link>
          </nav>
          <div className={`${s.abs} ${s.socials}`} style={at(557, 15)} data-intro>
            {socials.map(([mark, name, href]) => <a key={name} href={href} aria-label={name} target="_blank" rel="noreferrer">{mark}</a>)}
          </div>

          <span className={`${s.abs} ${s.kicker}`} style={at(20, 70)} data-intro>Creative<br />Agency</span>
          <h1 className={`${s.abs} ${s.title}`} style={at(13, 63)}>
            <span className={s.mask}><span data-line className={s.indent}>Build brands</span></span>
            <span className={s.mask}><span data-line>that stand out</span></span>
          </h1>
          <p className={`${s.abs} ${s.heroText}`} style={at(13, 128, 205)} data-intro>We help brands stand out, connect with the right audience, and grow through smart design and marketing.</p>
          <Link className={`${s.abs} ${s.pill} ${s.outline}`} style={at(13, 154, 84, 22)} href="/contact" data-intro>Start a project <Arrow /></Link>

          <div className={`${s.abs} ${s.proof}`} style={at(526, 63)} data-intro>
            <Avatars /><span>Selected work<br />now on Behance</span>
          </div>

          <article className={`${s.abs} ${s.stat} ${s.cream}`} style={at(13, 222, 100, 84)} data-intro>
            <strong><span data-count="10">10</span>+</strong><b>Poster designs</b><p>Delivering real value through strategy, design and execution</p>
          </article>
          <article className={`${s.abs} ${s.stat} ${s.glass}`} style={at(118, 222, 100, 84)} data-intro>
            <strong><span data-count="100">100</span>%</strong><b>Tailored direction</b><p>Every detail shaped around your brand and audience</p>
          </article>

          <aside className={`${s.abs} ${s.profile}`} style={at(526, 115, 101, 191)} data-intro data-depth="-8">
            <div className={s.profileTop}>
              <Image src="/assets/Bloom%20White%20Symbol%20Removebg.png" alt="" width={24} height={24} />
              <span><i /> Available for new projects</span>
            </div>
            <div className={s.profilePhoto}><Image src={portrait} alt="Chenitha Kodithuwakku" fill sizes="200px" /></div>
            <a href="mailto:bloom.creativesss@gmail.com">bloom.creativesss<wbr />@gmail.com</a>
            <b>Creative Director</b>
            <p>Helping brands grow through design &amp; strategy</p>
            <Link className={`${s.pill} ${s.solid}`} href="/contact">Get Started <Arrow /></Link>
          </aside>
        </section>

        <div className={s.dark}>
          <span className={`${s.abs} ${s.tag}`} style={at(13, 33)} id="about"><ChevronDown aria-hidden="true" /> About us</span>
          <span className={`${s.abs} ${s.miniLogo}`} style={at(593, 31)}>
            <Image src="/assets/Bloom%20White%20Symbol%20Removebg.png" alt="" width={20} height={20} />Bloom
          </span>
          <h2 className={`${s.abs} ${s.aboutTitle}`} style={at(13, 61, 340)} data-words>
            <span className={s.indentBig}><Words text="We build brands" /><Words text="that" accent /></span>
            <span><Words text="grow and stand out" accent /></span>
          </h2>

          <div className={`${s.abs} ${s.photo}`} style={at(13, 135, 249, 299)} data-reveal>
            <div data-parallax="4"><Image src={portrait} alt="Chenitha Kodithuwakku" fill sizes="(max-width: 900px) 100vw, 480px" /></div>
          </div>
          <p className={`${s.abs} ${s.lead}`} style={at(320, 134, 307)} data-reveal>We bring together design and strategy to create brands that feel right and perform even better. Every decision we make is focused on growth, clarity, and long-term impact.</p>
          <p className={`${s.abs} ${s.small}`} style={at(320, 196, 170)} data-reveal>A studio focused on real results, not just visuals — building brands that perform, grow, and stand out in a competitive market.</p>
          <div className={`${s.abs}`} style={at(551, 190)} data-reveal><Avatars more="10+" /></div>

          <article className={`${s.abs} ${s.partners}`} style={at(320, 268, 150, 166)} data-reveal>
            <strong><span data-count="6">6</span>+</strong><b>Core skills</b><p>What we bring for long-term growth</p>
            <ul>{skills.map(([Icon, label]) => <li key={label}><Icon aria-hidden="true" />{label}</li>)}</ul>
            <Link className={`${s.pill} ${s.solid}`} href="/contact">Get Started <Arrow /></Link>
          </article>
          <Link className={`${s.abs} ${s.work}`} style={at(475.5, 268, 150.5, 166)} href="/gallery" data-reveal="0.15">
            <Image data-parallax="5" src="/assets/posters/Travis Scott Design 05.png" alt="Travis Scott poster design" fill sizes="(max-width: 900px) 100vw, 300px" />
            <span><strong><span data-count="10">10</span>+</strong><b>Selected designs</b><small>From idea to final execution</small></span>
          </Link>

          <span className={`${s.abs} ${s.tag}`} style={at(13, 468)} id="services"><ChevronDown aria-hidden="true" /> Services</span>
          <h2 className={`${s.abs} ${s.serviceTitle}`} style={at(300, 465, 327)} data-words>
            <span><Words text="How we build" accent /><Words text="high-" /></span>
            <span className={s.shift}><Words text="performing brands" /></span>
          </h2>

          {services.map((item, i) => (
            <Link key={item.a} className={`${s.abs} ${s.card} ${s[item.tone]}`} style={at(item.x, item.y, 150.5, 166)} href="/services" data-reveal={(i % 3) * 0.12}>
              <h3>{item.a}<br />{item.b}</h3><Arrow /><p>{item.text}</p>
            </Link>
          ))}

          <p className={`${s.abs} ${s.aside}`} style={at(371, 612)} data-reveal>You don’t need<br />everything —<br />just what works</p>
          <p className={`${s.abs} ${s.small} ${s.justify}`} style={at(13, 815, 164)} data-reveal>We don’t offer a fixed set of services — we combine the right tools to solve your specific goals. From strategy to execution, everything we do is focused on growth, clarity, and real results.</p>
          <Link className={`${s.abs} ${s.pill} ${s.outline}`} style={at(13, 853, 84, 22)} href="/gallery" data-reveal>View our work <Arrow /></Link>
        </div>
      </div>

      <footer className={s.footer}>
        <span>© {new Date().getFullYear()} BLOOM CREATIVES</span>
        <Link href="/pricing">Pricing</Link><Link href="/store">Digital Store</Link><Link href="/feedback">Feedback</Link>
      </footer>
    </HomeMotion>
  );
}
