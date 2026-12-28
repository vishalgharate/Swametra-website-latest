import { ArrowRight } from "lucide-react";
import { services } from "../data/services";

export default function Services({ onOpenService }) {
  return (
    <section id="services" className="container-x py-3">
      <div className="card-glow grid gap-5 p-4 sm:p-5 lg:grid-cols-[190px_1fr]">
        <div>
          <p className="flex items-center gap-2 text-xs font-medium">
            <span className="h-1 w-5 rounded bg-brand-orange" /> Our Services
          </p>
          <h2 className="mt-2 text-2xl font-bold">What We Offer</h2>
          <p className="mt-2 text-sm text-soft">Comprehensive technology services to turn your ideas into reality.</p>
        </div>
        <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
          {services.map((service) => {
            const Icon = service.icon;
            return (
              <article key={service.id} className="card-glow flex flex-col p-3 hover:-translate-y-1 hover:border-brand-orange">
                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-brand-blue">
                  <Icon size={22} />
                </span>
                <h3 className="mt-3 text-sm font-semibold">{service.title}</h3>
                <p className="mt-1 flex-1 text-xs text-soft">{service.description}</p>
                <button
                  className="mt-3 flex items-center gap-1 self-start text-xs font-semibold text-brand-orange hover:gap-2"
                  onClick={() => onOpenService(service)}
                  aria-label={`Learn more about ${service.title}`}
                >
                  Learn More <ArrowRight size={14} />
                </button>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}