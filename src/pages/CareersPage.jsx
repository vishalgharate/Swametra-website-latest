import { Link } from "react-router-dom";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { openings } from "../data/careers";
import { company } from "../data/company";

export default function CareersPage() {
  return (
    <main className="container-x min-h-[70vh] py-6">
      <Link to="/#home" className="btn-outline"><ArrowLeft size={16} /> Back to Home</Link>

      <h1 className="mt-5 text-2xl font-bold sm:text-3xl">
        Career <span className="text-brand-orange">Opportunities</span>
      </h1>
      <p className="mt-2 text-sm text-soft">Explore the roles below and send us your resume.</p>

      <div className="mt-5 grid gap-4 md:grid-cols-3">
        {openings.map(({ title, icon: Icon, description, skills }) => (
          <article key={title} className="card-glow flex flex-col p-4 hover:-translate-y-1 hover:border-brand-orange">
            <span className="flex h-11 w-11 items-center justify-center rounded-full bg-brand-blue"><Icon size={22} /></span>
            <h2 className="mt-3 font-semibold">{title}</h2>
            <p className="mt-1 flex-1 text-xs text-soft">{description}</p>
            <ul className="mt-3 flex flex-wrap gap-1.5">
              {skills.map((s) => <li key={s} className="rounded-full border border-brand-blue/50 px-2.5 py-1 text-[11px]">{s}</li>)}
            </ul>
            <a href={`mailto:${company.email}?subject=${encodeURIComponent(`Application for ${title}`)}`} className="btn-orange mt-4 self-start">
              Apply Now <ArrowRight size={14} />
            </a>
          </article>
        ))}
      </div>

      <p className="mt-5 text-sm text-soft">
        Apply Now not opening? Email your resume to <span className="break-all text-brand-orange">{company.email}</span>
      </p>
    </main>
  );
}