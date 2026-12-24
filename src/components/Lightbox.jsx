import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";

/** Full-screen image viewer. items: [{src,title}], index: number|null */
export default function Lightbox({ items, index, onClose, onIndex }) {
  const closeRef = useRef(null);
  const open = index !== null && index !== undefined;
  const count = items.length;

  useEffect(() => {
    if (!open) return undefined;
    const prev = document.activeElement;
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") onIndex((index + 1) % count);
      if (e.key === "ArrowLeft") onIndex((index - 1 + count) % count);
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
      prev?.focus?.();
    };
  }, [open, index, count, onClose, onIndex]);

  if (!open) return null;
  const item = items[index];

  return (
    <div className="fixed inset-0 z-[100] flex flex-col bg-navy/95 backdrop-blur-sm" role="dialog" aria-modal="true" aria-label={item.title} onClick={onClose}>
      <div className="flex items-center justify-between px-5 py-4 sm:px-8" onClick={(e) => e.stopPropagation()}>
        <p className="font-mono-label text-[11px] text-steel-light">
          <span className="text-accent-light">{String(index + 1).padStart(2, "0")}</span> / {String(count).padStart(2, "0")}
        </p>
        <button ref={closeRef} onClick={onClose} aria-label="Close" className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 text-paper hover:border-accent hover:text-accent-light">
          <X size={18} />
        </button>
      </div>

      <div className="relative flex min-h-0 flex-1 items-center justify-center px-4 sm:px-20">
        <img src={item.src} alt={item.title} className="max-h-full max-w-full object-contain" onClick={(e) => e.stopPropagation()} />
        {count > 1 && (
          <>
            <button aria-label="Previous image" onClick={(e) => { e.stopPropagation(); onIndex((index - 1 + count) % count); }} className="absolute left-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-navy/60 text-paper hover:border-accent hover:text-accent-light sm:left-6">
              <ChevronLeft size={20} />
            </button>
            <button aria-label="Next image" onClick={(e) => { e.stopPropagation(); onIndex((index + 1) % count); }} className="absolute right-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-navy/60 text-paper hover:border-accent hover:text-accent-light sm:right-6">
              <ChevronRight size={20} />
            </button>
          </>
        )}
      </div>

      <p className="px-5 py-5 text-center font-display text-[17px] font-medium text-paper" onClick={(e) => e.stopPropagation()}>{item.title}</p>
    </div>
  );
}

/** Opens a project's photos in the viewer. Pass the project (or null to stay closed). */
export function ProjectLightbox({ project, onClose }) {
  const [index, setIndex] = useState(0);
  if (!project) return null;
  return <Lightbox key={project.id} items={project.images} index={index} onClose={onClose} onIndex={setIndex} />;
}
