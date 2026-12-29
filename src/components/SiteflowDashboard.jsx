import { useEffect, useRef, useState } from "react";
import {
  Bell, Box, Briefcase, Building2, Calculator, ChartPie, ChevronDown, FileSpreadsheet, IndianRupee,
  LayoutDashboard, LogOut, MapPin, Megaphone, Search, Sparkles, UserCheck, Users, Zap,
} from "lucide-react";

// Asli ERP dashboard jaisa layout. 1000px par design hua hai aur box ke hisaab se chhota ho jata hai.
const menu = [
  [LayoutDashboard, "Dashboard"], [Sparkles, "AI Assistant"], [Building2, "Foundation"],
  [Box, "Master Setup"], [Briefcase, "Project & Site"], [Calculator, "Operations & Costing"],
];
const stats = [
  ["Total Projects", "5", IndianRupee, "bg-pink-100 text-pink-600"],
  ["Active Sites", "4", Building2, "bg-purple-100 text-purple-600"],
  ["Total Clients", "8", Users, "bg-indigo-100 text-indigo-600"],
  ["Total Staff & Engineers", "42", UserCheck, "bg-amber-100 text-amber-600"],
];
const actions = [
  ["Material Indent", IndianRupee, "bg-amber-100 text-amber-600"],
  ["Add Project", Building2, "bg-red-100 text-red-600"],
  ["Create Site", MapPin, "bg-purple-100 text-purple-600"],
  ["Assign Staff", UserCheck, "bg-pink-100 text-pink-600"],
  ["BOQ Entry", FileSpreadsheet, "bg-indigo-100 text-indigo-600"],
  ["Estimation Calculator", Calculator, "bg-slate-100 text-slate-600"],
];
const card = "rounded-2xl bg-white shadow-sm";

export default function SiteflowDashboard() {
  const box = useRef(null);
  const [scale, setScale] = useState(0);

  useEffect(() => {
    const observer = new ResizeObserver(([entry]) => setScale(entry.contentRect.width / 1000));
    observer.observe(box.current);
    return () => observer.disconnect();
  }, []);

  return (
    <figure ref={box} className="relative h-full w-full overflow-hidden bg-[#fbf1f3]">
      <div className="absolute left-0 top-0 flex h-[640px] w-[1000px] origin-top-left text-left text-slate-700" style={{ transform: `scale(${scale})` }} aria-hidden="true">
        {/* Sidebar */}
        <div className="flex w-[180px] shrink-0 flex-col border-r border-rose-100 bg-white p-3">
          <div className="flex items-center gap-2">
            <span className="grid size-9 place-items-center rounded-xl bg-red-700 text-white"><Building2 size={18} /></span>
            <span>
              <span className="block text-lg font-bold leading-tight text-red-800">Siteflow</span>
              <span className="block text-[10px] text-slate-500">Construction ERP</span>
            </span>
          </div>
          <div className="mt-5 space-y-1.5">
            {menu.map(([Icon, label], i) => (
              <p key={label} className={`flex items-center gap-2 rounded-lg px-2.5 py-2.5 text-xs font-semibold ${i === 0 ? "border-l-4 border-red-600 bg-red-100 text-red-800" : ""}`}>
                <Icon size={15} className="shrink-0 text-red-800" />{label}
                {i === 1 && <span className="ml-auto rounded-full bg-red-600 px-1.5 text-[9px] text-white">AI</span>}
              </p>
            ))}
          </div>
          <p className="mt-auto flex items-center gap-2 rounded-lg bg-red-50 px-3 py-2.5 text-xs font-semibold text-red-800"><LogOut size={14} /> Sign Out</p>
        </div>

        <div className="min-w-0 flex-1">
          {/* Top bar */}
          <div className="flex h-[52px] items-center gap-3 border-b border-rose-100 bg-white px-4">
            <p className="text-base font-bold text-slate-900">Dashboard</p>
            <span className="ml-auto flex items-center gap-1.5 rounded-lg border border-rose-100 bg-rose-50 px-3 py-1.5 text-[11px] font-semibold">Mumbai Central HQ <ChevronDown size={12} /></span>
            <span className="flex w-40 items-center gap-1.5 rounded-lg bg-rose-50 px-3 py-1.5 text-[11px] text-slate-400"><Search size={12} /> Quick search...</span>
            <Bell size={16} />
            <span className="grid size-8 place-items-center rounded-full bg-gradient-to-br from-red-700 to-indigo-500 text-[11px] font-bold text-white">AD</span>
          </div>

          <div className="space-y-4 p-4">
            <div className="grid grid-cols-4 gap-3">
              {stats.map(([label, value, Icon, tone]) => (
                <div key={label} className={`${card} flex items-center justify-between p-3`}>
                  <span>
                    <span className="block text-[11px] text-slate-500">{label}</span>
                    <span className="block text-2xl font-bold text-red-800">{value}</span>
                  </span>
                  <span className={`grid size-9 shrink-0 place-items-center rounded-xl ${tone}`}><Icon size={16} /></span>
                </div>
              ))}
            </div>

            <div className="grid grid-cols-[1.45fr_1fr] gap-4">
              <div className={`${card} p-4`}>
                <p className="flex items-center gap-2 text-sm font-bold text-red-800"><Zap size={15} /> Quick Actions</p>
                <div className="mt-3 grid grid-cols-3 gap-3">
                  {actions.map(([label, Icon, tone]) => (
                    <div key={label} className="flex flex-col items-center gap-2 rounded-xl border border-rose-100 py-3.5">
                      <span className={`grid size-9 place-items-center rounded-full ${tone}`}><Icon size={16} /></span>
                      <span className="text-[11px] font-semibold">{label}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className={`${card} p-4`}>
                <p className="flex items-center gap-2 text-sm font-bold text-red-800"><Megaphone size={15} /> News & Operations</p>
                <div className="mt-3 rounded-xl border border-purple-100 bg-purple-50 p-3 text-purple-800">
                  <span className="rounded-full bg-white px-2 py-1 text-[10px] font-semibold">Milestone Achievement</span>
                  <p className="mt-3 text-xs font-bold">SkyLine Tower — Floor 18 Slab Casting</p>
                  <p className="mt-2 text-[11px] leading-relaxed">Floor 18 RCC slab pouring completed successfully at BKC site.</p>
                  <p className="mt-4 border-t border-dashed border-purple-200 pt-2 text-[10px] font-semibold">- Operations Team</p>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className={`${card} p-4`}>
                <p className="flex items-center gap-2 text-sm font-bold text-red-800"><ChartPie size={15} /> Project Allocation & Status Audit</p>
                <div className="mx-auto mt-3 size-32 rounded-full bg-[conic-gradient(#3b82f6_0_55%,#10b981_0_80%,#f59e0b_0)] p-6"><div className="size-full rounded-full bg-white" /></div>
              </div>
              <div className={`${card} p-4`}>
                <p className="text-sm font-bold text-red-800">Construction Analytics Hub</p>
                <div className="mt-3 flex justify-between rounded-lg bg-slate-50 p-2 text-[10px] font-semibold">
                  <span className="text-red-800">Execution Trend</span><span>Material Indents</span><span>Multi-Site Cashflow</span>
                </div>
                <div className="mt-4 flex h-24 items-end gap-3">
                  {[35, 55, 45, 70, 60, 85, 75].map((h) => <span key={h} className="flex-1 rounded-t bg-emerald-400" style={{ height: `${h}%` }} />)}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <figcaption className="absolute bottom-1 right-1 rounded bg-black/60 px-1.5 py-0.5 text-[9px] text-white">Illustrative mockup</figcaption>
    </figure>
  );
}
