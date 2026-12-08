import Image from "next/image";
import { ArrowRightIcon, MapPinIcon, StarIcon } from "@phosphor-icons/react/ssr";
import { booking, business, reviews } from "@/content/site";
import { buttonPrimary, textLink } from "@/lib/ui";

/** Staggered CSS entrance — no JS, so the hero (and its LCP image) paints immediately. */
const rise = (delay: number) => ({ style: { animationDelay: `${delay}s` } });

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pt-24">
      <div aria-hidden className="keona-ribbed-edge absolute inset-x-0 bottom-0 h-12 opacity-40" />
      <div className="shell grid gap-8 pb-16 pt-6 lg:grid-cols-12 lg:items-center lg:gap-12 lg:pb-24 lg:pt-10">
        {/* ---- Copy column ---- */}
        <div className="lg:col-span-6">
          <p {...rise(0)} className="motion-safe:animate-rise body-6 flex items-center gap-2 text-stone">
            <MapPinIcon className="size-4 text-bronze" aria-hidden />
            {business.neighbourhood}, {business.address.city}
          </p>
          <h1 {...rise(0.06)} className="motion-safe:animate-rise heading-1 mt-3 text-espresso">
            {business.name}
          </h1>

          <p {...rise(0.12)} className="motion-safe:animate-rise body-7 mt-4 max-w-[42ch] text-stone">
            {business.heroDescription}
          </p>

          <div {...rise(0.18)} className="motion-safe:animate-rise mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
            <a href="#contact" className={`${buttonPrimary} group w-full sm:w-auto`}>
              {booking.primaryLabel}
              <ArrowRightIcon
                className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1 motion-reduce:transition-none"
                aria-hidden
              />
            </a>
            <a href="#services" className={`${textLink} min-h-11`}>Explore services</a>
          </div>

          <a
            {...rise(0.24)}
            href="#reviews"
            className="motion-safe:animate-rise body-6 mt-4 inline-flex min-h-11 items-center gap-2 text-stone transition-colors duration-300 hover:text-plum"
          >
            <StarIcon weight="fill" className="size-4 text-bronze" aria-hidden />
            {reviews.rating.toFixed(1)} out of 5 from {reviews.count} Google reviews
          </a>
        </div>

        {/* ---- Image column ---- */}
        <div {...rise(0.12)} className="motion-safe:animate-rise lg:col-span-6">
          <div className="rounded-3xl border border-brass/45 bg-cream p-2 shadow-xl shadow-espresso/10">
            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-sand lg:aspect-[5/4]">
              <Image
                src="/images/keona-studio.webp"
                alt="Inside Keona, with green styling chairs, lit mirrors and a fluted reception desk"
                fill
                preload
                sizes="(min-width: 1280px) 550px, (min-width: 1024px) 45vw, 100vw"
                className="object-cover object-[58%_center]"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
