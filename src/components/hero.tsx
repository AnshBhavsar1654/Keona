import Image from "next/image";
import { ArrowRightIcon, MapPinIcon, PhoneIcon, StarIcon } from "@phosphor-icons/react/ssr";
import { booking, business, reviews } from "@/content/site";
import { buttonPrimary } from "@/lib/ui";

/** Staggered CSS entrance — no JS, so the hero (and its LCP image) paints immediately. */
const rise = (delay: number) => ({ style: { animationDelay: `${delay}s` } });

/** The tagline, broken where the thought breaks: one idea per line. */
const [taglineFirst, taglineSecond] = business.tagline.split(/(?<=\.)\s+/);

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pt-24">
      <div aria-hidden className="keona-ribbed-edge absolute inset-x-0 bottom-0 h-12 opacity-40" />
      <div className="shell grid gap-12 pb-20 pt-6 lg:grid-cols-12 lg:items-center lg:gap-12 lg:pb-24 lg:pt-10">
        {/* ---- Copy column ---- */}
        <div className="lg:col-span-6">
          {/* Proof signal: the live Google rating, linked to its source. */}
          <a
            {...rise(0)}
            href={reviews.url}
            target="_blank"
            rel="noopener noreferrer"
            className="animate-rise caption-1 inline-flex items-center gap-2 rounded-full border border-linen bg-cream/70 px-3 py-1 text-stone transition-colors duration-300 hover:border-stone/40 hover:text-espresso"
          >
            <span aria-hidden className="flex gap-0.5 text-plum">
              {Array.from({ length: 5 }, (_, index) => (
                <StarIcon key={index} weight="fill" className="h-3 w-3" />
              ))}
            </span>
            <span>
              <span className="text-espresso">{reviews.rating.toFixed(1)}</span> from {reviews.count} Google reviews
            </span>
            <span className="sr-only">(opens in a new tab)</span>
          </a>

          <h1 {...rise(0.06)} className="animate-rise heading-1 text-hero-gradient mt-6 max-w-[680px] pb-1">
            {taglineFirst}
            <br />
            {taglineSecond}
          </h1>

          <p {...rise(0.12)} className="animate-rise body-7 mt-6 max-w-[680px] text-stone">
            {business.shortDescription}
          </p>

          {/* One primary action above the fold. */}
          <div {...rise(0.18)} className="animate-rise mt-8">
            <a href="#contact" className={`${buttonPrimary} group w-full sm:w-auto`}>
              {booking.primaryLabel}
              <ArrowRightIcon
                className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1 motion-reduce:transition-none"
                aria-hidden
              />
            </a>
          </div>

          <ul {...rise(0.24)} className="animate-rise body-6 mt-8 flex flex-col gap-3 text-stone sm:flex-row sm:gap-6">
            <li className="flex items-center gap-2">
              <PhoneIcon className="h-4 w-4 shrink-0 text-rose" aria-hidden />
              <a href={`tel:${booking.phone.tel}`} className="text-espresso transition-colors duration-300 hover:text-plum">
                <span className="sr-only">Call the studio on </span>
                {booking.phone.label}
              </a>
            </li>
            <li className="flex items-center gap-2">
              <MapPinIcon className="h-4 w-4 shrink-0 text-rose" aria-hidden />
              {business.address.line3}, {business.address.city}
            </li>
          </ul>
        </div>

        {/* ---- Image column ---- */}
        <div {...rise(0.12)} className="animate-rise lg:col-span-6">
          <div className="relative aspect-[4/5] w-full overflow-hidden rounded-3xl border border-linen/80 bg-sand shadow-[0_24px_56px_-32px_rgba(31,63,52,0.5)] sm:aspect-[4/3] lg:aspect-[4/5] lg:max-h-[36rem]">
            <Image
              src="/images/hero-nails.webp"
              alt="A nail technician painting fine detail onto a client's nails"
              fill
              priority
              sizes="(min-width: 1024px) 45vw, 100vw"
              className="object-cover"
            />
            <div aria-hidden className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-espresso/30 to-transparent" />
          </div>
        </div>
      </div>
    </section>
  );
}
