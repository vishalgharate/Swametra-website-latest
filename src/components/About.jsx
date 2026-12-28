import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, MonitorSmartphone } from "lucide-react";

export default function About() {
  const [noImage, setNoImage] = useState(false);

  return (
    <section id="about" className="grid items-center gap-5 md:grid-cols-2">
      <div className="card-glow relative h-60 overflow-hidden">
        {noImage ? (
          <div className="flex h-full items-center justify-center">
            <MonitorSmartphone size={80} className="text-sky-400" />
          </div>
        ) : (
          <img
            src="/images/team.jpg"
            alt="Technology team working in a modern office"
            className="h-full w-full object-cover"
            onError={() => setNoImage(true)}
          />
        )}
        <p className="absolute inset-x-0 bottom-0 bg-navy/80 px-3 py-2 text-xs">
          <span className="mr-2 text-brand-orange">|</span>Innovating Today, Empowering Tomorrow.
        </p>
      </div>
      <div>
        <p className="flex items-center gap-2 text-xs font-medium">
          <span className="h-1 w-5 rounded bg-brand-orange" /> About Swametra
        </p>
        <h2 className="mt-2 text-xl font-bold sm:text-2xl">
          Building Technology That Moves <span className="text-brand-orange">Businesses Forward.</span>
        </h2>
        <p className="mt-3 text-sm text-soft">
          Swametra Technologies focuses on creating modern digital solutions that help businesses establish, improve and
          expand their digital presence.
        </p>
        <Link to="/about" className="btn-orange mt-4">
          Know More <ArrowRight size={16} />
        </Link>
      </div>
    </section>
  );
}