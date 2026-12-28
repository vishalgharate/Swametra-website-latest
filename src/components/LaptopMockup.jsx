import { Cloud, Globe, Settings, Smartphone } from "lucide-react";
import Logo from "./Logo";

const cards = [
  { label: "Web Development", icon: Globe, position: "sm:left-0 sm:top-4" },
  { label: "Custom Software Development", icon: Settings, position: "sm:right-0 sm:top-0" },
  { label: "Mobile App Development", icon: Smartphone, position: "sm:left-0 sm:top-32" },
  { label: "ERP / SaaS Development", icon: Cloud, position: "sm:right-0 sm:top-32" },
];

export default function LaptopMockup() {
  return (
    <div className="relative grid grid-cols-2 gap-3 sm:block sm:h-80">
      <div className="col-span-2 mx-auto w-full max-w-80 px-5 sm:absolute sm:inset-x-0 sm:top-14">
        <div className="rounded-t-xl border-4 border-slate-300 bg-white p-1">
          <div className="flex aspect-[16/10] items-center justify-center rounded bg-gradient-to-br from-navy to-navy-card">
            <Logo large />
          </div>
        </div>
        <div className="-mx-5 h-3 rounded-b-2xl bg-gradient-to-b from-slate-200 to-slate-500" />
        <div className="mx-auto mt-3 h-8 w-[115%] -translate-x-[6.5%] rounded-[50%] border-2 border-brand-orange shadow-[0_0_30px_#0b5cff]" />
      </div>

      {cards.map(({ label, icon: Icon, position }, index) => (
        <div
          key={label}
          className={`card-glow flex animate-float items-center gap-2 p-3 sm:absolute sm:w-36 ${position}`}
          style={{ animationDelay: `${index * 0.6}s` }}
        >
          <Icon size={26} className="shrink-0 text-sky-400" />
          <span className="text-xs font-medium">{label}</span>
        </div>
      ))}
    </div>
  );
}