import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Plus } from "lucide-react";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";

const services = [
  { number: "01", title: "Brand strategy", detail: "We define a clear direction, positioning and a practical system that gives your brand room to grow." },
  { number: "02", title: "Visual identity", detail: "We create a visual language that gives your brand a clear form — from logo and typography to colour, graphic elements and image direction. Every detail works together to build a recognisable identity." },
  { number: "03", title: "Social media marketing", detail: "We shape consistent social content and campaign visuals that help your brand stay recognisable, relevant and connected to its audience." }
];

export default function Home() {
  return (
    <main className="bloom-editorial">
      <SiteHeader />

      <section className="editorial-hero">
        <div className="editorial-hero-copy">
          <p className="editorial-kicker"><span /> Independent creative studio · Sri Lanka</p>
          <h1>Clarity first.<br/>Then the <em>system.</em></h1>
          <p className="editorial-lead">We build clear visual identities and digital experiences that help ambitious brands move forward.</p>
          <div className="editorial-actions">
            <Link href="/contact" className="editorial-pill editorial-pill-light">Start a project <span><ArrowUpRight size={16}/></span></Link>
            <Link href="/gallery" className="editorial-pill editorial-pill-dark">View our work</Link>
          </div>
        </div>
        <div className="editorial-portrait" aria-label="BLOOM CREATIVES founder portrait">
          <Image src="/assets/chenitha-portrait.png" alt="Creative portrait for BLOOM CREATIVES" fill priority sizes="(max-width: 800px) 90vw, 48vw"/>
        </div>
        <div className="editorial-recognition">
          <div className="editorial-recognition-image">
            <Image src="/assets/chenitha-portrait.png" alt="BLOOM CREATIVES portrait detail" fill sizes="100px"/>
          </div>
          <div className="editorial-recognition-copy"><strong>Recognition</strong><span>Distinctive visual systems built to make brands remembered.</span></div>
          <span className="editorial-recognition-dot">↗</span>
        </div>
        <div className="editorial-hero-stats">
          <article><strong>100%</strong><span>Tailored direction</span><p>Every detail shaped around your brand.</p></article>
          <article><strong>360°</strong><span>Connected thinking</span><p>One clear system across every touchpoint.</p></article>
        </div>
        <div className="editorial-side-note"><span>01 / 03</span><span>Strategy<br/>to identity<br/>to impact.</span></div>
        <div className="editorial-wordmark" aria-hidden="true">BLOOM</div>
      </section>

      <section className="editorial-services" id="services">
        <div className="editorial-section-intro">
          <h2>Clear systems for<br/>brand growth.</h2>
          <p>Strategy, identity, content and digital experiences — connected into one recognisable brand system.</p>
        </div>
        <div className="editorial-service-list">
          {services.map((service, index) => (
            <details className="editorial-service-row" key={service.number} open={index === 1}>
              <summary>
                <span className="editorial-number">[{service.number}]</span>
                <h3>{service.title}</h3>
                <span className="editorial-plus"><Plus size={17}/></span>
              </summary>
              <div className="editorial-service-expanded">
                <p>{service.detail}</p>
                {index === 1 && <Link href="/contact" className="editorial-pill editorial-pill-light">Start a project <span><ArrowUpRight size={16}/></span></Link>}
              </div>
            </details>
          ))}
        </div>
      </section>

      <section className="editorial-statement">
        <p className="editorial-studio-label">BLOOM<br/>CREATIVES</p>
        <h2>We shape brands with clarity and structure into recognition that lasts.</h2>
        <p className="editorial-statement-note">Creative thinking, considered design and consistent execution — built around your next chapter.</p>
        <div className="editorial-metrics">
          <article className="editorial-metric editorial-metric-image">
            <strong>100%</strong><span>Tailored direction</span><p>Every visual decision is made around your brand, not a template.</p>
          </article>
          <article className="editorial-metric editorial-metric-light">
            <strong>50+</strong><span>Creative explorations</span><p>Ideas shaped into distinctive visual outcomes.</p>
          </article>
          <article className="editorial-metric editorial-metric-image editorial-metric-second">
            <strong>360°</strong><span>Connected thinking</span><p>One coherent experience across every touchpoint.</p>
          </article>
        </div>
      </section>

      <section className="editorial-memory">
        <div className="editorial-memory-copy">
          <p className="editorial-kicker">Design with intention</p>
          <h2>Clear brands stay<br/>in memory.</h2>
          <div className="editorial-memory-stats">
            <article><span>Identity focus</span><strong>100%</strong><i/></article>
            <article><span>Creative direction</span><strong>360°</strong><i/></article>
          </div>
        </div>
        <div className="editorial-memory-portrait">
          <Image src="/assets/chenitha-portrait.png" alt="BLOOM CREATIVES portrait" fill sizes="(max-width: 800px) 80vw, 34vw"/>
        </div>
        <div className="editorial-memory-note">
          <p>Strong brands are built through clarity, consistency and thoughtful design. Every element has a purpose, every detail belongs, and every touchpoint works as part of one recognisable system.</p>
          <p>From the first idea to the final execution, we create visual experiences that make brands easier to recognise and remember.</p>
          <Link href="/contact" className="editorial-pill editorial-pill-light">Start a project <span><ArrowUpRight size={16}/></span></Link>
        </div>
        <div className="editorial-memory-word" aria-hidden="true">BLOOM</div>
      </section>

      <SiteFooter />
    </main>
  );
}
