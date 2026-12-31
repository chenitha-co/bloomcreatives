import FeedbackWall from "@/components/FeedbackWall";
import PageHero from "@/components/PageHero";
import SiteFooter from "@/components/SiteFooter";

export const metadata = { title: "Client Feedback", description: "Read approved client feedback and share your experience with BLOOM CREATIVES." };

export default function FeedbackPage() {
  return <main className="inner-page ot">
    <PageHero kicker="WORDS FROM THE PEOPLE WE WORK WITH" title={<>Good work.<br/><span>Good connections.</span></>} lead="Every project is a collaboration. Read approved client feedback or share your experience with BLOOM CREATIVES."/>
    <section className="section-wrap feedback-page">
      <FeedbackWall/>
    </section>
    <SiteFooter/>
  </main>;
}
