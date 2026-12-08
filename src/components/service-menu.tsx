import { DiamondIcon, DropIcon, PlusIcon, ScissorsIcon, SparkleIcon } from "@phosphor-icons/react/ssr";
import { combos, serviceCategories, servicesMeta } from "@/content/site";
import { textLink } from "@/lib/ui";

const categoryIcons = {
  scissors: ScissorsIcon,
  droplet: DropIcon,
  gem: DiamondIcon,
  sparkles: SparkleIcon,
};

export function ServiceMenu() {
  return (
    <section id="services" aria-labelledby="services-heading" className="scroll-mt-24 bg-sand">
      <div id="menu" className="shell section-y grid scroll-mt-24 gap-8 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <h2 id="services-heading" className="heading-2 text-espresso">Salon services</h2>
          <p className="body-7 mt-4 max-w-[38ch] text-stone">{servicesMeta.menuNote}</p>
          <a href="#contact" className={`${textLink} mt-4`}>Ask about pricing or availability</a>
        </div>

        <div className="min-w-0 lg:col-span-7 lg:col-start-6">
          <ul className="border-t border-linen">
            {serviceCategories.map((category) => {
              const CategoryIcon = categoryIcons[category.icon];

              return (
                <li key={category.id} className="border-b border-linen">
                  <details className="group">
                    <summary className="grid cursor-pointer list-none grid-cols-[auto_minmax(0,1fr)_auto] items-start gap-3 py-5 text-espresso transition-colors duration-300 hover:text-plum sm:gap-4 [&::-webkit-details-marker]:hidden">
                      <span className="flex size-10 items-center justify-center rounded-xl bg-cream text-bronze">
                        <CategoryIcon className="size-5" aria-hidden />
                      </span>
                      <span>
                        <span className="heading-6 block">{category.name}</span>
                        <span className="body-6 mt-1 block text-stone">{category.blurb}</span>
                      </span>
                      <PlusIcon
                        className="mt-2 size-5 text-plum transition-transform duration-300 group-open:rotate-45 motion-reduce:transition-none"
                        aria-hidden
                      />
                    </summary>

                    <ul className="grid gap-x-6 gap-y-5 pb-6 sm:grid-cols-2">
                      {category.groups.map((group) => (
                        <li key={group.id} className="rounded-2xl bg-cream p-4">
                          <h3 className="title-2 text-espresso">{group.name}</h3>
                          {group.note ? <p className="body-6 mt-1 text-stone">{group.note}</p> : null}
                          <ul className="body-3 mt-2 divide-y divide-linen text-stone">
                            {group.items.map((item) => (
                              <li key={item} className="py-2">{item}</li>
                            ))}
                          </ul>
                        </li>
                      ))}
                    </ul>
                  </details>
                </li>
              );
            })}
          </ul>

          <div className="mt-8">
            <h3 className="title-2 text-espresso">Keona combos</h3>
            <ul className="mt-3 divide-y divide-linen border-y border-linen">
              {combos.map((combo) => (
                <li key={combo.name} className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 py-3">
                  <span className="body-3 text-espresso">{combo.includes}</span>
                  <span className="body-6 text-plum">{combo.extra}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
