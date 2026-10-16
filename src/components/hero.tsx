import Image from "next/image";
import { ArrowRight, Clock, MapPin, Phone } from "lucide-react";
import { booking, business } from "@/content/site";

/** Staggered CSS entrance — no JS, so the hero (and its LCP image) paints immediately. */
const rise = (delay: number) => ({ style: { animationDelay: `${delay}s` } });

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pt-[6.5rem] md:pt-[8rem]">
      <div className="shell pb-16 pt-4 lg:pb-24 lg:pt-8">
        {/* Full-width headline gives the tagline a wide measure: two lines at every width. */}
        <h1 {...rise(0)} className="animate-rise max-w-[24ch] text-display text-espresso">
          Luxury beauty. Effortless confidence.
        </h1>

        <div className="mt-10 grid gap-y-12 lg:mt-16 lg:grid-cols-12 lg:gap-x-12">
          {/* ---- Copy column: stretches to the image's height, so the
              contact details sit on the image's baseline on wide screens. ---- */}
          <div className="flex flex-col lg:col-span-5">
            <p {...rise(0.08)} className="animate-rise max-w-[38ch] text-lede text-stone">
              {business.shortDescription}
            </p>

            <div {...rise(0.16)} className="animate-rise mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <a
                href="#contact"
                className="group inline-flex items-center justify-center gap-2.5 rounded-full bg-espresso px-7 py-4 text-base font-medium tracking-wide text-cream transition-colors duration-300 hover:bg-plum"
              >
                {booking.primaryLabel}
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden />
              </a>
              <a
                href="#gallery"
                className="inline-flex items-center justify-center gap-2.5 rounded-full border border-stone/30 px-7 py-4 text-base font-medium tracking-wide text-espresso transition-colors duration-300 hover:border-espresso hover:bg-espresso/5"
              >
                Explore our work
              </a>
            </div>

            <ul {...rise(0.24)} className="animate-rise mt-10 flex flex-col gap-3 text-base lg:mt-auto lg:pt-16">
              <li className="flex items-center gap-3">
                <Phone className="h-4 w-4 shrink-0 text-rose" aria-hidden />
                <a href={`tel:${booking.phone.tel}`} className="text-espresso transition-colors hover:text-plum">
                  <span className="sr-only">Call the studio on </span>
                  {booking.phone.label}
                </a>
              </li>
              <li className="flex items-center gap-3 text-stone">
                <Clock className="h-4 w-4 shrink-0 text-rose" aria-hidden />
                {business.hours.summary}
              </li>
              <li className="flex items-center gap-3 text-stone">
                <MapPin className="h-4 w-4 shrink-0 text-rose" aria-hidden />
                {business.address.line3}, {business.address.city}
              </li>
            </ul>
          </div>

          {/* ---- Image column: an editorial crop with one offset detail ---- */}
          <div {...rise(0.12)} className="animate-rise lg:col-span-6 lg:col-start-7">
            <figure className="relative ml-auto w-full max-w-[32rem] lg:max-w-none">
              <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[1.75rem] lg:aspect-auto lg:h-[32rem]">
                <Image
                  src="/images/hero-nails.webp"
                  alt="A nail technician painting fine detail onto a client's nails"
                  fill
                  priority
                  sizes="(min-width: 1024px) 45vw, 100vw"
                  className="object-cover"
                />
              </div>

              {/* Offset detail image (decorative — the same subject as the main frame). */}
              <div className="absolute -bottom-7 -left-7 hidden aspect-square w-[9rem] overflow-hidden rounded-2xl border-[6px] border-paper sm:block lg:w-[11rem]">
                <Image src="/images/work-nails-1.webp" alt="" fill sizes="176px" className="object-cover" />
              </div>
            </figure>
          </div>
        </div>
      </div>
    </section>
  );
}
