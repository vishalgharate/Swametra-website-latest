import { useId } from "react";
import SiteflowDashboard from "./SiteflowDashboard";
import { ArrowLeftRight, Database, FileText, LayoutDashboard, Package, Ruler, ShoppingCart, Wallet } from "lucide-react";

// Har project ka apna rang, icon aur chart
const themes = {
  construction: { main: "#ff8a00", second: "#ffc23d", icons: [Database, Ruler, FileText, Wallet] },
  wind: { main: "#19d3ff", second: "#4f7cff", icons: [Package, ArrowLeftRight, ShoppingCart] },
};

function Chart({ type, theme, id }) {
  const fill = `url(#${id})`;
  return (
    <svg viewBox="0 0 200 60" preserveAspectRatio="none" className="h-full w-full">
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={theme.second} />
          <stop offset="1" stopColor={theme.main} stopOpacity="0.1" />
        </linearGradient>
      </defs>
      {[15, 30, 45].map((y) => <path key={y} d={`M0 ${y}H200`} stroke="#fff" strokeOpacity="0.08" />)}
      {type === "wind" ? (
        <>
          <path d="M0 46 C25 40 35 18 60 24 S95 46 120 30 S165 6 200 12 V60 H0Z" fill={fill} opacity="0.65" />
          <path d="M0 46 C25 40 35 18 60 24 S95 46 120 30 S165 6 200 12" fill="none" stroke={theme.main} strokeWidth="2" vectorEffect="non-scaling-stroke" />
        </>
      ) : (
        [22, 34, 28, 44, 38, 52, 46, 57].map((h, i) => <rect key={i} x={i * 25 + 6} y={60 - h} width="13" height={h} rx="3" fill={fill} />)
      )}
    </svg>
  );
}

export default function DashboardMockup({ project }) {
  const id = useId();
  const theme = themes[project.scene] ?? themes.construction;
  const icons = theme.icons;
  const modules = project.modules.slice(0, 4);

  // Siteflow ke liye asli ERP jaisa dashboard
  if (project.scene === "construction") return <SiteflowDashboard />;

  return (
    <figure className="@container relative h-full overflow-hidden bg-[#040d2e] text-white">
      <div
        className="flex h-full text-[clamp(7px,2.3cqw,11px)]"
        style={{ backgroundImage: `radial-gradient(circle at 100% 0%, ${theme.main}40, transparent 55%), radial-gradient(circle at 0% 100%, ${theme.second}26, transparent 50%)` }}
        aria-hidden="true"
      >
        {/* Sidebar */}
        <div className="flex w-[11%] flex-col items-center gap-[0.9em] border-r border-white/10 bg-white/5 py-[0.8em]">
          <span className="grid size-[2.4em] place-items-center rounded-[0.6em] font-bold" style={{ background: `linear-gradient(135deg, ${theme.second}, ${theme.main})` }}>
            {project.shortName[0]}
          </span>
          {[LayoutDashboard, ...icons].map((Icon, i) => (
            <Icon key={i} className="size-[1.5em] shrink-0" style={{ color: i === 0 ? theme.main : "#8fa3d8" }} />
          ))}
        </div>

        {/* Main area */}
        <div className="flex min-w-0 flex-1 flex-col gap-[0.8em] p-[1em]">
          <div className="flex items-center justify-between gap-2">
            <p className="truncate text-[1.25em] font-semibold">{project.shortName} <span style={{ color: theme.main }}>ERP</span></p>
            <span className="h-[0.7em] w-[18%] shrink-0 rounded-full bg-white/10" />
          </div>

          <div className={`grid gap-[0.6em] ${modules.length === 3 ? "grid-cols-3" : "grid-cols-4"}`}>
            {modules.map((m, i) => {
              const Icon = icons[i % icons.length];
              return (
                <div key={m.name} className="rounded-[0.7em] border border-white/10 bg-white/[0.07] p-[0.6em]" style={{ borderTopColor: theme.main }}>
                  <Icon className="size-[1.7em]" style={{ color: theme.main }} />
                  <p className="mt-[0.4em] line-clamp-2 text-[0.85em] leading-tight text-[#dbe5ff]">{m.name}</p>
                </div>
              );
            })}
          </div>

          <div className="flex min-h-0 flex-1 gap-[0.6em]">
            <div className="min-w-0 flex-1 rounded-[0.7em] border border-white/10 bg-white/5 p-[0.6em]">
              <Chart type={project.scene} theme={theme} id={id} />
            </div>
            <div className="grid w-[24%] place-items-center rounded-[0.7em] border border-white/10 bg-white/5">
              <span
                className="grid aspect-square w-[68%] place-items-center rounded-full"
                style={{ background: `conic-gradient(${theme.main} 0 62%, ${theme.second} 0 84%, #ffffff1f 0)`, boxShadow: `0 0 1.6em ${theme.main}55` }}
              >
                <span className="block aspect-square w-[68%] rounded-full bg-[#071241]" />
              </span>
            </div>
          </div>
        </div>
      </div>
      <figcaption className="absolute bottom-1 right-1 rounded bg-black/60 px-1.5 py-0.5 text-[9px] text-white/80">Illustrative mockup</figcaption>
    </figure>
  );
}