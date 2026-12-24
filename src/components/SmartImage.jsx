import { useState } from "react";

/**
 * Renders a real photo when it loads; falls back to a branded blueprint-style
 * placeholder if the source fails (offline, hotlink blocked, file removed).
 */
export default function SmartImage({ src, alt, className = "", label, fallbackIcon: FallbackIcon }) {
  const [failed, setFailed] = useState(false);

  if (failed || !src) {
    return (
      <div
        className={`relative flex items-center justify-center overflow-hidden bg-navy-2 bp-grid ${className}`}
        role="img"
        aria-label={alt}
      >
        <div className="absolute inset-0 bg-gradient-to-br from-brand/25 via-transparent to-accent/20" />
        <div className="relative flex flex-col items-center gap-2 text-steel-light">
          {FallbackIcon ? <FallbackIcon size={28} strokeWidth={1.25} /> : null}
          {label ? <span className="font-mono-label text-[10px]">{label}</span> : null}
        </div>
      </div>
    );
  }

  return <img src={src} alt={alt} loading="lazy" className={className} onError={() => setFailed(true)} />;
}
