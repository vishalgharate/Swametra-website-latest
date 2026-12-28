export default function DashboardMockup({ project }) {
  return (
    <figure className="relative h-full min-h-40 overflow-hidden bg-slate-100 text-navy">
      <div className="flex h-full min-h-40" aria-hidden="true">
        <div className="w-1/4 space-y-2 bg-navy-card p-2">
          <div className="h-2 w-3/4 rounded bg-brand-orange" />
          {project.modules.map((m) => <div key={m.name} className="h-1.5 rounded bg-white/30" />)}
        </div>
        <div className="flex-1 p-2">
          <p className="truncate text-[10px] font-semibold">{project.shortName} Dashboard</p>
          <div className="mt-2 grid grid-cols-2 gap-1.5">
            {project.modules.map((m) => (
              <div key={m.name} className="rounded border-t-2 border-brand-blue bg-white p-1.5 text-[9px] leading-tight shadow">{m.name}</div>
            ))}
          </div>
          <div className="mt-2 flex h-10 items-end gap-1">
            {[40, 65, 50, 80, 60, 90, 70].map((h, i) => <span key={i} className="flex-1 rounded-t bg-brand-blue/70" style={{ height: `${h}%` }} />)}
          </div>
        </div>
      </div>
      <figcaption className="absolute bottom-1 right-1 rounded bg-navy/85 px-1.5 py-0.5 text-[9px] text-white">Illustrative mockup</figcaption>
    </figure>
  );
}
