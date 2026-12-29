import { Link } from "react-router-dom";
import { ArrowRight, Rocket } from "lucide-react";
import ProjectCard from "./ProjectCard";
import ProjectScene from "./ProjectScene";
import { projects } from "../data/projects";

export default function Portfolio({ onOpenEnquiry, isPage = false }) {
  const Heading = isPage ? "h1" : "h2";

  return (
    <section id="portfolio" className="container-x py-8">
      <div className="relative isolate overflow-hidden rounded-2xl border border-brand-blue/40 bg-gradient-to-br from-navy via-navy-card to-[#0a2d8f] p-4 sm:p-6">
        <ProjectScene type="construction" className="right-0 top-0 -z-10 h-56 w-full sm:w-2/3 lg:w-1/2" />

        <p className="flex items-center gap-2 text-xs font-medium"><span className="h-1 w-5 rounded bg-brand-orange" /> Our Work</p>
        <Heading className="mt-1 text-2xl font-bold sm:text-3xl">Featured <span className="text-brand-orange">Projects</span></Heading>
        <p className="mt-1 max-w-xs text-sm text-soft">A look at the ERP solutions we have developed.</p>

        <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-[1fr_1fr_0.75fr]">
          {projects.map((p) => <ProjectCard key={p.id} project={p} />)}

          <aside className="card-glow relative flex flex-col items-start justify-center overflow-hidden p-5 md:col-span-2 lg:col-span-1">
            <Rocket size={90} className="absolute right-3 top-3 text-brand-orange/20" aria-hidden="true" />
            <span className="rounded-full bg-brand-orange px-3 py-1 text-xs font-semibold">Let's Build Together</span>
            <p className="mt-3 text-lg font-bold">Have an idea?<br />Let's build it Together.</p>
            <p className="mt-2 text-sm text-soft">Discuss your project with us and turn your vision into reality.</p>
            <button className="btn-orange mt-4" onClick={() => onOpenEnquiry("talk")}>Contact Us <ArrowRight size={14} /></button>
            {!isPage && <Link to="/portfolio" className="mt-3 text-xs font-semibold text-brand-orange">View All Projects →</Link>}
          </aside>
        </div>
      </div>
    </section>
  );
}