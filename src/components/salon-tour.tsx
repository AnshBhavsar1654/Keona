import { salonTour } from "@/content/site";

/**
 * A locally hosted salon-tour video keeps playback fully within the site,
 * without an Instagram frame, account prompt or third-party script.
 */
export function SalonTour() {
  return (
    <figure id="studio-tour" className="scroll-mt-24">
      <div className="overflow-hidden rounded-3xl border border-brass-light/35 bg-cream/10 p-2">
        <video
          className="relative block aspect-video w-full rounded-2xl bg-paper object-cover"
          aria-labelledby="studio-tour-caption"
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
      <figcaption id="studio-tour-caption" className="body-6 mt-3 text-cream/85">
        {salonTour.label}
      </figcaption>
    </figure>
  );
}
