import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <section className="flex min-h-[70vh] items-center bg-navy bp-grid pt-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <p className="font-mono-label text-[11px] text-accent-light">Error 404</p>
        <h1 className="mt-4 font-display text-[40px] font-semibold text-paper sm:text-[56px]">Page not found</h1>
        <p className="mt-4 max-w-md text-steel-light">The page you're looking for doesn't exist or has moved.</p>
        <Link to="/" className="mt-8 inline-block rounded-sm bg-accent px-6 py-3.5 font-mono-label text-[12px] text-navy hover:bg-accent-light">
          Back to home
        </Link>
      </div>
    </section>
  );
}
