"use client";

import { useEffect, useState } from "react";
import { ArrowUpRight, Phone } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Wordmark } from "@/components/wordmark";
import { cn } from "@/lib/utils";
import { booking, business, nav } from "@/content/site";

/** Scroll distance at which the bar tightens up and firms its background. */
const COMPACT_AT = 24;

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const reduce = useReducedMotion();

  // The bar is always on screen; it only changes size and weight on scroll.
  useEffect(() => {
    let frame = 0;

    // However many scroll events fire, do one layout read per frame.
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
        {/* The bar is a floating pill: inset from the viewport edges, curved and
            frosted, held to the same `shell` measure as the sections so its
            edges line up with the page's text columns. Once the reader scrolls
            it tightens to a narrower measure but stays in view. */}
        <div
          className={cn(
            "mx-auto flex items-center justify-between gap-4 rounded-full border backdrop-blur-md transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]",
            "md:grid md:grid-cols-[auto_minmax(0,1fr)_auto] md:gap-8",
            scrolled || open
              ? "h-14 max-w-[88rem] border-linen bg-cream/95 px-4 shadow-[0_18px_44px_-28px_rgba(43,32,29,0.55)] md:h-[3.75rem] md:max-w-[58rem] md:px-5"
              : "h-14 max-w-[88rem] border-linen/70 bg-cream/70 px-4 shadow-[0_10px_30px_-24px_rgba(43,32,29,0.45)] md:h-16 md:px-5",
          )}
        >
          <a href="#top" aria-label={`${business.name} — home`} className="shrink-0">
            <Wordmark priority alt="" />
          </a>

          <nav aria-label="Primary" className="hidden min-w-0 items-center justify-center gap-7 md:flex lg:gap-9">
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

          <div className="hidden md:flex md:justify-end">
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
            className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-stone/25 text-espresso transition-colors hover:border-espresso/40 md:hidden"
          >
            {/* Three bars that fold into a cross, so the icon never swaps out. */}
            <span aria-hidden className="relative flex h-3.5 w-5 flex-col justify-between">
              <span
                className={cn(
                  "h-[2px] w-full rounded-full bg-current transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none",
                  open && "translate-y-[6px] rotate-45",
                )}
              />
              <span
                className={cn(
                  "h-[2px] w-full rounded-full bg-current transition-opacity duration-200 motion-reduce:transition-none",
                  open && "opacity-0",
                )}
              />
              <span
                className={cn(
                  "h-[2px] w-full rounded-full bg-current transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none",
                  open && "-translate-y-[6px] -rotate-45",
                )}
              />
            </span>
          </button>
        </div>

        <AnimatePresence>
          {open ? (
            <motion.div
              id="mobile-nav"
              key="mobile-nav"
              initial={reduce ? { opacity: 1 } : { opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduce ? { opacity: 1 } : { opacity: 0, y: -10 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="mt-2 rounded-[1.75rem] border border-linen bg-cream/95 p-2 shadow-[0_24px_60px_-30px_rgba(43,32,29,0.6)] backdrop-blur-md md:hidden"
            >
              <nav aria-label="Mobile" className="flex flex-col">
                {nav.map((item, index) => (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={() => setOpen(false)}
                    style={{ animationDelay: `${index * 0.04}s` }}
                    className="animate-menu-row flex min-h-12 items-center border-b border-linen/80 px-2 font-serif text-title text-espresso transition-colors hover:text-plum"
                  >
                    {item.label}
                  </a>
                ))}

                <div className="mt-4 flex flex-col gap-3 p-1 pb-2">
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
      </div>
    </header>
  );
}
