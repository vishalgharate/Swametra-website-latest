import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

const blocks = [
  ["Our Mission", "To help businesses solve real problems with useful, reliable and easy-to-use digital solutions."],
  ["Our Vision", "To be a technology partner that businesses trust as they grow and adapt."],
  ["Our Approach", "We understand the requirement, plan the solution, build in clear stages and improve using feedback."],
  ["Commitment to Quality", "We focus on clean code, usability, performance and testing on different screen sizes."],
];

export default function AboutPage() {
  return (
    <main className="container-x py-10">
      <Link to="/#home" className="btn-outline">
        <ArrowLeft size={16} /> Back to Home
      </Link>
      <h1 className="mt-6 text-3xl font-bold">
        About <span className="text-brand-orange">Swametra</span>
      </h1>
      <p className="mt-3 max-w-2xl text-soft">
        Swametra Technologies focuses on creating modern digital solutions that help businesses establish, improve and
        expand their digital presence.
      </p>
      <div className="mt-6 grid gap-4 md:grid-cols-2">
        {blocks.map(([title, text]) => (
          <section key={title} className="card-glow p-5">
            <h2 className="font-semibold text-brand-orange">{title}</h2>
            <p className="mt-2 text-sm text-soft">{text}</p>
          </section>
        ))}
      </div>
    </main>
  );
}