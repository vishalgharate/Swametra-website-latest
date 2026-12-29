import { Link, Navigate, useParams } from "react-router-dom";
import { ArrowLeft, Check } from "lucide-react";
import DashboardMockup from "../components/DashboardMockup";
import ProjectScene from "../components/ProjectScene";
import { getProjectById } from "../data/projects";

export default function ProjectDetailsPage({ onOpenEnquiry }) {
  const project = getProjectById(useParams().projectId);
  if (!project) return <Navigate to="/portfolio" replace />;

  return (
    <main className="container-x py-6">
      <div className="relative isolate overflow-hidden rounded-2xl border border-brand-blue/40 bg-gradient-to-br from-navy via-navy-card to-[#0a2d8f] p-4 sm:p-6">
        <ProjectScene type={project.scene} image={project.banner} className="right-0 top-0 -z-10 h-full w-full lg:w-3/4" />

        <Link to="/portfolio" className="btn-outline"><ArrowLeft size={16} /> Back to Portfolio</Link>

        <div className="mt-5 grid grid-cols-1 items-center gap-8 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
          <div>
            <span className="rounded-full bg-brand-blue px-3 py-1 text-xs font-semibold">{project.category}</span>
            <h1 className="mt-3 text-3xl font-bold sm:text-5xl">
              {project.shortName} <span className="text-brand-orange">ERP</span>
            </h1>
            <p className="mt-2 text-lg font-semibold leading-snug sm:text-xl">{project.subtitle}</p>
            <p className="mt-3 text-sm text-soft">{project.overview}</p>
            <button className="btn-orange mt-4" onClick={() => onOpenEnquiry("start", "ERP / SaaS Development")}>Discuss a Similar Project</button>
          </div>

          {/* Laptop */}
          <div className="mx-auto w-full max-w-lg px-3">
            <div className="rounded-t-xl border-[6px] border-slate-800 bg-slate-800">
              <div className="aspect-[16/10] overflow-hidden rounded"><DashboardMockup project={project} /></div>
            </div>
            <div className="-mx-3 h-3 rounded-b-2xl bg-gradient-to-b from-slate-200 to-slate-500" />
          </div>
        </div>
      </div>

      {project.screenshots.length > 0 && (
        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          {project.screenshots.map((src, i) => <img key={src} src={src} alt={`${project.title} screen ${i + 1}`} className="rounded-xl border border-brand-blue/40" />)}
        </div>
      )}

      <section className="mt-6">
        <h2 className="text-xl font-bold">{project.objectives ? "Project Objectives" : "Business Purpose"}</h2>
        {project.objectives ? (
          <ul className="mt-2 space-y-1 text-sm text-soft">
            {project.objectives.map((o) => <li key={o} className="flex gap-2"><Check size={16} className="mt-0.5 shrink-0 text-brand-orange" />{o}</li>)}
          </ul>
        ) : (
          <p className="mt-2 text-sm text-soft">{project.purpose}</p>
        )}
      </section>

      <section className="mt-6">
        <h2 className="text-xl font-bold">Modules</h2>
        <div className="mt-3 grid gap-4 md:grid-cols-2">
          {project.modules.map((m) => (
            <article key={m.name} className="card-glow p-4">
              <h3 className="font-semibold text-brand-orange">{m.name}</h3>
              <p className="mt-1 text-xs text-soft">{m.summary}</p>
              <ul className="mt-2 flex flex-wrap gap-1.5">
                {m.features.map((f) => <li key={f} className="rounded-full border border-brand-blue/50 px-2.5 py-1 text-[11px]">{f}</li>)}
              </ul>
            </article>
          ))}
        </div>
      </section>

      <section className="mt-6">
        <h2 className="text-xl font-bold">Technologies Used</h2>
        <ul className="mt-3 flex flex-wrap gap-2">
          {project.tech.map((t) => <li key={t} className="rounded-lg bg-navy-card px-3 py-1.5 text-xs">{t}</li>)}
        </ul>
      </section>
    </main>
  );
}