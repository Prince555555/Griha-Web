import { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { ArrowRight, CircleCheck, Phone } from "lucide-react";
import { CONTACT } from "../data";

const REDIRECT_SECONDS = 8;

/** Shown after the contact form is sent. Confirms receipt, then returns the visitor to the homepage. */
export default function ThankYou() {
  const { state } = useLocation();
  const navigate = useNavigate();
  const firstName = state?.name?.trim().split(/\s+/)[0];
  const [left, setLeft] = useState(REDIRECT_SECONDS);

  useEffect(() => {
    if (left <= 0) {
      navigate("/", { replace: true });
      return undefined;
    }
    const t = setTimeout(() => setLeft((l) => l - 1), 1000);
    return () => clearTimeout(t);
  }, [left, navigate]);

  return (
    <section className="relative flex min-h-[85vh] items-center bg-navy bp-grid px-5 pb-16 pt-32 sm:px-8">
      <div className="mx-auto w-full max-w-xl text-center">
        <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-accent text-navy shadow-[0_0_0_12px_rgba(223,126,49,0.18)]">
          <CircleCheck size={38} strokeWidth={1.8} />
        </div>

        <p className="font-mono-label mt-9 text-[11px] text-accent-light">Enquiry received</p>
        <h1 className="mt-3 font-display text-[34px] font-semibold leading-tight text-paper sm:text-[46px]">
          Thank you{firstName ? `, ${firstName}` : ""}!
        </h1>
        <p className="mx-auto mt-5 max-w-md text-[16px] leading-relaxed text-steel-light">
          We've received your message. An engineer from our team will get back to you within one working day.
        </p>

        <a
          href={`tel:${CONTACT.phone1.replace(/[^0-9+]/g, "")}`}
          className="mt-6 inline-flex items-center gap-2 text-[14px] text-paper/90 transition-colors hover:text-accent-light"
        >
          <Phone size={15} className="text-accent" /> Need us sooner? Call {CONTACT.phone1} | {CONTACT.phone2}
        </a>

        <div className="mx-auto mt-10 max-w-sm" aria-live="polite">
          <div className="h-1 overflow-hidden rounded-full bg-white/15">
            <div
              className="h-full bg-accent transition-[width] duration-1000 ease-linear"
              style={{ width: `${((REDIRECT_SECONDS - left) / REDIRECT_SECONDS) * 100}%` }}
            />
          </div>
          <p className="font-mono-label mt-3 text-[10.5px] text-steel-light">
            Taking you back to the homepage in {left}s
          </p>
        </div>

        <Link
          to="/"
          replace
          className="group mt-7 inline-flex items-center gap-2 rounded-sm bg-accent px-7 py-3.5 font-mono-label text-[12px] font-semibold text-navy transition-colors hover:bg-accent-light"
        >
          Go to homepage now
          <ArrowRight size={15} className="transition-transform group-hover:translate-x-1" />
        </Link>
      </div>
    </section>
  );
}
