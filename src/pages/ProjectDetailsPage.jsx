import { Link, Navigate, useParams } from "react-router-dom";
import { ArrowLeft, Check } from "lucide-react";
import DashboardMockup from "../components/DashboardMockup";
import { getProjectById } from "../data/projects";

export default function ProjectDetailsPage({ onOpenEnquiry }) {
  const project = getProjectById(useParams().projectId);
  if (!project) return <Navigate to="/portfolio" replace />;

  return (
    <main className="container-x py-6">
      <Link to="/portfolio" className="btn-outline"><ArrowLeft size={16} /> Back to Portfolio</Link>

      <div className="mt-5 grid items-center gap-6 lg:grid-cols-2">
        <div>
          <span className="rounded-full bg-brand-blue/30 px-3 py-1 text-xs">{project.category}</span>
          <h1 className="mt-3 text-2xl font-bold sm:text-3xl">{project.title}</h1>
          <p className="mt-3 text-sm text-soft">{project.overview}</p>
          <button className="btn-orange mt-4" onClick={() => onOpenEnquiry("start", "ERP / SaaS Development")}>Discuss a Similar Project</button>
        </div>
        <div className="card-glow h-56 overflow-hidden sm:h-64"><DashboardMockup project={project} /></div>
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