import ProjectCard from "./ProjectCard";
import ProjectScene from "./ProjectScene";
import { projects } from "../data/projects";

export default function Portfolio({ isPage = false }) {
  const Heading = isPage ? "h1" : "h2";

  return (
    <section id="portfolio" className="container-x py-8">
      <div className="relative isolate overflow-hidden rounded-2xl border border-brand-blue/40 bg-gradient-to-br from-navy via-navy-card to-[#0a2d8f] p-4 sm:p-6">
        <ProjectScene type="construction" className="right-0 top-0 -z-10 h-56 w-full sm:w-2/3 lg:w-1/2" />

        <p className="flex items-center gap-2 text-xs font-medium"><span className="h-1 w-5 rounded bg-brand-orange" /> Our Work</p>
        <Heading className="mt-1 text-2xl font-bold sm:text-3xl">Featured <span className="text-brand-orange">Projects</span></Heading>
        <p className="mt-1 max-w-xs text-sm text-soft">A look at the ERP solutions we have developed.</p>

        <div className="mt-8 grid gap-4 md:grid-cols-2">
          {projects.map((p) => <ProjectCard key={p.id} project={p} />)}
        </div>
      </div>
    </section>
  );
}
