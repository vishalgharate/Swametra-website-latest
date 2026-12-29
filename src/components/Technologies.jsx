import { technologyGroups } from "../data/technologies";

export default function Technologies() {
  return (
    <section id="technologies" className="container-x py-8">
      <h2 className="text-2xl font-bold">Technologies <span className="text-brand-orange">We Use</span></h2>

      <div className="mt-5 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {technologyGroups.map((group) => (
          <div key={group.title} className="card-glow p-4 hover:border-brand-orange sm:p-5">
            <h3 className="flex items-center gap-2 text-sm font-semibold">
              <span className="h-4 w-1 rounded bg-brand-orange" />
              {group.title}
            </h3>

            {/* flex + center: kam items wala card bhi balanced dikhe */}
            <ul className="mt-4 flex flex-wrap justify-center gap-2">
              {group.items.map(({ name, icon: Icon, color }) => (
                <li key={name} className="flex w-[calc((100%-1rem)/3)] flex-col items-center gap-2 rounded-lg border border-white/10 bg-white/5 px-1 py-3 text-center text-[11px] leading-tight transition hover:-translate-y-1 hover:border-brand-orange">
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