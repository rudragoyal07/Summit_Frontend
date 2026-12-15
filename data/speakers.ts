// Home "Speakers" content: the centre keynote banner and the two tilted side speaker cards (Figma 410:2212).

export interface KeynoteSpeaker {
  name: string;
  role: string;
  /** Composed, pre-masked banner artwork (Figma 410:2233 exported at 2x and clipped to the shield shape). */
  image: string;
}

export interface SideSpeaker {
  name: string;
  role: string;
  photo: string;
  photoClassName?: string;
  /** Left card is mirrored (rotated 174° + flipped in Figma), right card is rotated 6°. */
  mirrored: boolean;
}

export const KEYNOTE_SPEAKER: KeynoteSpeaker = {
  name: "Aman Gupta",
  role: "Founder & CEO, BOAT",
  image: "/images/home/speaker-keynote-banner.webp",
};

export const SIDE_SPEAKERS: SideSpeaker[] = [
  {
    name: "Flying Beast",
    role: "Gaurav Taneja",
    photo: "/images/home/speaker-card-gaurav-taneja.webp",
    photoClassName: "-scale-x-100 translate-y-[8px]",
    mirrored: true,
  },
  {
    name: "Raj Shamani",
    role: "Host, Figuring Out",
    photo: "/images/home/speaker-card-raj-shamani.jpg",
    photoClassName: "origin-[50%_23%] scale-[1.86]",
    mirrored: false,
  },
];

/** Decorative sparkles inside the speakers area (Figma 410:2251–410:2260), area-relative px. */
export const SPEAKER_SPARKLES: { x: number; y: number; size: number }[] = [
  { x: 180, y: 300, size: 6 },
  { x: 210, y: 330, size: 4 },
  { x: 1230, y: 880, size: 4 },
  { x: 240, y: 940, size: 6 },
  { x: 253, y: 947, size: 2 },
  { x: 252, y: 937, size: 4 },
  { x: 1180, y: 940, size: 4 },
  { x: 560, y: 60, size: 4 },
  { x: 900, y: 120, size: 6 },
  { x: 1087, y: 313, size: 6 },
  { x: 94, y: 530, size: 4 },
  { x: 1315, y: 615, size: 3 },
];
