import { Manrope } from "next/font/google";

/**
 * Manrope — the site's single typeface, used for display, body and UI alike.
 * Variable font, so no explicit weights are requested. Weights in use stay at
 * 400 to 600 (no ultra bold), and no italics are set anywhere.
 */
export const sans = Manrope({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-manrope",
});

export const fontVariables = sans.variable;
