import { PlusIcon } from "@phosphor-icons/react/ssr";
import { Reveal } from "@/components/reveal";
import { faqs } from "@/content/site";

/**
 * Questions and answers in plain form (also emitted as FAQPage structured
 * data). Native <details> keeps it keyboard and screen reader friendly with
 * no script; the plus icon rotates into a cross when open.
 */
export function Faq() {
  return (
    <section id="faq" aria-labelledby="faq-heading" className="scroll-mt-24 bg-cream">
      <div className="shell section-y grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <Reveal>
            <p className="caption-3 text-plum">FAQ</p>
            <h2 id="faq-heading" className="heading-2 mt-3 max-w-[14ch] text-espresso">
              Good to know before you visit.
            </h2>
          </Reveal>
        </div>

        <Reveal className="lg:col-span-7 lg:col-start-6">
          <ul className="flex flex-col gap-3">
            {faqs.map((item) => (
              <li key={item.question}>
                <details className="group rounded-2xl border border-linen bg-paper transition-colors duration-300 open:bg-cream hover:border-stone/30">
                  <summary className="title-2 flex min-h-12 cursor-pointer list-none items-center justify-between gap-4 rounded-2xl p-4 text-espresso md:p-6 [&::-webkit-details-marker]:hidden">
                    {item.question}
                    <PlusIcon
                      className="h-5 w-5 shrink-0 text-plum transition-transform duration-500 group-open:rotate-45 motion-reduce:transition-none"
                      aria-hidden
                    />
                  </summary>
                  <p className="body-3 max-w-[60ch] px-4 pb-4 text-stone md:px-6 md:pb-6">{item.answer}</p>
                </details>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
