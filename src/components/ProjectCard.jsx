import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import DashboardMockup from "./DashboardMockup";

export default function ProjectCard({ project }) {
  return (
    <article className="card-glow flex flex-col overflow-hidden hover:-translate-y-1 hover:border-brand-orange">
      <div className="aspect-[16/10]">
        {project.screenshots[0] ? (
          <img src={project.screenshots[0]} alt={`${project.title} screen`} className="h-full w-full object-cover object-top" />
        ) : (
          <DashboardMockup project={project} />
        )}
      </div>
      <div className="flex flex-1 flex-col p-4">
        <span className="self-start rounded-full bg-brand-blue/30 px-2.5 py-0.5 text-[11px]">{project.category}</span>
        <h3 className="mt-2 font-semibold leading-snug">{project.title}</h3>
        <p className="mt-1 flex-1 text-xs text-soft">{project.description}</p>
        <ul className="mt-3 flex flex-wrap gap-1.5">
          {project.tech.map((t) => <li key={t} className="rounded border border-white/15 px-1.5 py-0.5 text-[10px] text-soft">{t}</li>)}
        </ul>
        <Link to={`/portfolio/${project.id}`} className="btn-orange mt-3 self-start" aria-label={`View details of ${project.title}`}>
          View Details <ArrowRight size={14} />
        </Link>
      </div>
    </article>
  );
}