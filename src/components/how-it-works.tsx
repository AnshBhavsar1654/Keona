import { Reveal } from "@/components/reveal";
import { bookingSteps } from "@/content/site";

/** How booking works, in three steps. */
export function HowItWorks() {
  return (
    <section aria-labelledby="steps-heading" className="scroll-mt-24">
      <div className="shell section-y">
        <Reveal>
          <p className="caption-3 text-plum">How booking works</p>
          <h2 id="steps-heading" className="heading-2 mt-3 max-w-[20ch] text-espresso">
            Three steps to your chair.
          </h2>
        </Reveal>

        <ol className="mt-12 grid gap-4 md:grid-cols-3">
          {bookingSteps.map((step, index) => (
            <li key={step.title}>
              <Reveal className="h-full" delay={index * 0.08}>
                <div className="flex h-full flex-col rounded-3xl border border-linen bg-cream p-6">
                  <span
                    aria-hidden
                    className="title-3 inline-flex h-10 w-10 items-center justify-center rounded-full bg-espresso tabular-nums text-cream"
                  >
                    {index + 1}
                  </span>
                  <h3 className="heading-6 mt-6 text-espresso">{step.title}</h3>
                  <p className="body-6 mt-2 text-stone">{step.body}</p>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
