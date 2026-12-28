import { statistics } from "../data/statistics";

export default function Statistics() {
  return (
    <section aria-label="Company statistics" className="container-x pb-6">
      <ul className="grid gap-3 sm:grid-cols-3 lg:max-w-xl">
        {statistics.map(({ value, label, icon: Icon }) => (
          <li key={label} className="flex items-center gap-3 sm:border-r sm:border-white/15 sm:last:border-0">
            <Icon size={32} className="shrink-0 text-brand-blue" fill="currentColor" />
            <span>
              <strong className="block text-xl">{value}</strong>
              <span className="text-xs text-soft">{label}</span>
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}