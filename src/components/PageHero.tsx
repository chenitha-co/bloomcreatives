import type { ReactNode } from "react";
import SiteHeader from "./SiteHeader";

type Props = { kicker: string; title: ReactNode; lead?: string; children?: ReactNode };

export default function PageHero({ kicker, title, lead, children }: Props) {
  return <div className="ph">
    <SiteHeader/>
    <div className="ph-watermark" aria-hidden="true">BLOOM</div>
    <div className="ph-copy">
      <p className="ph-kicker">{kicker}</p>
      <h1>{title}</h1>
      {lead && <p className="ph-lead">{lead}</p>}
      {children}
    </div>
  </div>;
}
