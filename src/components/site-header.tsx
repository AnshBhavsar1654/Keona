"use client";

import { useEffect, useState } from "react";
import { ArrowUpRightIcon, PhoneIcon, XIcon } from "@phosphor-icons/react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Wordmark } from "@/components/wordmark";
import { cn } from "@/lib/utils";
import { buttonPrimary, buttonSecondary } from "@/lib/ui";
import { booking, business, nav } from "@/content/site";

/** Scroll distance at which the bar firms its background. */
const COMPACT_AT = 24;
const EASE = [0.22, 1, 0.36, 1] as const;

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [current, setCurrent] = useState<string | null>(null);
  const reduce = useReducedMotion();

  // Firm the bar once the page scrolls. One layout read per frame at most.
  useEffect(() => {
    let frame = 0;
    const read = () => {
      frame = 0;
      setScrolled(window.scrollY > COMPACT_AT);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(read);
    };
    read();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  // Mark the section in view as the current nav item.
  useEffect(() => {
    const sections = nav
      .map((item) => document.querySelector<HTMLElement>(item.href))
      .filter((el): el is HTMLElement => el !== null);
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setCurrent(`#${entry.target.id}`);
        }
      },
      // A thin band across the upper middle of the viewport acts as the trigger line.
      { rootMargin: "-40% 0px -55% 0px" },
    );
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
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
    <header className="fixed inset-x-0 top-0 z-50 pt-3 md:pt-4">
      <div className="shell animate-nav-in motion-reduce:animate-none">
        {/* Floating bar: inset from the top edge, sized to its content on wide
            screens, translucent over a background blur. Radius 16px with 8px
            padding, so inner controls take 8px (nested radius rule). */}
        <div
          className={cn(
            "relative z-20 mx-auto flex items-center justify-between gap-4 rounded-2xl border p-2 pl-3 backdrop-blur-md transition-[background-color,border-color] duration-500 lg:w-fit lg:gap-6",
            scrolled || open ? "border-linen bg-cream/95 shadow-lg shadow-espresso/10" : "border-linen/70 bg-cream/75",
          )}
        >
          <a href="#top" aria-label={`${business.name}, back to top`} className="shrink-0 rounded-lg">
            <Wordmark priority alt="" size="sm" />
          </a>

          <nav aria-label="Primary" className="hidden items-center gap-1 lg:flex">
            {nav.map((item) => {
              const isCurrent = current === item.href;
              return (
                <a
                  key={item.href}
                  href={item.href}
                  aria-current={isCurrent ? "true" : undefined}
                  className={cn(
                    "title-4 rounded-lg px-3 py-2 transition-colors duration-300",
                    isCurrent ? "bg-espresso/5 text-espresso" : "text-stone hover:bg-espresso/5 hover:text-espresso",
                  )}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          <a
            href="#contact"
            className="button-sm hidden min-h-10 items-center rounded-lg bg-espresso px-3 py-2 text-cream transition-[background-color,transform] duration-300 hover:bg-plum active:scale-[0.98] lg:inline-flex"
          >
            {booking.primaryLabel}
          </a>

          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? "Close menu" : "Open menu"}
            className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-lg text-espresso transition-colors duration-300 hover:bg-espresso/5 lg:hidden"
          >
            {/* Two bars that rotate into a cross, so the icon never swaps out. */}
            <span aria-hidden className="relative block h-3 w-5">
              <span
                className={cn(
                  "absolute inset-x-0 top-0 h-0.5 rounded-full bg-current transition-transform duration-500 motion-reduce:transition-none",
                  open && "translate-y-[5px] rotate-45",
                )}
              />
              <span
                className={cn(
                  "absolute inset-x-0 bottom-0 h-0.5 rounded-full bg-current transition-transform duration-500 motion-reduce:transition-none",
                  open && "-translate-y-[5px] -rotate-45",
                )}
              />
            </span>
          </button>
        </div>
      </div>

      {/* Mobile menu: a full-height panel behind the bar, not a dropdown. */}
      <AnimatePresence>
        {open ? (
          <motion.div
            id="mobile-nav"
            key="mobile-nav"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3, ease: EASE }}
            className="fixed inset-0 z-10 bg-paper/95 backdrop-blur-xl lg:hidden"
          >
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="button-sm absolute right-4 top-4 z-30 inline-flex min-h-11 items-center gap-2 rounded-lg border border-linen bg-cream px-3 py-2 text-espresso shadow-sm shadow-espresso/10 transition-colors duration-300 hover:bg-sand sm:right-8"
            >
              <XIcon className="h-4 w-4" aria-hidden />
              Close
            </button>
            <nav aria-label="Mobile" className="shell flex h-full flex-col pb-8 pt-24">
              <ul className="flex flex-col">
                {nav.map((item, index) => (
                  <motion.li
                    key={item.href}
                    initial={reduce ? { opacity: 0 } : { opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    // 60ms between items, whole sequence capped at 400ms.
                    transition={{ duration: 0.5, ease: EASE, delay: Math.min(index * 0.06, 0.4) }}
                  >
                    <a
                      href={item.href}
                      onClick={() => setOpen(false)}
                      aria-current={current === item.href ? "true" : undefined}
                      className={cn(
                        "heading-5 flex min-h-12 items-center border-b border-linen py-3 transition-colors duration-300 hover:text-plum",
                        current === item.href ? "text-plum" : "text-espresso",
                      )}
                    >
                      {item.label}
                    </a>
                  </motion.li>
                ))}
              </ul>

              <motion.div
                initial={reduce ? { opacity: 0 } : { opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, ease: EASE, delay: 0.4 }}
                className="mt-auto flex flex-col gap-3"
              >
                <a href="#contact" onClick={() => setOpen(false)} className={buttonPrimary}>
                  {booking.primaryLabel}
                  <ArrowUpRightIcon className="h-4 w-4" aria-hidden />
                </a>
                <a href={`tel:${booking.phone.tel}`} className={buttonSecondary}>
                  <PhoneIcon className="h-4 w-4" aria-hidden />
                  {booking.phone.label}
                </a>
              </motion.div>
            </nav>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
