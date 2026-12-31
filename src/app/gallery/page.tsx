import Image from "next/image";
import PageHero from "@/components/PageHero";
import SiteFooter from "@/components/SiteFooter";

const projects=[
 {title:"Lewis Hamilton",type:"Motorsport editorial poster",image:"/assets/posters/Lewis Hamilton 07.png"},
 {title:"Billie Eilish",type:"Music campaign artwork",image:"/assets/posters/Billie Eilish 04.webp"},
 {title:"Coffee Poster",type:"Advertising poster design",image:"/assets/posters/Coffee Poster.webp"},
 {title:"Hamburger Promotion",type:"Advertising poster design",image:"/assets/posters/Hamburger Designs 02.png"},
 {title:"Spyre",type:"Brand identity design",image:"/assets/logos/Spyre Identity.jpg"},
 {title:"Tobaco",type:"Visual identity design",image:"/assets/logos/Tobaco Identity.jpg"},
 {title:"The Weeknd",type:"Music poster design",image:"/assets/posters/The Weeknd Design 03.webp"}
];
export default function GalleryPage(){
 return <main className="inner-page ot"><PageHero kicker="A COLLECTION OF SELECTED PROJECTS" title={<>Selected<br/><span>work.</span></>}/>
 <section className="section-wrap gallery-page"><div className="gallery-grid">{projects.map((project,i)=><article className="gallery-card" key={project.title}><div className="gallery-image"><Image src={project.image} alt={project.title} fill sizes="(max-width: 700px) 100vw, 50vw"/></div><div className="work-meta"><div><h2>{project.title}</h2><p>{project.type}</p></div><span>0{i+1}</span></div></article>)}</div></section>
 <SiteFooter/></main>;
}
