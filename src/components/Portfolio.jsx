import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Rocket } from "lucide-react";
import ProjectCard from "./ProjectCard";
import { projects, projectFilters } from "../data/projects";

export default function Portfolio({ onOpenEnquiry, isPage = false }) {
  const [filter, setFilter] = useState("all");
  const visible = projects.filter((p) => filter === "all" || p.filter === filter);
  const Heading = isPage ? "h1" : "h2";

  return (
    <section id="portfolio" className="container-x py-8">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="flex items-center gap-2 text-xs font-medium"><span className="h-1 w-5 rounded bg-brand-orange" /> Our Work</p>
          <Heading className="mt-1 text-2xl font-bold">Featured <span className="text-brand-orange">Projects</span></Heading>
          <p className="mt-1 text-sm text-soft">A look at the ERP solutions we have developed.</p>
        </div>
        <div className="flex flex-wrap gap-2" role="group" aria-label="Filter projects">
          {projectFilters.map((f) => (
            <button
              key={f.id}
              onClick={() => setFilter(f.id)}
              aria-pressed={filter === f.id}
              className={`rounded-full border px-3 py-1.5 text-xs transition ${filter === f.id ? "border-brand-orange bg-brand-orange text-white" : "border-white/25 text-soft hover:border-brand-orange"}`}
            >
              {f.label}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-5 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {visible.map((p) => <ProjectCard key={p.id} project={p} />)}
        <aside className="card-glow relative flex flex-col items-start justify-center overflow-hidden p-5 md:col-span-2 lg:col-span-1">
          <Rocket size={90} className="absolute right-3 top-3 text-brand-orange/25" aria-hidden="true" />
          <span className="rounded-full bg-brand-orange px-3 py-1 text-xs font-semibold">Let's Build Together</span>
          <p className="mt-3 text-lg font-bold">Have an Idea?<br />Let's Build It Together.</p>
          <p className="mt-2 text-sm text-soft">Discuss your project with us and turn your vision into reality.</p>
          <button className="btn-orange mt-4" onClick={() => onOpenEnquiry("talk")}>Contact Us <ArrowRight size={14} /></button>
          {!isPage && <Link to="/portfolio" className="mt-3 text-xs font-semibold text-brand-orange">View All Projects →</Link>}
        </aside>
      </div>
    </section>
  );
}