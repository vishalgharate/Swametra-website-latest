import { technologyGroups } from "../data/technologies";

export default function Technologies() {
  const groups = technologyGroups
    .map((g) => ({ ...g, items: g.items.filter((t) => t.confirmed) }))
    .filter((g) => g.items.length);

  return (
    <section id="technologies" className="container-x py-8">
      <h2 className="text-2xl font-bold">Technologies <span className="text-brand-orange">We Use</span></h2>
      <div className="mt-5 grid gap-4 md:grid-cols-3">
        {groups.map((g) => (
          <div key={g.title} className="card-glow p-4">
            <h3 className="text-sm font-semibold">{g.title}</h3>
            <ul className="mt-3 grid grid-cols-3 gap-2">
              {g.items.map(({ name, icon: Icon, color }) => (
                <li key={name} className="flex flex-col items-center gap-2 rounded-lg border border-white/10 p-3 text-center text-[11px] transition hover:-translate-y-1 hover:border-brand-orange">
                  <Icon size={28} color={color} aria-hidden="true" />
                  {name}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}