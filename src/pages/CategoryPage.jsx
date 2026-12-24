import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { CATEGORIES, getCategory } from "../lib/projects";
import { ProjectCard } from "../components/Work";
import { ProjectLightbox } from "../components/Lightbox";
import NotFound from "./NotFound";

export default function CategoryPage() {
  const { category } = useParams();
  const cat = getCategory(category);
  const [open, setOpen] = useState(null);
  if (!cat) return <NotFound />;

  return (
    <>
      <section className="bg-navy bp-grid pb-14 pt-32 sm:pt-36">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <nav aria-label="Breadcrumb" className="font-mono-label flex items-center gap-2 text-[10px] text-steel-light">
            <Link to="/" className="hover:text-accent-light">Home</Link>
            <span>/</span>
            <Link to={{ pathname: "/", hash: "#work" }} className="hover:text-accent-light">Our Work</Link>
            <span>/</span>
            <span className="text-accent-light">{cat.label}</span>
          </nav>
          <h1 className="mt-6 font-display text-[40px] font-semibold leading-tight text-paper sm:text-[56px]">{cat.label}</h1>
          <p className="mt-4 max-w-xl text-[15.5px] leading-relaxed text-steel-light">{cat.blurb}</p>

          <div className="mt-8 flex flex-wrap gap-1.5 sm:gap-2">
            {CATEGORIES.map((c) => (
              <Link
                key={c.slug}
                to={`/work/${c.slug}`}
                aria-current={c.slug === cat.slug ? "page" : undefined}
                className={`font-mono-label border px-3 py-2.5 text-[10px] transition-colors sm:px-4 sm:text-[11px] ${
                  c.slug === cat.slug
                    ? "border-accent bg-accent text-navy"
                    : "border-white/15 text-steel-light hover:border-white/40 hover:text-paper"
                }`}
              >
                {c.label}
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-navy pb-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {cat.projects.map((p, i) => (
              <ProjectCard key={p.id} project={p} i={i} onOpen={() => setOpen(p)} />
            ))}
          </div>

          <div className="mt-16 flex flex-col items-center justify-between gap-6 border-t border-white/10 pt-10 sm:flex-row">
            <Link to={{ pathname: "/", hash: "#work" }} className="group inline-flex items-center gap-2 font-mono-label text-[12px] text-steel-light hover:text-accent-light">
              <ArrowLeft size={15} className="transition-transform group-hover:-translate-x-1" />
              Back to home
            </Link>
            <Link to={{ pathname: "/", hash: "#contact" }} className="group inline-flex items-center gap-2 rounded-sm bg-accent px-7 py-3.5 font-mono-label text-[12px] text-navy transition-colors hover:bg-accent-light">
              Start a similar project
              <ArrowRight size={15} className="transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </div>
      </section>

      <ProjectLightbox key={open?.id} project={open} onClose={() => setOpen(null)} />
    </>
  );
}
