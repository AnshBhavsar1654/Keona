import Image from "next/image";
import { Reveal } from "@/components/reveal";
import { WordReveal } from "@/components/word-reveal";
import { business } from "@/content/site";

/**
 * The tagline moment: the studio's own promise, then the standard it holds
 * itself to, revealed word by word as the reader scrolls.
 */
export function About() {
  return (
    <section id="about" aria-labelledby="about-heading" className="scroll-mt-24 bg-cream">
      <div className="shell section-y grid gap-12 lg:grid-cols-12 lg:items-center">
        <div className="lg:col-span-7">
          <h2 id="about-heading" className="caption-3 text-plum">
            About {business.wordmark}
          </h2>
          <WordReveal
            className="heading-2 mt-6 max-w-[680px] text-espresso"
            lines={[
              // The caption's own words, set in sentence case.
              business.promise.charAt(0) + business.promise.slice(1).toLowerCase(),
              "Every set, cut and facial is judged by how it looks when you leave,",
              "and how it feels a week later.",
            ]}
          />
          <p className="body-7 mt-8 max-w-[52ch] text-stone">
            {business.wordmark} is run by {business.owners.join(" and ")}, with a team clients describe as warm,
            professional and happy to take the time to understand what you want.
          </p>
        </div>

        <Reveal className="lg:col-span-4 lg:col-start-9">
          <div className="relative aspect-[4/5] w-full overflow-hidden rounded-3xl bg-sand">
            <Image
              src="/images/work-nails-2.jpg"
              alt="Rows of coral and pink nail polish bottles"
              fill
              sizes="(min-width: 1024px) 30vw, 100vw"
              className="object-cover"
            />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
