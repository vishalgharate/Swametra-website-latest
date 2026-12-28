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
    `w-full rounded-lg px-3 py-3 text-left text-sm font-medium transition duration-300 hover:text-brand-orange min-[900px]:w-auto min-[900px]:whitespace-nowrap min-[900px]:rounded-none min-[900px]:border-b-2 min-[900px]:px-0 min-[900px]:py-1 min-[900px]:text-[13px] xl:text-sm ${
      active
        ? "bg-brand-blue/20 text-white min-[900px]:border-brand-orange min-[900px]:bg-transparent"
        : "text-soft min-[900px]:border-transparent"
    }`;

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-navy">
      <nav className="container-x flex h-[68px] items-center justify-between gap-3">
        <Link to="/#home" onClick={closeAll} aria-label="Swametra home" className="shrink-0 [&>span]:h-14">
          <Logo />
        </Link>

        <button
          className="-mr-2 grid size-11 place-items-center rounded-lg transition hover:bg-white/10 min-[900px]:hidden"
          onClick={() => { setOpen(!open); setDropdown(false); }}
          aria-label="Toggle menu"
          aria-expanded={open}
        >
          {open ? <X size={26} /> : <Menu size={26} />}
        </button>

        <button className="btn-orange order-3 shrink-0 hidden! min-[900px]:inline-flex!" onClick={() => onOpenEnquiry("talk")}>
          Let's Talk <ArrowRight size={16} />
        </button>

        <div
          className={`${open ? "visible translate-y-0 opacity-100" : "invisible -translate-y-2 opacity-0"} absolute inset-x-0 top-full flex max-h-[calc(100dvh-69px)] flex-col gap-1 overflow-y-auto overscroll-contain border-b border-white/10 bg-navy p-4 shadow-2xl transition-all duration-300 min-[900px]:visible min-[900px]:static min-[900px]:order-2 min-[900px]:max-h-none min-[900px]:translate-y-0 min-[900px]:flex-row min-[900px]:items-center min-[900px]:gap-4 min-[900px]:overflow-visible min-[900px]:border-0 min-[900px]:bg-transparent min-[900px]:p-0 min-[900px]:opacity-100 min-[900px]:shadow-none min-[900px]:transition-none xl:gap-6`}
        >
          <Link to="/#home" onClick={closeAll} className={linkClass(pathname === "/" && hash !== "#about" && hash !== "#contact")}>Home</Link>
          <Link to="/#about" onClick={closeAll} className={linkClass(pathname === "/about" || hash === "#about")}>About</Link>

          <div className="relative w-full min-[900px]:w-auto" onMouseLeave={() => !open && setDropdown(false)}>
            <button
              className={`${linkClass(false)} flex items-center gap-1`}
              onClick={() => setDropdown(!dropdown)}
              aria-expanded={dropdown}
            >
              Services <ChevronDown size={14} className={`transition ${dropdown ? "rotate-180" : ""}`} />
            </button>
            {dropdown && (
              <div className="pt-1 min-[900px]:absolute min-[900px]:left-0 min-[900px]:top-full min-[900px]:z-10 min-[900px]:pt-3">
                <ul className="w-full rounded-xl border border-brand-blue/40 bg-navy-card p-2 min-[900px]:w-64">
                  {services.map((service) => (
                    <li key={service.id}>
                      <button
                        className="w-full rounded-lg px-3 py-2 text-left text-sm text-soft transition hover:bg-brand-blue/20 hover:text-white"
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

          <button className="btn-orange mt-2 shrink-0 min-[900px]:hidden!" onClick={() => { closeAll(); onOpenEnquiry("talk"); }}>
            Let's Talk <ArrowRight size={16} />
          </button>
        </div>
      </nav>
    </header>
  );
}