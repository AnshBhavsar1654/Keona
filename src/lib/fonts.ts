import { Fraunces, Jost } from "next/font/google";

/**
 * Fraunces — a warm, optical-size serif used for all display type.
 * Jost — a clean geometric sans for body, labels and UI.
 * Both are variable fonts, so no explicit weights are requested.
 */
export const display = Fraunces({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-display",
});

export const body = Jost({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-body",
});

export const fontVariables = `${display.variable} ${body.variable}`;
