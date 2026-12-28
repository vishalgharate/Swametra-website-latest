import { Link } from "react-router-dom";
import { ArrowRight, CirclePlay } from "lucide-react";
import LaptopMockup from "./LaptopMockup";

export default function Hero({ onOpenEnquiry }) {
  return (
    <section id="home" className="bg-[radial-gradient(circle_at_75%_40%,rgb(11_92_255/0.45),transparent_55%)]">
      <div className="container-x grid items-center gap-8 py-10 lg:grid-cols-2">
        <div>
          <span className="inline-flex items-center gap-2 rounded-full border border-brand-blue/50 bg-navy-card px-3 py-1.5 text-xs">
            <span className="h-2.5 w-2.5 rounded-full bg-brand-orange" /> Your Technology Partner
          </span>
          <h1 className="mt-4 text-3xl font-bold leading-tight sm:text-4xl xl:text-5xl">
            Turning Ideas Into Powerful <span className="text-brand-orange">Digital Solutions.</span>
          </h1>
          <p className="mt-4 max-w-lg text-sm text-soft">
            At Swametra Technologies, we transform ideas into innovative digital experiences through modern technology,
            creative thinking and reliable software solutions that help businesses grow.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <button className="btn-orange" onClick={() => onOpenEnquiry("start")}>
              Start a Project <ArrowRight size={16} />
            </button>
            <Link to="/portfolio" className="btn-outline">
              <CirclePlay size={18} /> Explore Our Work
            </Link>
          </div>
        </div>
        <LaptopMockup />
      </div>
    </section>
  );
}