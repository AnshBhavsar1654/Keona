import { ArrowUpRightIcon, QuotesIcon, StarIcon } from "@phosphor-icons/react/ssr";
import { Reveal } from "@/components/reveal";
import { reviews } from "@/content/site";
import { textLink } from "@/lib/ui";

/**
 * Genuine Google reviews only: the listing's rating and the review extracts
 * Google surfaces for it, linked back to the source. See `reviews` in
 * content/site.ts for when and how these were read.
 */
export function Reviews() {
  return (
    <section id="reviews" aria-labelledby="reviews-heading" className="scroll-mt-24 bg-sand">
      <div className="shell section-y grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-4 lg:sticky lg:top-24 lg:self-start">
          <Reveal>
            <p className="caption-3 text-plum">Reviews</p>
            <h2 id="reviews-heading" className="heading-2 mt-3 max-w-[14ch] text-espresso">
              In our clients&rsquo; words.
            </h2>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="mt-8">
              <p className="flex items-center gap-4">
                <span className="heading-2 tabular-nums text-espresso">{reviews.rating.toFixed(1)}</span>
                <span className="sr-only">out of 5 stars</span>
                <span aria-hidden className="flex gap-1 text-plum">
                  {Array.from({ length: 5 }, (_, index) => (
                    <StarIcon key={index} weight="fill" className="h-4 w-4" />
                  ))}
                </span>
              </p>
              <p className="body-6 mt-3 text-stone">
                From {reviews.count} Google reviews, as of {reviews.asOf}.
              </p>
              <a href={reviews.url} target="_blank" rel="noopener noreferrer" className={`${textLink} mt-6`}>
                Read every review on Google
                <ArrowUpRightIcon className="h-4 w-4" aria-hidden />
                <span className="sr-only">(opens in a new tab)</span>
              </a>
            </div>
          </Reveal>
        </div>

        <ul className="grid gap-4 lg:col-span-7 lg:col-start-6">
          {reviews.highlights.map((quote, index) => (
            <li key={quote}>
              <Reveal delay={index * 0.08}>
                <figure className="rounded-3xl border border-linen bg-cream p-6 md:p-8">
                  <QuotesIcon weight="fill" className="h-6 w-6 text-blush-deep" aria-hidden />
                  <blockquote className="mt-4">
                    <p className="title-1 text-espresso">{quote}</p>
                  </blockquote>
                  <figcaption className="caption-2 mt-4 flex items-center gap-2 text-stone">
                    <span aria-hidden className="flex gap-0.5 text-plum">
                      {Array.from({ length: 5 }, (_, star) => (
                        <StarIcon key={star} weight="fill" className="h-3 w-3" />
                      ))}
                    </span>
                    Google review
                  </figcaption>
                </figure>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
