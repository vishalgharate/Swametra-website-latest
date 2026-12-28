import { Link } from "react-router-dom";
import Logo from "./Logo";
import { company } from "../data/company";
import { services } from "../data/services";

const links = [
  ["Home", "/#home"], ["About", "/#about"], ["Services", "/#services"], ["Portfolio", "/portfolio"],
  ["The Minds Behind Swametra", "/minds-behind-swametra"], ["Careers", "/careers"], ["Contact", "/#contact"],
];

export default function Footer({ onOpenService }) {
  return (
    <footer className="border-t-2 border-brand-blue bg-[#010820]">
      <div className="container-x grid gap-6 py-8 sm:grid-cols-2 lg:grid-cols-[1.4fr_0.7fr_1.2fr_1.4fr]">
        <div>
          <Logo />
          <p className="mt-3 text-xs text-soft">{company.about}</p>
          {company.socials.length > 0 && (
            <ul className="mt-3 flex gap-3 text-xs">
              {company.socials.map((s) => <li key={s.url}><a href={s.url} target="_blank" rel="noreferrer" className="hover:text-brand-orange">{s.label}</a></li>)}
            </ul>
          )}
        </div>
        <nav aria-label="Quick links">
          <h2 className="text-sm font-semibold">Quick Links</h2>
          <ul className="mt-2 space-y-1 text-xs text-soft">
            {links.map(([label, to]) => <li key={label}><Link to={to} className="hover:text-brand-orange">{label}</Link></li>)}
          </ul>
        </nav>
        <div>
          <h2 className="text-sm font-semibold">Our Services</h2>
          <ul className="mt-2 space-y-1 text-xs text-soft">
            {services.map((s) => <li key={s.id}><button className="text-left hover:text-brand-orange" onClick={() => onOpenService(s)}>{s.title}</button></li>)}
          </ul>
        </div>
        <div className="text-xs text-soft">
          <h2 className="text-sm font-semibold text-white">Contact Info</h2>
          <a href={`mailto:${company.email}`} className="mt-2 block break-all hover:text-brand-orange">{company.email}</a>
          <a href={`tel:${company.phone.replace(/\s/g, "")}`} className="mt-2 block hover:text-brand-orange">{company.phone}</a>
          <p className="mt-2">{company.address}</p>
        </div>
      </div>
      <p className="border-t border-white/10 py-3 text-center text-xs text-soft">
        © {new Date().getFullYear()} {company.name}. All rights reserved. | {company.tagline}
      </p>
    </footer>
  );
}