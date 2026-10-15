import { cn } from "@/lib/utils";
import { business } from "@/content/site";

interface WordmarkProps {
  className?: string;
  /** Scale of the wordmark. */
  size?: "sm" | "md" | "lg";
  tone?: "espresso" | "cream";
}

/**
 * Text-based wordmark: "Keona" in the display serif with the studio's name
 * beneath it. Deliberately typographic — no logo asset is supplied yet
 * (see README).
 */
export function Wordmark({ className, size = "md", tone = "espresso" }: WordmarkProps) {
  return (
    <span className={cn("inline-flex flex-col leading-none", className)}>
      <span
        className={cn(
          "font-serif tracking-[-0.01em]",
          size === "sm" && "text-lg",
          size === "md" && "text-xl",
          size === "lg" && "text-[1.75rem]",
          tone === "espresso" ? "text-espresso" : "text-cream",
        )}
      >
        {business.wordmark}
      </span>
      <span
        className={cn(
          "mt-[0.5em] font-sans text-small",
          tone === "espresso" ? "text-stone" : "text-blush/85",
        )}
      >
        {business.wordmarkSuffix}
      </span>
    </span>
  );
}
