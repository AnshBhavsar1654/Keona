"use client";

import { useEffect, useRef } from "react";

interface WordRevealProps {
  /** Lines of copy; each starts on a new line. */
  lines: string[];
  className?: string;
}

/**
 * Large-type statement whose words brighten one at a time, in reading order,
 * as each crosses a trigger line 40% up from the bottom of the viewport.
 * One IntersectionObserver watches every word (no scroll listener). Words
 * start at 30% opacity and stay lit once reached. Reduced-motion and no-JS
 * visitors see the full text immediately (see globals.css / layout.tsx).
 */
export function WordReveal({ lines, className }: WordRevealProps) {
  const ref = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    const words = root.querySelectorAll<HTMLElement>("[data-word]");

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      words.forEach((word) => (word.dataset.lit = ""));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            (entry.target as HTMLElement).dataset.lit = "";
            observer.unobserve(entry.target);
          }
        }
      },
      { rootMargin: "0px 0px -40% 0px" },
    );
    words.forEach((word) => observer.observe(word));
    return () => observer.disconnect();
  }, []);

  return (
    <p ref={ref} className={className}>
      {lines.map((line, lineIndex) => (
        <span key={lineIndex} className="block">
          {line.split(" ").map((word, wordIndex) => (
            <span key={wordIndex}>
              <span
                data-word=""
                className="opacity-30 transition-opacity duration-500 data-[lit]:opacity-100"
              >
                {word}
              </span>{" "}
            </span>
          ))}
        </span>
      ))}
    </p>
  );
}
