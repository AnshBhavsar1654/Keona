import { Reveal } from "@/components/reveal";
import { SalonTour } from "@/components/salon-tour";
import { WordReveal } from "@/components/word-reveal";
import { business } from "@/content/site";

/**
 * The studio's story and its own walk-through, together in one section.
 */
export function About() {
  return (
    <section id="about" aria-labelledby="about-heading" className="dark-surface scroll-mt-24 bg-espresso text-cream">
      <div className="shell section-y grid gap-8 lg:grid-cols-12 lg:items-center lg:gap-12">
        <div className="lg:col-span-5">
          <h2 id="about-heading" className="heading-2">
            Inside {business.wordmark}
          </h2>
          <WordReveal
            className="heading-5 mt-4 text-brass-light"
            lines={[
              // The caption's own words, set in sentence case.
              business.promise.charAt(0) + business.promise.slice(1).toLowerCase(),
            ]}
          />
          <p className="body-7 mt-4 max-w-[44ch] text-cream/85">
            Meet the Randesan studio run by {business.owners.join(" and ")}. In Google reviews,
            clients describe a warm team that takes time to understand what you want.
          </p>
        </div>

        <Reveal className="lg:col-span-6 lg:col-start-7">
          <SalonTour />
        </Reveal>
      </div>
    </section>
  );
}
