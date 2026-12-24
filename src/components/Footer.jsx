import { Link } from "react-router-dom";
import { CONTACT, NAV_LINKS } from "../data";
import { CATEGORIES } from "../lib/projects";
import logoFullLight from "../assets/logo/logo-full-light.png";

const FacebookIcon = (props) => (
  <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
    <path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14C17.17 2.1 15.93 2 14.62 2 11.9 2 10 3.66 10 6.7v2.8H7v4h3V22h4v-8.5Z" />
  </svg>
);

const InstagramIcon = (props) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" {...props}>
    <rect x="3" y="3" width="18" height="18" rx="5" />
    <circle cx="12" cy="12" r="4" />
    <circle cx="17.2" cy="6.8" r="1.1" fill="currentColor" stroke="none" />
  </svg>
);

const MessageCircle = (props) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" {...props}>
    <path d="M21 12a8.5 8.5 0 0 1-8.5 8.5c-1.35 0-2.62-.32-3.74-.9L3 21l1.44-5.4A8.5 8.5 0 1 1 21 12Z" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const social = "flex h-9 w-9 items-center justify-center border border-white/15 text-steel-light transition-colors hover:border-accent hover:text-accent-light";

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-navy-2 pb-8 pt-16">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <Link to="/" aria-label="Griha Design & Construction — home">
              <img src={logoFullLight} alt="Griha Design & Construction Pvt. Ltd." className="h-24 w-auto" />
            </Link>
            <p className="mt-5 max-w-xs text-[13.5px] leading-relaxed text-steel-light">
              Building dreams with quality, innovation and precision — from architectural design
              to construction and handover.
            </p>
            <div className="mt-6 flex items-center gap-3">
              <a href={CONTACT.facebook} target="_blank" rel="noreferrer" aria-label="Facebook" className={social}>
                <FacebookIcon className="h-[15px] w-[15px]" />
              </a>
              <a href={CONTACT.instagram} target="_blank" rel="noreferrer" aria-label="Instagram" className={social}>
                <InstagramIcon className="h-[15px] w-[15px]" />
              </a>
              <a href={CONTACT.whatsapp} target="_blank" rel="noreferrer" aria-label="WhatsApp" className={social}>
                <MessageCircle className="h-[15px] w-[15px]" />
              </a>
            </div>
          </div>

          <div>
            <p className="font-mono-label mb-5 text-[10px] text-accent-light">Quick Links</p>
            <ul className="flex flex-col gap-3">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <Link to={{ pathname: "/", hash: link.href }} className="text-[13.5px] text-steel-light transition-colors hover:text-paper">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="font-mono-label mb-5 text-[10px] text-accent-light">Our Work</p>
            <ul className="flex flex-col gap-3">
              {CATEGORIES.map((c) => (
                <li key={c.slug}>
                  <Link to={`/work/${c.slug}`} className="text-[13.5px] text-steel-light transition-colors hover:text-paper">
                    {c.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="font-mono-label mb-5 text-[10px] text-accent-light">Contact</p>
            <ul className="flex flex-col gap-3 text-[13.5px] text-steel-light">
              <li>{CONTACT.address}</li>
              <li>
                <a href={`tel:${CONTACT.phone1.replace(/[^0-9+]/g, "")}`} className="transition-colors hover:text-paper">
                  {CONTACT.phone1} | {CONTACT.phone2}
                </a>
              </li>
              <li>
                <a href={`mailto:${CONTACT.email}`} className="break-all transition-colors hover:text-paper">
                  {CONTACT.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 border-t border-white/10 pt-6">
          <div className="flex flex-col gap-3 text-[12px] text-steel-light sm:flex-row sm:items-center sm:justify-between">
            <p>© {new Date().getFullYear()} Griha Design &amp; Construction Pvt. Ltd. All rights reserved.</p>
            <p className="font-mono-label text-[10px]">Terms · Privacy · Cookies &nbsp;|&nbsp; Kathmandu, Nepal</p>
          </div>
          <p className="mt-5 text-center text-[12.5px] text-steel-light sm:text-right">
            Designed &amp; developed by{" "}
            <span className="font-display font-semibold tracking-wide text-accent-light">Graphic Gallery</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
