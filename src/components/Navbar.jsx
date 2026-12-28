import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { ArrowRight, ChevronDown, Menu, X } from "lucide-react";
import Logo from "./Logo";
import { services } from "../data/services";

export default function Navbar({ onOpenEnquiry, onOpenService }) {
  const [open, setOpen] = useState(false);
  const [dropdown, setDropdown] = useState(false);
  const { pathname, hash } = useLocation();

  const closeAll = () => {
    setOpen(false);
    setDropdown(false);
  };

  // Mobile menu khula ho aur page scroll ho, to menu band
  useEffect(() => {
    if (!open) return;
    const startY = window.scrollY;
    const onScroll = () => {
      if (Math.abs(window.scrollY - startY) > 10) {
        setOpen(false);
        setDropdown(false);
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [open]);

  const linkClass = (active) =>
    `border-b-2 py-1 text-sm font-medium transition hover:text-brand-orange ${
      active ? "border-brand-orange text-white" : "border-transparent text-soft"
    }`;

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-navy/90 backdrop-blur">
      <nav className="container-x flex h-[72px] items-center justify-between">
        <Link to="/#home" onClick={closeAll} aria-label="Swametra home">
          <Logo />
        </Link>

        <button className="xl:hidden" onClick={() => { setOpen(!open); setDropdown(false); }} aria-label="Toggle menu" aria-expanded={open}>
          {open ? <X /> : <Menu />}
        </button>

        <div
          className={`${open ? "visible translate-y-0 opacity-100" : "invisible -translate-y-2 opacity-0"} flex transition-all duration-300 xl:visible xl:translate-y-0 xl:opacity-100 xl:transition-none absolute inset-x-0 top-[72px] max-h-[calc(100dvh-72px)] flex-col items-start gap-4 overflow-y-auto overscroll-contain border-b border-white/10 bg-navy p-5 xl:static xl:flex xl:max-h-none xl:flex-row xl:items-center xl:gap-5 xl:overflow-visible xl:border-0 xl:bg-transparent xl:p-0`}
        >
          <Link to="/#home" onClick={closeAll} className={linkClass(pathname === "/" && hash !== "#about" && hash !== "#contact")}>Home</Link>
          <Link to="/#about" onClick={closeAll} className={linkClass(pathname === "/about" || hash === "#about")}>About</Link>

          <div className="relative w-full xl:w-auto" onMouseLeave={() => !open && setDropdown(false)}>
            <button
              className={`${linkClass(false)} flex items-center gap-1`}
              onClick={() => setDropdown(!dropdown)}
              aria-expanded={dropdown}
            >
              Services <ChevronDown size={14} className={`transition ${dropdown ? "rotate-180" : ""}`} />
            </button>
            {dropdown && (
              <div className="pt-2 xl:absolute xl:left-0 xl:top-full">
                <ul className="w-full rounded-xl border border-brand-blue/40 bg-navy-card p-2 xl:w-64">
                  {services.map((service) => (
                    <li key={service.id}>
                      <button
                        className="w-full rounded-lg px-3 py-2 text-left text-sm text-soft hover:bg-brand-blue/20 hover:text-white"
                        onClick={() => {
                          closeAll();
                          onOpenService(service);
                        }}
                      >
                        {service.title}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          <Link to="/portfolio" onClick={closeAll} className={linkClass(pathname.startsWith("/portfolio"))}>Portfolio</Link>
          <Link to="/minds-behind-swametra" onClick={closeAll} className={linkClass(pathname === "/minds-behind-swametra")}>The Minds Behind Swametra</Link>
          <Link to="/careers" onClick={closeAll} className={linkClass(pathname === "/careers")}>Careers</Link>
          <Link to="/#contact" onClick={closeAll} className={linkClass(hash === "#contact")}>Contact</Link>

          <button className="btn-orange xl:hidden" onClick={() => { closeAll(); onOpenEnquiry("talk"); }}>
            Let's Talk <ArrowRight size={16} />
          </button>
        </div>

        <button className="btn-orange hidden! xl:inline-flex!" onClick={() => onOpenEnquiry("talk")}>
          Let's Talk <ArrowRight size={16} />
        </button>
      </nav>
    </header>
  );
}