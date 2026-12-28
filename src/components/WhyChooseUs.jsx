import { Gauge, Headset, Layers, UserCheck } from "lucide-react";

const reasons = [
  { title: "Client-Focused Development", text: "Solutions designed around business requirements and user needs.", icon: UserCheck },
  { title: "Quality-Driven Solutions", text: "Focus on usability, performance and reliable development practices.", icon: Gauge },
  { title: "Scalable & Modern Technology", text: "Modern technologies and flexible solutions designed for evolving business needs.", icon: Layers },
  { title: "Long-Term Support", text: "Continuous improvement and assistance throughout the digital journey.", icon: Headset },
];

export default function WhyChooseUs() {
  return (
    <section id="why-us" className="xl:border-l xl:border-white/15 xl:pl-5">
      <h2 className="text-xl font-bold">Why Choose Us?</h2>
      <ul className="mt-3 grid gap-2 sm:grid-cols-2 xl:grid-cols-1">
        {reasons.map(({ title, text, icon: Icon }) => (
          <li key={title} className="flex gap-3 rounded-lg p-2 transition hover:bg-brand-blue/15">
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-brand-blue">
              <Icon size={16} />
            </span>
            <span>
              <h3 className="text-sm font-semibold">{title}</h3>
              <p className="text-xs text-soft">{text}</p>
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}
