import { useState } from "react";
import { useReveal } from "../hooks/useReveal";
import { ONGOING } from "../lib/projects";
import Carousel from "./Carousel";
import { ProjectCard } from "./Work";
import { ProjectLightbox } from "./Lightbox";

export default function Ongoing() {
  const [open, setOpen] = useState(null);
  const headingRef = useReveal();
  if (!ONGOING.length) return null;

  return (
    <section id="ongoing" className="relative bg-paper py-20 sm:py-28">
      <div className="bp-grid-light pointer-events-none absolute inset-0 opacity-60" />
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <div ref={headingRef} className="reveal max-w-xl">
          <p className="font-mono-label mb-4 text-[11px] text-accent-deep">Ongoing Projects</p>
          <h2 className="font-display text-[32px] font-semibold leading-tight text-ink sm:text-[40px]">
            Currently taking shape on site
          </h2>
          <p className="mt-4 text-[15px] leading-relaxed text-steel">
            A look at the buildings our engineers and site teams are working on right now.
          </p>
        </div>

        <div className="mt-12">
          <Carousel
            ariaLabel="Ongoing projects"
            items={ONGOING}
            tone="light"
            renderItem={(p, i) => <ProjectCard project={p} i={i} tone="light" animate={false} onOpen={() => setOpen(p)} />}
          />
        </div>
      </div>

      <ProjectLightbox key={open?.id} project={open} onClose={() => setOpen(null)} />
    </section>
  );
}
