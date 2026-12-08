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
                <span aria-hidden className="flex gap-1 text-bronze">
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

        {/* Two-column masonry so reviews of different lengths pack tightly. */}
        <ul className="gap-4 md:columns-2 lg:col-span-8 lg:col-start-5">
          {reviews.items.map((review, index) => (
            <li key={review.author} className="mb-4 break-inside-avoid">
              <Reveal delay={(index % 2) * 0.08}>
                <figure className="rounded-3xl border border-linen bg-cream p-6">
                  <div className="flex items-center justify-between gap-4">
                    <span aria-hidden className="flex gap-0.5 text-bronze">
                      {Array.from({ length: 5 }, (_, star) => (
                        <StarIcon key={star} weight="fill" className="h-4 w-4" />
                      ))}
                    </span>
                    <span className="sr-only">Rated 5 out of 5.</span>
                    <QuotesIcon weight="fill" className="h-6 w-6 text-brass" aria-hidden />
                  </div>
                  <blockquote className="mt-4">
                    <p className="body-3 text-espresso">{review.quote}</p>
                  </blockquote>
                  <figcaption className="mt-6 flex items-center gap-3">
                    <span
                      aria-hidden
                      className="title-4 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-brass-light/45 text-bronze"
                    >
                      {review.author.charAt(0)}
                    </span>
                    <span className="flex flex-col">
                      <span className="title-4 text-espresso">{review.author}</span>
                      <span className="caption-5 text-stone">
                        {review.service} · Google review
                      </span>
                    </span>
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
