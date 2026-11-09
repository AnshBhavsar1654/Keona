import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeftIcon } from "@phosphor-icons/react/ssr";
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
        <div className="shell flex h-20 items-center justify-between">
          <Link href="/" aria-label={`${business.name} — home`}>
            <Wordmark alt="" />
          </Link>
          <Link
            href="/"
            className="title-4 inline-flex min-h-11 items-center gap-2 rounded-lg px-3 py-2 text-stone transition-colors duration-300 hover:bg-espresso/5 hover:text-espresso"
          >
            <ArrowLeftIcon className="h-4 w-4" aria-hidden />
            Back to site
          </Link>
        </div>
      </header>

      <main className="shell max-w-3xl py-16 md:py-24">
        <p className="caption-3 text-plum">Placeholder photography</p>
        <h1 className="heading-2 mt-3 text-espresso">Image credits</h1>
        <p className="body-7 mt-6 text-stone">
          The salon&rsquo;s own photographs are still being gathered, so the gallery currently uses openly
          licensed images as placeholders. Each one is listed below with its author and licence. As the
          studio&rsquo;s photography is added, the matching entries below are removed.
        </p>

        <ul className="mt-12 space-y-6">
          {imageCredits.map((credit) => (
            <li key={credit.file} className="grid gap-2 py-6 sm:grid-cols-[1fr_auto] sm:gap-6">
              <div>
                <p className="title-2 text-espresso">{credit.title}</p>
                <p className="body-6 mt-1 text-stone">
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
                className="title-4 self-start text-plum underline decoration-plum/30 underline-offset-4 transition-[text-decoration-color] duration-300 hover:decoration-plum"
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
