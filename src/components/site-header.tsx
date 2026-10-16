"use client";

import { useEffect, useState } from "react";
import { Menu, X, Phone, ArrowUpRight } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Wordmark } from "@/components/wordmark";
import { cn } from "@/lib/utils";
import { booking, business, nav } from "@/content/site";

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const reduce = useReducedMotion();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Lock the page and allow Escape to close while the mobile menu is open.
  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-colors duration-300",
        scrolled || open ? "bg-paper/95 backdrop-blur-md" : "",
      )}
    >
      <div className="shell flex h-[4.5rem] items-center justify-between md:h-[5.25rem]">
        <a href="#top" aria-label={`${business.name} — home`} className="shrink-0">
          <Wordmark priority alt="" />
        </a>

        <nav aria-label="Primary" className="hidden items-center gap-7 md:flex lg:gap-9">
          {nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="group relative text-sm tracking-wide text-espresso/80 transition-colors hover:text-espresso"
            >
              {item.label}
              <span className="absolute -bottom-1 left-0 h-px w-0 bg-plum transition-all duration-300 group-hover:w-full" />
            </a>
          ))}
        </nav>

        <div className="hidden md:block">
          <a
            href="#contact"
            className="inline-flex items-center gap-2 rounded-full bg-espresso px-5 py-2.5 text-small font-medium tracking-wide text-cream transition-colors duration-300 hover:bg-plum"
          >
            {booking.primaryLabel}
          </a>
        </div>

        <button
          type="button"
          onClick={() => setOpen((value) => !value)}
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? "Close menu" : "Open menu"}
          className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-stone/25 text-espresso md:hidden"
        >
          {open ? <X className="h-5 w-5" aria-hidden /> : <Menu className="h-5 w-5" aria-hidden />}
        </button>
      </div>

      <AnimatePresence>
        {open ? (
          <motion.div
            id="mobile-nav"
            key="mobile-nav"
            initial={reduce ? { opacity: 1 } : { opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduce ? { opacity: 1 } : { opacity: 0, y: -8 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="bg-paper md:hidden"
          >
            <nav aria-label="Mobile" className="shell flex flex-col gap-1 py-6">
              {nav.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="py-3.5 font-serif text-title text-espresso"
                >
                  {item.label}
                </a>
              ))}

              <div className="mt-5 flex flex-col gap-3">
                <a
                  href="#contact"
                  onClick={() => setOpen(false)}
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-espresso px-5 py-3.5 text-sm font-medium text-cream"
                >
                  {booking.primaryLabel}
                  <ArrowUpRight className="h-4 w-4" aria-hidden />
                </a>
                <a
                  href={`tel:${booking.phone.tel}`}
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-stone/25 px-5 py-3.5 text-sm font-medium text-espresso"
                >
                  <Phone className="h-4 w-4" aria-hidden />
                  {booking.phone.label}
                </a>
              </div>
            </nav>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
