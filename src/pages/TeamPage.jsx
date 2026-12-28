import { Link } from "react-router-dom";
import { ArrowLeft, Eye, Quote } from "lucide-react";
import ProfileCard from "../components/ProfileCard";
import { team } from "../data/team";

export default function TeamPage() {
  return (
    <main>
      <section className="bg-[radial-gradient(circle_at_50%_0%,rgb(11_92_255/0.45),transparent_65%)]">
        <div className="container-x py-6">
          <Link to="/#home" className="btn-outline"><ArrowLeft size={16} /> Back to Home</Link>
          <div className="mx-auto mt-4 max-w-3xl text-center">
            <h1 className="text-3xl font-bold leading-tight sm:text-4xl">
              The Minds Behind <span className="text-brand-orange">Swametra</span>
            </h1>
            <p className="mt-4 font-medium">Every great journey begins with an idea and the courage to turn it into reality.</p>
            <div className="mt-3 space-y-2 text-sm text-soft">
              <p>Swametra Technologies was founded with a vision to create meaningful digital solutions that help businesses grow, innovate, and succeed in an evolving technological world.</p>
              <p>With a passion for technology, innovation, and problem-solving, our founder established Swametra Technologies to bring together creativity, modern technology, and practical business solutions.</p>
              <p>Our mission is to build reliable digital experiences, empower businesses through technology, and create long-term value for our clients.</p>
            </div>
          </div>
        </div>
      </section>

      <section aria-label="Leadership team" className="container-x space-y-4 py-6">
        {team.map((person, index) => <ProfileCard key={person.name} person={person} reverse={index % 2 === 1} />)}
      </section>

      <section className="container-x py-4">
        <div className="card-glow flex flex-col items-center gap-4 p-6 text-center sm:flex-row sm:text-left">
          <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-brand-blue"><Eye size={28} /></span>
          <div>
            <h2 className="text-2xl font-bold">Our <span className="text-brand-orange">Vision</span></h2>
            <p className="mt-2 font-medium">Our vision is not just to build technology, but to create solutions that make a meaningful difference.</p>
            <p className="mt-2 text-sm text-soft">We aim to help businesses transform their ideas into impactful digital experiences through innovation, creativity and reliable technology.</p>
          </div>
        </div>
      </section>

      {team.filter((person) => person.message).map((person) => (
        <section key={person.name} className="container-x py-3 last:pb-6">
          <figure className="card-glow mx-auto max-w-3xl border-t-4 border-t-brand-orange p-6 text-center">
            <Quote size={36} className="mx-auto text-brand-orange" aria-hidden="true" />
            <h2 className="mt-3 text-2xl font-bold">{person.messageTitle}</h2>
            <blockquote className="mt-4 text-sm leading-relaxed text-soft sm:text-base">"{person.message}"</blockquote>
            <figcaption className="mt-5">
              <p className="font-bold">{person.name}</p>
              <p className="text-sm text-brand-orange">{person.designation}</p>
              <p className="text-sm text-soft">{person.company}</p>
            </figcaption>
          </figure>
        </section>
      ))}
    </main>
  );
}