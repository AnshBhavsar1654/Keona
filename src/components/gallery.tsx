"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { CaretLeftIcon, CaretRightIcon, XIcon } from "@phosphor-icons/react";
import { Reveal } from "@/components/reveal";
import { business, galleryItems, type GalleryCategory } from "@/content/site";
import { textLink } from "@/lib/ui";
import { cn } from "@/lib/utils";

type Filter = "All" | GalleryCategory;

/** Only offer filters for categories that actually have photos. */
const filters: Filter[] = ["All", ...new Set(galleryItems.map((item) => item.category))];

export function Gallery() {
  const [filter, setFilter] = useState<Filter>("All");
  // Fade the grid only after the visitor changes filter, never on first paint.
  const [filtered, setFiltered] = useState(false);
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const openerRef = useRef<HTMLElement | null>(null);
  const isOpen = activeIndex !== null;

  const visible = useMemo(
    () => (filter === "All" ? galleryItems : galleryItems.filter((item) => item.category === filter)),
    [filter],
  );

  const open = (index: number, opener: HTMLElement) => {
    openerRef.current = opener;
    setActiveIndex(index);
  };

  const close = useCallback(() => setActiveIndex(null), []);

  const step = useCallback(
    (delta: number) =>
      setActiveIndex((current) => (current === null ? current : (current + delta + visible.length) % visible.length)),
    [visible.length],
  );

  // Open/close side effects: scroll lock, initial focus, focus restore.
  useEffect(() => {
    if (!isOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    const opener = openerRef.current;
    return () => {
      document.body.style.overflow = previousOverflow;
      opener?.focus();
    };
  }, [isOpen]);

  // Keyboard: Escape, arrows, and a Tab trap inside the dialog.
  useEffect(() => {
    if (!isOpen) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") close();
      else if (event.key === "ArrowRight") step(1);
      else if (event.key === "ArrowLeft") step(-1);
      else if (event.key === "Tab" && dialogRef.current) {
        const focusable = dialogRef.current.querySelectorAll<HTMLElement>("button, a[href]");
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (!first || !last) return;
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isOpen, close, step]);

  const active = activeIndex === null ? null : visible[activeIndex];

  return (
    <section id="gallery" aria-labelledby="gallery-heading" className="scroll-mt-24">
      <div className="shell section-y">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-6">
            <Reveal>
              <h2 id="gallery-heading" className="heading-2 text-espresso">
                Work by Keona
              </h2>
            </Reveal>
          </div>
          <div className="lg:col-span-5 lg:col-start-8">
            <Reveal delay={0.1}>
              <a
                href={business.instagram.url}
                target="_blank"
                rel="noopener noreferrer"
                className={`${textLink} min-h-11`}
              >
                See Keona’s latest work on Instagram
                <span className="sr-only">(opens in a new tab)</span>
              </a>
            </Reveal>
          </div>
        </div>

        <div className="mt-10 flex flex-wrap gap-2" role="group" aria-label="Filter gallery by service">
          {filters.map((value) => {
            const pressed = filter === value;
            return (
              <button
                key={value}
                type="button"
                aria-pressed={pressed}
                onClick={() => {
                  setFilter(value);
                  setFiltered(true);
                }}
                className={cn(
                  "title-4 min-h-11 rounded-full border px-4 py-2 transition-colors duration-300",
                  pressed
                    ? "border-espresso bg-espresso text-cream"
                    : "border-stone/25 text-stone hover:border-espresso hover:text-espresso",
                )}
              >
                {value}
              </button>
            );
          })}
        </div>

        <motion.ul
          key={filter}
          initial={filtered ? { opacity: 0 } : false}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="mt-8 grid auto-rows-[11rem] grid-cols-2 gap-3 md:auto-rows-[15rem] md:grid-cols-4 md:gap-4 lg:auto-rows-[18rem] lg:gap-6"
        >
          {visible.map((item, index) => (
            <li key={item.src} className="min-h-0">
              <button
                type="button"
                onClick={(event) => open(index, event.currentTarget)}
                className="group relative h-full w-full overflow-hidden rounded-2xl bg-sand text-left transition-transform duration-300 active:scale-[0.98]"
                aria-label={`View larger: ${item.alt}`}
              >
                <Image
                  src={item.src}
                  alt=""
                  fill
                  sizes="(min-width: 768px) 25vw, 50vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105 motion-reduce:transition-none"
                />
                <span
                  aria-hidden
                  className="caption-2 absolute inset-x-0 bottom-0 translate-y-2 bg-espresso/75 p-4 text-cream opacity-0 transition-[opacity,transform] duration-500 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100"
                >
                  <span className="caption-3 mb-1 block text-brass-light">{item.category}</span>
                  {item.alt}
                </span>
              </button>
            </li>
          ))}
        </motion.ul>
      </div>

      <AnimatePresence>
        {active ? (
          <motion.div
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-label={`Image ${(activeIndex ?? 0) + 1} of ${visible.length}: ${active.alt}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="dark-surface fixed inset-0 z-[60] flex items-center justify-center bg-espresso/90 p-4 backdrop-blur-sm md:p-10"
            onClick={(event) => {
              if (event.target === event.currentTarget) close();
            }}
          >
            <div className="relative flex max-h-full w-full max-w-4xl flex-col">
              <div className="relative aspect-[4/5] max-h-[78dvh] w-full overflow-hidden rounded-2xl md:aspect-[4/3]">
                <Image src={active.src} alt={active.alt} fill sizes="(min-width: 1024px) 60vw, 92vw" className="object-contain" />
              </div>
              <div className="mt-4 flex items-center justify-between gap-4 text-cream">
                <div>
                  <p className="body-6">
                    <span className="mr-3 text-brass-light">{active.category}</span>
                    {active.alt}
                  </p>
                  <a
                    href={active.sourceUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="title-4 mt-2 inline-flex min-h-11 items-center text-brass-light underline underline-offset-4 hover:text-cream"
                  >
                    Watch the original reel
                    <span className="sr-only"> on Instagram (opens in a new tab)</span>
                  </a>
                </div>
                <span aria-hidden className="caption-2 shrink-0 tabular-nums text-cream/70">
                  {(activeIndex ?? 0) + 1} / {visible.length}
                </span>
              </div>

              <button
                ref={closeRef}
                type="button"
                onClick={close}
                aria-label="Close image"
                className="absolute -top-12 right-0 inline-flex h-11 w-11 items-center justify-center rounded-full border border-cream/30 text-cream transition-colors duration-300 hover:bg-cream hover:text-espresso md:-right-16 md:top-0"
              >
                <XIcon className="h-5 w-5" aria-hidden />
              </button>
              {visible.length > 1 ? (
                <>
                  <button
                    type="button"
                    onClick={() => step(-1)}
                    aria-label="Previous image"
                    className="absolute left-2 top-[40%] inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-espresso/60 text-cream transition-colors duration-300 hover:bg-espresso"
                  >
                    <CaretLeftIcon className="h-5 w-5" aria-hidden />
                  </button>
                  <button
                    type="button"
                    onClick={() => step(1)}
                    aria-label="Next image"
                    className="absolute right-2 top-[40%] inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-espresso/60 text-cream transition-colors duration-300 hover:bg-espresso"
                  >
                    <CaretRightIcon className="h-5 w-5" aria-hidden />
                  </button>
                </>
              ) : null}
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </section>
  );
}
