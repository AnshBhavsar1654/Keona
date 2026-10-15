import { Droplet, Gem, Scissors, Sparkles, type LucideIcon } from "lucide-react";
import { Reveal } from "@/components/reveal";
import { serviceCategories, servicesMeta, type ServiceCategory } from "@/content/site";

const icons: Record<ServiceCategory["icon"], LucideIcon> = {
  sparkles: Sparkles,
  scissors: Scissors,
  droplet: Droplet,
  gem: Gem,
};

export function Services() {
  return (
    <section id="services" className="scroll-mt-28">
      <div className="shell py-20 md:py-28">
        <div className="grid gap-6 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Reveal>
              <h2 className="max-w-[16ch] text-headline text-espresso">What we do, done properly.</h2>
            </Reveal>
          </div>
          <div className="lg:col-span-6 lg:col-start-7 lg:pt-2">
            <Reveal delay={0.1}>
              <p className="max-w-[46ch] text-lede text-stone">{servicesMeta.note}</p>
            </Reveal>
          </div>
        </div>

        <div className="mt-16 space-y-14">
          {serviceCategories.map((category) => {
            const Icon = icons[category.icon];
            return (
              <article key={category.id} className="grid gap-6 md:grid-cols-12">
                <Reveal className="md:col-span-4" delay={0.05}>
                  <div className="flex items-center gap-3">
                    <Icon className="h-4 w-4 text-rose" aria-hidden />
                    <h3 className="font-serif text-title text-espresso">{category.name}</h3>
                  </div>
                  <p className="mt-3 max-w-[34ch] text-sm leading-relaxed text-stone">{category.blurb}</p>
                </Reveal>

                <ul className="grid gap-x-12 sm:grid-cols-2 md:col-span-8">
                  {category.items.map((item) => (
                    <li
                      key={item.name}
                      className="group flex items-baseline justify-between gap-4 py-3.5"
                    >
                      <span>
                        <span className="block text-base text-espresso transition-colors group-hover:text-plum">
                          {item.name}
                        </span>
                        {item.note ? <span className="mt-1 block text-sm text-stone">{item.note}</span> : null}
                      </span>
                      <span className="shrink-0 text-right text-small text-stone">
                        {item.price ?? servicesMeta.priceLabel}
                      </span>
                    </li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
