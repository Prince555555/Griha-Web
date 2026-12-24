import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowRight, ChevronLeft, ChevronRight, Mail, MapPin, Phone } from "lucide-react";
import { HERO_SLIDES, CONTACT } from "../data";
import SmartImage from "./SmartImage";

const AUTOPLAY_MS = 6500;

export default function Hero() {
  const [index, setIndex] = useState(0);
  const timerRef = useRef(null);

  const goTo = useCallback((i) => {
    setIndex((i + HERO_SLIDES.length) % HERO_SLIDES.length);
  }, []);

  const next = useCallback(() => goTo(index + 1), [goTo, index]);
  const prev = useCallback(() => goTo(index - 1), [goTo, index]);

  useEffect(() => {
    clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => goTo(index + 1), AUTOPLAY_MS);
    return () => clearTimeout(timerRef.current);
  }, [index, goTo]);

  const slide = HERO_SLIDES[index];
  const tel = `tel:${CONTACT.phone1.replace(/[^0-9+]/g, "")}`;

  return (
    <section id="top" className="relative min-h-[100svh] w-full overflow-hidden bg-brand">
      {HERO_SLIDES.map((s, i) => (
        <div
          key={s.title}
          className={`absolute inset-0 transition-opacity duration-[1400ms] ease-out ${i === index ? "opacity-100" : "opacity-0"}`}
          aria-hidden={i !== index}
        >
          <SmartImage src={s.image} alt="" label="SITE PHOTO" className="h-full w-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-r from-brand via-brand/70 to-brand/10" />
          <div className="absolute inset-0 bg-gradient-to-t from-brand/80 via-transparent to-brand/30" />
        </div>
      ))}

      {/* Blueprint grid overlay for texture */}
      <div className="absolute inset-0 bp-grid opacity-40 pointer-events-none" />

      <div className="relative z-10 mx-auto flex min-h-[100svh] max-w-7xl flex-col justify-center px-5 pb-28 pt-32 sm:px-8">
        <div className="max-w-2xl">
          <p className="font-mono-label mb-6 text-[13px] font-medium tracking-[0.1em] text-accent-light sm:text-[16px]">
            {slide.eyebrow}
          </p>
          <h1 className="text-balance font-display text-[40px] font-semibold leading-[1.08] text-paper sm:text-[54px] lg:text-[64px]">
            {slide.title}
          </h1>
          <p className="mt-6 max-w-lg text-[16px] leading-relaxed text-paper/85 sm:text-[17px]">{slide.copy}</p>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <a
              href="#contact"
              className="group flex items-center gap-2 rounded-sm bg-accent px-6 py-3.5 font-mono-label text-[12px] font-semibold text-navy transition-colors hover:bg-accent-light"
            >
              Contact Us
              <ArrowRight size={15} className="transition-transform group-hover:translate-x-1" />
            </a>
            <a
              href={tel}
              className="flex items-center gap-2 rounded-sm border border-white/30 px-6 py-3.5 font-mono-label text-[12px] text-paper transition-colors hover:border-accent hover:text-accent-light"
            >
              <Phone size={14} />
              Call Now
            </a>
          </div>

          <ul className="mt-10 flex flex-col gap-3 border-t border-white/20 pt-6 text-[14.5px] text-paper/90 sm:flex-row sm:flex-wrap sm:gap-x-9">
            <li>
              <a href={tel} className="flex items-center gap-2.5 hover:text-accent-light">
                <Phone size={16} className="text-accent-light" /> {CONTACT.phone1} <span className="text-white/40">|</span> {CONTACT.phone2}
              </a>
            </li>
            <li>
              <a href={`mailto:${CONTACT.email}`} className="flex items-center gap-2.5 break-all hover:text-accent-light">
                <Mail size={16} className="shrink-0 text-accent-light" /> {CONTACT.email}
              </a>
            </li>
            <li className="hidden sm:block">
              <a href={CONTACT.mapUrl} target="_blank" rel="noreferrer" className="flex items-center gap-2.5 hover:text-accent-light">
                <MapPin size={16} className="text-accent-light" /> {CONTACT.address}
              </a>
            </li>
          </ul>
        </div>
      </div>

      {/* Carousel controls */}
      <div className="absolute bottom-8 left-5 right-5 z-10 flex items-center justify-between sm:left-8 sm:right-8">
        <div className="flex items-center gap-3 font-mono-label text-[11px] text-steel-light">
          <span className="text-accent-light">{String(index + 1).padStart(2, "0")}</span>
          <span className="h-px w-8 bg-steel-light/40" />
          <span>{String(HERO_SLIDES.length).padStart(2, "0")}</span>
        </div>

        <div className="flex items-center gap-2">
          {HERO_SLIDES.map((s, i) => (
            <button
              key={s.title}
              onClick={() => goTo(i)}
              aria-label={`Go to slide ${i + 1}`}
              className={`h-1.5 rounded-full transition-all ${i === index ? "w-7 bg-accent" : "w-1.5 bg-white/30 hover:bg-white/50"}`}
            />
          ))}
        </div>

        <div className="hidden items-center gap-2 sm:flex">
          <button onClick={prev} aria-label="Previous slide" className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 text-paper transition-colors hover:border-accent hover:text-accent-light">
            <ChevronLeft size={17} />
          </button>
          <button onClick={next} aria-label="Next slide" className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 text-paper transition-colors hover:border-accent hover:text-accent-light">
            <ChevronRight size={17} />
          </button>
        </div>
      </div>
    </section>
  );
}
