"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { Reveal } from "@/components/reveal";
import { galleryItems, galleryMeta, type GalleryCategory, type GalleryItem } from "@/content/site";
import { cn } from "@/lib/utils";

const spanClasses: Record<GalleryItem["span"], string> = {
  tall: "row-span-2",
  square: "row-span-1",
  wide: "col-span-2 row-span-1",
};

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
        const focusable = dialogRef.current.querySelectorAll<HTMLElement>("button");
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
    <section id="gallery" className="scroll-mt-28 bg-cream">
      <div className="shell py-20 md:py-28">
        <div className="grid gap-6 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <Reveal>
              <h2 className="max-w-[16ch] text-headline text-espresso">The work, up close.</h2>
            </Reveal>
          </div>
          <div className="lg:col-span-5 lg:col-start-8 lg:pt-2">
            <Reveal delay={0.1}>
              <p className="max-w-[44ch] text-lede text-stone">
                Sets, colour and finishes. Tap any image to see it full size — and follow the studio on Instagram for
                the latest work.
              </p>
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
                  "min-h-11 rounded-full border px-4 py-2 text-small transition-colors duration-200",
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
          transition={{ duration: 0.35 }}
          className="mt-8 grid auto-rows-[10rem] grid-flow-dense grid-cols-2 gap-3 md:auto-rows-[12.5rem] md:grid-cols-4 md:gap-4 lg:auto-rows-[15rem] lg:gap-5"
        >
          {visible.map((item, index) => (
            <li key={item.src} className={cn("min-h-0", spanClasses[item.span])}>
              <button
                type="button"
                onClick={(event) => open(index, event.currentTarget)}
                className="group relative h-full w-full overflow-hidden rounded-xl bg-sand text-left"
                aria-label={`View larger: ${item.alt}`}
              >
                <Image
                  src={item.src}
                  alt=""
                  fill
                  sizes="(min-width: 768px) 25vw, 50vw"
                  className="object-cover transition-transform duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
                />
                <span
                  aria-hidden
                  className="absolute inset-x-0 bottom-0 translate-y-2 bg-espresso/70 p-4 text-small leading-snug text-cream opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100"
                >
                  <span className="mb-1 block text-blush">{item.category}</span>
                  {item.alt}
                </span>
              </button>
            </li>
          ))}
        </motion.ul>

        {galleryMeta.placeholders ? (
          <p className="mt-6 max-w-[52ch] text-small text-stone">{galleryMeta.note}</p>
        ) : null}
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
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-[60] flex items-center justify-center bg-espresso/90 p-4 backdrop-blur-sm md:p-10"
            onClick={close}
          >
            <div className="relative flex max-h-full w-full max-w-4xl flex-col" onClick={(event) => event.stopPropagation()}>
              <div className="relative aspect-[4/5] max-h-[78dvh] w-full overflow-hidden rounded-xl md:aspect-[4/3]">
                <Image src={active.src} alt={active.alt} fill sizes="(min-width: 1024px) 60vw, 92vw" className="object-contain" />
              </div>
              <div className="mt-4 flex items-center justify-between gap-4 text-cream">
                <p className="text-sm">
                  <span className="mr-3 text-blush">{active.category}</span>
                  {active.alt}
                </p>
                <span aria-hidden className="shrink-0 text-small tabular-nums text-cream/70">
                  {(activeIndex ?? 0) + 1} / {visible.length}
                </span>
              </div>

              <button
                ref={closeRef}
                type="button"
                onClick={close}
                aria-label="Close image"
                className="absolute -top-12 right-0 inline-flex h-11 w-11 items-center justify-center rounded-full border border-cream/30 text-cream transition-colors hover:bg-cream hover:text-espresso md:-right-14 md:top-0"
              >
                <X className="h-5 w-5" aria-hidden />
              </button>
              {visible.length > 1 ? (
                <>
                  <button
                    type="button"
                    onClick={() => step(-1)}
                    aria-label="Previous image"
                    className="absolute left-2 top-[40%] inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-espresso/60 text-cream transition-colors hover:bg-espresso"
                  >
                    <ChevronLeft className="h-5 w-5" aria-hidden />
                  </button>
                  <button
                    type="button"
                    onClick={() => step(1)}
                    aria-label="Next image"
                    className="absolute right-2 top-[40%] inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-espresso/60 text-cream transition-colors hover:bg-espresso"
                  >
                    <ChevronRight className="h-5 w-5" aria-hidden />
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
