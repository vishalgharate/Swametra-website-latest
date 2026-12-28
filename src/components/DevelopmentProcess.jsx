import { processSteps } from "../data/process";

export default function DevelopmentProcess() {
  return (
    <section id="process" className="border-y border-white/10 bg-navy-card/40 py-8">
      <div className="container-x">
        <p className="flex items-center gap-2 text-xs font-medium"><span className="h-1 w-5 rounded bg-brand-orange" /> Our Development Process</p>
        <h2 className="mt-1 text-2xl font-bold">From Idea to Impact</h2>
        <ol className="mt-6 grid gap-5 lg:grid-cols-6 lg:gap-3">
          {processSteps.map(({ title, text, icon: Icon }, i) => (
            <li key={title} className="group relative flex gap-4 lg:flex-col lg:items-center lg:gap-2 lg:text-center">
              {i < processSteps.length - 1 && (
                <span aria-hidden="true" className="absolute left-6 top-12 -bottom-5 w-px bg-brand-blue/60 lg:bottom-auto lg:left-[calc(50%+2rem)] lg:top-6 lg:h-px lg:w-[calc(100%-3.25rem)]" />
              )}
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border-2 border-brand-blue bg-navy transition group-hover:border-brand-orange group-hover:text-brand-orange">
                <Icon size={20} />
              </span>
              <div>
                <span className="text-xs font-bold text-brand-orange">0{i + 1}</span>
                <h3 className="text-sm font-semibold leading-snug">{title}</h3>
                <p className="mt-1 text-xs text-soft">{text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
