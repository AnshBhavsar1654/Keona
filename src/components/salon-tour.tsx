import { Reveal } from "@/components/reveal";
import { salonTour } from "@/content/site";

/**
 * A locally hosted salon-tour video keeps playback fully within the site,
 * without an Instagram frame, account prompt or third-party script.
 */
export function SalonTour() {
  return (
    <section id="studio-tour" aria-labelledby="studio-tour-heading" className="scroll-mt-24 bg-sand">
      <div className="shell section-y grid gap-12 lg:grid-cols-12 lg:items-center">
        <Reveal className="lg:col-span-5 lg:col-start-2">
          <p className="caption-3 text-plum">{salonTour.label}</p>
          <h2 id="studio-tour-heading" className="heading-2 mt-3 max-w-[12ch] text-espresso">
            {salonTour.title}
          </h2>
          <p className="body-7 mt-6 max-w-[42ch] text-stone">{salonTour.description}</p>
        </Reveal>

        <Reveal className="lg:col-span-6 lg:col-start-7">
          <div className="relative overflow-hidden rounded-3xl border border-linen bg-cream p-2 shadow-[0_24px_56px_-32px_rgba(31,63,52,0.45)]">
            <div className="keona-ribbed-edge absolute inset-x-0 top-0 h-7 opacity-25" aria-hidden />
            <video
              className="relative block aspect-video w-full rounded-2xl bg-paper object-cover"
              aria-label="A video tour of Keona Beauty Salon"
              autoPlay
              controls
              loop
              muted
              playsInline
              preload="metadata"
            >
              <source src={salonTour.videoSrc} type="video/mp4" />
              Your browser does not support HTML video.
            </video>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
