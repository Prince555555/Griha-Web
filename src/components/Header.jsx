import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Menu, X, Phone } from "lucide-react";
import { CONTACT, NAV_LINKS } from "../data";
import logoMark from "../assets/logo/logo-mark.png";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const tel = `tel:${CONTACT.phone1.replace(/[^0-9+]/g, "")}`;

  return (
    <header
      className={`fixed left-0 right-0 top-0 z-50 border-b bg-paper/95 backdrop-blur transition-shadow duration-300 ${
        scrolled ? "border-mist-2 shadow-[0_6px_24px_-12px_rgba(13,24,64,0.25)]" : "border-transparent"
      }`}
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex h-[76px] items-center justify-between">
          <Link to="/" className="flex shrink-0 items-center gap-3" aria-label="Griha Design & Construction — home">
            <img src={logoMark} alt="" className="h-12 w-auto" />
            <span className="flex h-12 flex-col justify-between">
              <span className="font-display text-[23px] font-bold leading-[0.95] tracking-tight text-brand">GRIHA DESIGN</span>
              <span className="font-mono-label block w-0 min-w-full whitespace-nowrap text-[8.5px] font-medium leading-none text-steel [text-align-last:justify]">
                &amp; Construction Pvt. Ltd.
              </span>
            </span>
          </Link>

          <nav className="hidden items-center gap-9 lg:flex">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                to={{ pathname: "/", hash: link.href }}
                className="font-mono-label text-[11px] text-ink/80 transition-colors hover:text-accent-deep"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="hidden items-center gap-5 lg:flex">
            <a href={tel} className="flex items-center gap-2 text-sm font-medium text-brand transition-colors hover:text-accent-deep">
              <Phone size={15} className="text-accent" />
              {CONTACT.phone2}
            </a>
            <Link
              to={{ pathname: "/", hash: "#contact" }}
              className="rounded-sm bg-accent px-5 py-2.5 font-mono-label text-[11px] font-semibold text-navy transition-colors hover:bg-accent-light"
            >
              Get A Quote
            </Link>
          </div>

          <button
            className="text-brand lg:hidden"
            onClick={() => setMenuOpen((v) => !v)}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="border-t border-mist-2 bg-paper px-5 pb-6 pt-4 lg:hidden">
          <nav className="flex flex-col">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                to={{ pathname: "/", hash: link.href }}
                onClick={() => setMenuOpen(false)}
                className="font-mono-label border-b border-mist-2 py-3.5 text-[12px] text-ink hover:text-accent-deep"
              >
                {link.label}
              </Link>
            ))}
          </nav>
          <Link
            to={{ pathname: "/", hash: "#contact" }}
            onClick={() => setMenuOpen(false)}
            className="mt-5 block rounded-sm bg-accent px-5 py-3 text-center font-mono-label text-[11px] font-semibold text-navy"
          >
            Get A Quote
          </Link>
        </div>
      )}
    </header>
  );
}
