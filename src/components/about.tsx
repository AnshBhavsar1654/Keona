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

        <div className="lg:col-span-6 lg:col-start-7 lg:flex lg:flex-col lg:pt-4">
          <Reveal>
            <h2 id="about-heading" className="max-w-[20ch] text-headline text-espresso">
              A studio built around the detail.
            </h2>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="mt-7 space-y-5 text-base leading-relaxed text-stone">
              <p>
                {business.name} is a beauty studio at Ayunum Greens on SMVS Road, Randesan, in Gandhinagar — open
                every day of the week. Hair, skin, nails and bridal are all looked after under one roof.
              </p>
              <p>
                The studio covers hair — cuts, styling, colouring and highlights — alongside facials and clean-ups,
                nail extensions and nail art, and bridal looks for the big day.
              </p>
              <p>
                Its own promise sums up the approach: luxury beauty, effortless confidence — and a finish you feel as
                good about as it looks.
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.18}>
            <blockquote className="mt-9 border-l border-rose/60 pl-6">
              <p className="serif-italic text-title text-plum">&ldquo;{business.promise}&rdquo;</p>
            </blockquote>
          </Reveal>

          <Reveal delay={0.24} className="lg:mt-auto">
            <p className="mt-10 text-sm text-stone">{business.specialities.join(" · ")}</p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
