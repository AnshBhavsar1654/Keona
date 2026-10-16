import Image from "next/image";
import { cn } from "@/lib/utils";
import { business } from "@/content/site";

interface WordmarkProps {
  className?: string;
  /** Scale of the mark. */
  size?: "sm" | "md" | "lg";
  /** Lockup shape: the masthead's horizontal emblem + name, or the full stack. */
  variant?: "horizontal" | "stacked";
  /** Ground the mark sits on: ink on paper, or reversed for dark grounds. */
  tone?: "espresso" | "cream";
  /** Override the announced alt text — pass `""` when a parent already labels it. */
  alt?: string;
  /** Preload the mark (the above-the-fold masthead logo). */
  priority?: boolean;
}

const HEIGHTS = {
  horizontal: { sm: "h-7", md: "h-10", lg: "h-14" },
  stacked: { sm: "h-20", md: "h-28", lg: "h-40" },
} as const;

/**
 * The salon's logo, drawn from the artwork in /public/images (see
 * `scripts/build-logo.mjs`): a horizontal emblem + "Keona" lockup for the
 * masthead, or the full stacked lockup (with the "Skin · Hair · Nails ·
 * Bridal" line), reversed for the dark footer. Business facts come from
 * `src/content/site.ts`.
 */
export function Wordmark({
  className,
  size = "md",
  variant = "horizontal",
  tone = "espresso",
  alt = business.logo.alt,
  priority = false,
}: WordmarkProps) {
  const asset =
    variant === "horizontal"
      ? tone === "cream"
        ? business.logo.horizontalLight
        : business.logo.horizontal
      : tone === "cream"
        ? business.logo.fullLight
        : business.logo.full;

  return (
    <Image
      src={asset.src}
      width={asset.width}
      height={asset.height}
      alt={alt}
      priority={priority}
      className={cn("w-auto", HEIGHTS[variant][size], className)}
    />
  );
}
