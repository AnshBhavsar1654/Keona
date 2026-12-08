/**
 * Shared interactive styles. Main buttons: Button-md, 8px × 12px padding,
 * full state set (hover shift, pressed scale, global focus ring). Height is
 * held at 48px so every button stays a comfortable touch target.
 */
const base =
  "inline-flex min-h-12 items-center justify-center gap-2 rounded-xl px-3 py-2 transition-[background-color,border-color,color,transform] duration-300 active:scale-[0.98] motion-reduce:active:scale-100";

export const buttonPrimary = `${base} button-md bg-espresso text-cream shadow-sm shadow-espresso/20 hover:bg-plum`;

export const buttonSecondary = `${base} button-md border border-stone/30 bg-cream/40 text-espresso hover:border-espresso hover:bg-espresso/5`;

/** Inline text link with an underline that firms up on hover. */
export const textLink =
  "inline-flex items-center gap-2 title-4 text-plum underline decoration-plum/30 underline-offset-4 transition-[text-decoration-color] duration-300 hover:decoration-plum";

/** Matches the CSS theme for browser chrome and social images rendered outside CSS. */
export const brandColors = {
  paper: "#f5f0e7",
  espresso: "#243f35",
  stone: "#46483d",
  bronze: "#775434",
};
