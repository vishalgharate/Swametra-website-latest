export default function DashboardMockup({ project }) {
  return (
    <figure className="relative h-full min-h-40 overflow-hidden bg-slate-100 text-navy">
      <div className="flex h-full min-h-40" aria-hidden="true">
        <div className="w-1/4 space-y-1.5 overflow-hidden bg-navy-card p-2 text-white">
          <p className="truncate text-[10px] font-bold text-brand-orange">{project.shortName}</p>
          {["Dashboard", ...project.modules.map((m) => m.name)].map((name, i) => (
            <p key={name} className={`truncate rounded px-1 py-0.5 text-[8px] ${i === 0 ? "bg-brand-blue" : "text-soft"}`}>{name}</p>
          ))}
        </div>

        <div className="min-w-0 flex-1 p-2">
          <p className="truncate text-[10px] font-semibold">{project.title} Dashboard</p>
          <div className="mt-1.5 grid grid-cols-2 gap-1.5">
            {project.modules.slice(0, 4).map((m) => (
              <div key={m.name} className="truncate rounded border-t-2 border-brand-blue bg-white p-1 text-[8px] shadow">{m.name}</div>
            ))}
          </div>
          <div className="mt-2 flex items-end gap-2">
            <div className="flex h-12 flex-1 items-end gap-1 rounded bg-white p-1 shadow">
              {[40, 65, 50, 80, 60, 90, 70].map((h, i) => <span key={i} className="flex-1 rounded-t bg-brand-blue/70" style={{ height: `${h}%` }} />)}
            </div>
            <span className="size-11 shrink-0 rounded-full bg-[conic-gradient(#0b5cff_70%,#ff8a00_0)] p-2"><span className="block size-full rounded-full bg-slate-100" /></span>
          </div>
        </div>
      </div>
      <figcaption className="absolute bottom-1 right-1 rounded bg-navy/85 px-1.5 py-0.5 text-[9px] text-white">Illustrative mockup</figcaption>
    </figure>
  );
}
