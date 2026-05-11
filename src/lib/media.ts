// Central map of all media assets — exact filenames preserved.
// Files are served from /image/<filename> (Next.js public folder).

const dir = "/image/";
const enc = (name: string) => dir + encodeURI(name);

export const media = {
  // Images
  heroCollage: enc("507421370_122234044958212531_6409485022563943693_n.png"),
  outdoorSeating: enc("better-scaled.jpg"),
  meal: enc("DSC05806--683x1024.jpg"),
  host: enc("image-removebg-preview-2.png"),
  textLogo: enc("images (1).jpeg"),
  teaTable: enc("images.jpeg"),
  night: enc("IMG_3508-1024x768.jpeg"),
  cooking: enc("IMG3705.jpg"),
  leafLogo: enc("logo+green+akal.png"),
  lemonTree: enc("WhatsApp Image 2026-05-11 at 20.50.45.jpeg"),
  jamJar: enc("WhatsApp Image 2026-05-11 at 20.50.46 (1).jpeg"),
  jamJarsGrid: enc("WhatsApp Image 2026-05-11 at 20.50.46 (2).jpeg"),
  soil: enc("WhatsApp Image 2026-05-11 at 20.50.46 (3).jpeg"),
  upcycling: enc("WhatsApp Image 2026-05-11 at 20.50.46.jpeg"),

  // Videos
  heroVideo: enc("WhatsApp Video 2026-05-11 at 20.50.47.mp4"),
  natureVideo: enc("WhatsApp Video 2026-05-11 at 20.50.47 (1).mp4"),
  foodVideo: enc("WhatsApp Video 2026-05-11 at 20.50.47 (2).mp4"),
  transitionVideo: enc("WhatsApp Video 2026-05-11 at 20.50.47 (3).mp4"),
  ctaVideo: enc("WhatsApp Video 2026-05-11 at 20.50.47 (4).mp4"),
} as const;

export type MediaKey = keyof typeof media;
