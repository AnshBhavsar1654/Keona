import Image from "next/image";
import { Reveal } from "@/components/reveal";
import { business } from "@/content/site";

export function About() {
  return (
    <section id="about" aria-labelledby="about-heading" className="scroll-mt-28">
      <div className="shell grid gap-12 py-20 md:py-28 lg:grid-cols-12 lg:gap-12">
        <Reveal className="lg:col-span-5">
          <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[1.5rem]">
            <Image
              src="/images/work-nails-2.jpg"
              alt="Rows of coral and pink nail polish bottles"
              fill
              sizes="(min-width: 1024px) 40vw, 100vw"
              className="object-cover"
            />
          </div>
        </Reveal>

        <div className="lg:col-span-6 lg:col-start-7 lg:flex lg:flex-col lg:justify-center lg:pt-4">
          <Reveal>
            <h2 id="about-heading" className="max-w-[20ch] text-headline text-espresso">
              A studio built around the detail.
            </h2>
          </Reveal>

          {/* Voice, not facts: everything factual about the studio is stated
              once, where it belongs — the intro in the hero, the treatments in
              Services, the address and hours in Contact and the footer. */}
          <Reveal delay={0.1}>
            <p className="mt-7 max-w-[46ch] text-base leading-relaxed text-stone">
              {business.wordmark} is measured the same way every time — by how the work looks when you leave, and how
              it feels a week later.
            </p>
          </Reveal>

          <Reveal delay={0.18}>
            <figure className="mt-10 border-l border-rose/60 pl-6">
              <blockquote>
                <p className="serif-italic text-title text-plum">&ldquo;{business.promise}&rdquo;</p>
              </blockquote>
              <figcaption className="mt-3 text-small text-stone">The studio&rsquo;s own words</figcaption>
            </figure>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
