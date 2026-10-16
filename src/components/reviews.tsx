import { ArrowUpRight, Star } from "lucide-react";
import { Reveal } from "@/components/reveal";
import { reviews } from "@/content/site";

/**
 * Genuine Google reviews only: the listing's rating and the review extracts
 * Google surfaces for it, linked back to the source. See `reviews` in
 * content/site.ts for when and how these were read.
 */
export function Reviews() {
  return (
    <section id="reviews" aria-labelledby="reviews-heading" className="scroll-mt-28 bg-sand">
      <div className="shell grid gap-14 py-20 md:py-28 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-4 lg:sticky lg:top-28 lg:self-start">
          <Reveal>
            <h2 id="reviews-heading" className="max-w-[14ch] text-headline text-espresso">
              In our clients&rsquo; words.
            </h2>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="mt-10">
              <p className="flex items-baseline gap-4">
                <span className="font-serif text-headline leading-none text-espresso">{reviews.rating.toFixed(1)}</span>
                <span className="sr-only">out of 5 stars</span>
                <span aria-hidden className="flex gap-1 text-plum">
                  {Array.from({ length: 5 }, (_, index) => (
                    <Star key={index} className="h-4 w-4" fill="currentColor" strokeWidth={0} />
                  ))}
                </span>
              </p>
              <p className="mt-3 text-sm text-stone">
                From {reviews.count} Google reviews, as of {reviews.asOf}.
              </p>
              <a
                href={reviews.url}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-plum underline decoration-plum/30 underline-offset-4 transition-colors hover:decoration-plum"
              >
                Read every review on Google
                <ArrowUpRight className="h-4 w-4" aria-hidden />
                <span className="sr-only">(opens in a new tab)</span>
              </a>
            </div>
          </Reveal>
        </div>

        <div className="lg:col-span-7 lg:col-start-6">
          <ul className="space-y-10">
            {reviews.highlights.map((quote, index) => (
              <li key={quote}>
                <Reveal delay={index * 0.08}>
                  <figure className="border-l border-rose/60 pl-6 md:pl-8">
                    <blockquote>
                      <p className="serif-italic text-title text-espresso">&ldquo;{quote}&rdquo;</p>
                    </blockquote>
                    <figcaption className="mt-4 text-small text-stone">Google review</figcaption>
                  </figure>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
