/**
 * Attribution for the placeholder photography in /public/images.
 *
 * Every image here is openly licensed for commercial use. Where the licence
 * requires credit (CC BY / CC BY-SA), the credit line below is the one shown
 * on the /credits page. CC0 / public-domain images need no credit but are
 * listed anyway for transparency.
 *
 * WHEN YOU REPLACE THESE with the salon's own photographs, delete the matching
 * entry here (and the /credits page will simply omit it).
 */
export interface ImageCredit {
  file: string;
  title: string;
  author: string;
  licence: string;
  licenceUrl: string;
  source: string;
  requiresAttribution: boolean;
}

export const imageCredits: ImageCredit[] = [
  {
    file: "/images/hero-nails.webp",
    title: "Woman getting manicure, close up",
    author: "rawpixel",
    licence: "CC0 1.0",
    licenceUrl: "https://creativecommons.org/publicdomain/zero/1.0/",
    source: "https://www.rawpixel.com/image/6038363/photo-image-public-domain-hand-person",
    requiresAttribution: false,
  },
  {
    file: "/images/work-nails-1.webp",
    title: "Woman manicure nails",
    author: "rawpixel",
    licence: "CC0 1.0",
    licenceUrl: "https://creativecommons.org/publicdomain/zero/1.0/",
    source: "https://www.rawpixel.com/",
    requiresAttribution: false,
  },
  {
    file: "/images/work-nails-2.jpg",
    title: "Nail polish bottles",
    author: "Joe Shlabotnik",
    licence: "CC BY 2.0",
    licenceUrl: "https://creativecommons.org/licenses/by/2.0/",
    source: "https://commons.wikimedia.org/wiki/File:Nail_Polish_bottles.jpg",
    requiresAttribution: true,
  },
  {
    file: "/images/work-hair.webp",
    title: "Hairdresser fixing bride's hair",
    author: "rawpixel",
    licence: "CC0 1.0",
    licenceUrl: "https://creativecommons.org/publicdomain/zero/1.0/",
    source: "https://www.rawpixel.com/",
    requiresAttribution: false,
  },
  {
    file: "/images/work-skin.jpg",
    title: "Woman skin — skincare treatment",
    author: "Authentic Stock (StockSnap)",
    licence: "CC0 1.0",
    licenceUrl: "https://creativecommons.org/publicdomain/zero/1.0/",
    source: "https://stocksnap.io/",
    requiresAttribution: false,
  },
  {
    file: "/images/work-makeup.jpg",
    title: "Eyeshadow application on brush (close up)",
    author: "geehairimages",
    licence: "CC BY 2.0",
    licenceUrl: "https://creativecommons.org/licenses/by/2.0/",
    source:
      "https://commons.wikimedia.org/wiki/File:Eyeshadow_Application_on_Brush_(Close_Up)_-_50922169001.jpg",
    requiresAttribution: true,
  },
];
