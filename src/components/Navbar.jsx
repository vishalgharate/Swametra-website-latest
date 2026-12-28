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
    `whitespace-nowrap border-b-2 py-1.5 text-sm font-medium transition-colors duration-200 lg:text-[13px] xl:text-sm hover:text-white ${
      active
        ? "border-brand-orange text-white"
        : "border-transparent text-soft hover:border-brand-orange/60"
    }`;

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-navy/95 backdrop-blur">
      <nav className="container-x flex h-[72px] items-center justify-between gap-4">
        <Link to="/#home" onClick={closeAll} aria-label="Swametra home" className="shrink-0">
          <Logo />
        </Link>

        {/* Hamburger: sirf 1024px se neeche */}
        <button
          className="rounded-lg border border-white/15 p-2 transition hover:bg-white/10 lg:hidden"
          onClick={() => { setOpen(!open); setDropdown(false); }}
          aria-label="Toggle menu"
          aria-expanded={open}
        >
          {open ? <X /> : <Menu />}
        </button>

        <div
          className={`${open ? "visible translate-y-0 opacity-100" : "invisible -translate-y-2 opacity-0"} absolute inset-x-0 top-[72px] flex max-h-[calc(100dvh-72px)] flex-col items-start gap-4 overflow-y-auto overscroll-contain border-b border-white/10 bg-navy p-5 transition-all duration-300 lg:visible lg:static lg:max-h-none lg:translate-y-0 lg:flex-row lg:items-center lg:gap-3.5 lg:overflow-visible lg:border-0 lg:bg-transparent lg:p-0 lg:opacity-100 lg:transition-none xl:gap-7`}
        >
          <Link to="/#home" onClick={closeAll} className={linkClass(pathname === "/" && hash !== "#about" && hash !== "#contact")}>Home</Link>
          <Link to="/#about" onClick={closeAll} className={linkClass(pathname === "/about" || hash === "#about")}>About</Link>

          <div className="relative w-full lg:w-auto" onMouseLeave={() => !open && setDropdown(false)}>
            <button
              className={`${linkClass(false)} flex items-center gap-1`}
              onClick={() => setDropdown(!dropdown)}
              aria-expanded={dropdown}
            >
              Services <ChevronDown size={14} className={`transition ${dropdown ? "rotate-180" : ""}`} />
            </button>
            {dropdown && (
              <div className="pt-2 lg:absolute lg:left-0 lg:top-full">
                <ul className="w-full rounded-xl border border-brand-blue/40 bg-navy-card p-2 shadow-xl lg:w-64">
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

          <button className="btn-orange lg:hidden!" onClick={() => { closeAll(); onOpenEnquiry("talk"); }}>
            Let's Talk <ArrowRight size={16} />
          </button>
        </div>

        <button
          className="btn-orange hidden! shrink-0 whitespace-nowrap lg:inline-flex! lg:px-4! lg:text-[13px]! xl:px-6! xl:text-sm!"
          onClick={() => onOpenEnquiry("talk")}
        >
          Let's Talk <ArrowRight size={16} />
        </button>
      </nav>
    </header>
  );
}
