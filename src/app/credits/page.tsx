import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Wordmark } from "@/components/wordmark";
import { imageCredits } from "@/content/image-credits";
import { business } from "@/content/site";

export const metadata: Metadata = {
  title: "Image credits",
  description:
    "Attribution for the placeholder photography used on the Keona Beauty Salon website while the studio's own photos are added.",
  robots: { index: false, follow: true },
};

export default function CreditsPage() {
  return (
    <div className="min-h-dvh bg-paper">
      <header>
        <div className="shell flex h-[4.5rem] items-center justify-between">
          <Link href="/" aria-label={`${business.name} — home`}>
            <Wordmark alt="" />
          </Link>
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm text-stone transition-colors hover:text-espresso"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden />
            Back to site
          </Link>
        </div>
      </header>

      <main className="shell max-w-3xl py-16 md:py-24">
        <p className="text-small font-medium text-stone">Placeholder photography</p>
        <h1 className="mt-4 text-headline text-espresso">Image credits</h1>
        <p className="mt-6 text-lede text-stone">
          The salon&rsquo;s own photographs are still being gathered, so the gallery currently uses openly
          licensed images as placeholders. Each one is listed below with its author and licence. As the
          studio&rsquo;s photography is added, the matching entries below are removed.
        </p>

        <ul className="mt-12 space-y-6">
          {imageCredits.map((credit) => (
            <li key={credit.file} className="grid gap-2 py-6 sm:grid-cols-[1fr_auto] sm:gap-6">
              <div>
                <p className="font-serif text-title text-espresso">{credit.title}</p>
                <p className="mt-1 text-sm text-stone">
                  {credit.author} ·{" "}
                  <a
                    href={credit.licenceUrl}
                    target="_blank"
                    rel="noopener noreferrer license"
                    className="underline decoration-stone/30 underline-offset-2 hover:text-espresso"
                  >
                    {credit.licence}
                  </a>
                  {credit.requiresAttribution ? "" : " (no attribution required)"}
                </p>
              </div>
              <a
                href={credit.source}
                target="_blank"
                rel="noopener noreferrer"
                className="self-start text-sm text-plum underline decoration-plum/30 underline-offset-4 transition-colors hover:decoration-plum"
              >
                View source
              </a>
            </li>
          ))}
        </ul>

      </main>
    </div>
  );
}
