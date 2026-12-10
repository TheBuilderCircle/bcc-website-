/** Where the face sits in each speaker photo, found with face detection, so every
 * card can scale and position its photo to put the face at the same spot. All
 * values are fractions of the image: ar = width / height, cx and cy = the centre
 * of the face, fw = the face width. Re-run detection if a photo is replaced. */
export type FaceBox = { ar: number; cx: number; cy: number; fw: number };

export const speakerFaces: Record<string, FaceBox> = {
  "/speakers/amoaning-samuel.webp": { ar: 0.7489, cx: 0.3975, cy: 0.3568, fw: 0.4426 },
  "/speakers/angela-akua-asante.webp": { ar: 0.5944, cx: 0.5369, cy: 0.2750, fw: 0.2930 },
  "/speakers/anthony-kumako.webp": { ar: 0.8000, cx: 0.4982, cy: 0.3364, fw: 0.3890 },
  "/speakers/baah-kusi.webp": { ar: 0.6222, cx: 0.4789, cy: 0.1538, fw: 0.2598 },
  "/speakers/benjamin-anderson.webp": { ar: 0.8744, cx: 0.5040, cy: 0.2728, fw: 0.3687 },
  "/speakers/carlos-amoako.webp": { ar: 0.6600, cx: 0.3764, cy: 0.2159, fw: 0.3662 },
  "/speakers/crypto-popo.webp": { ar: 1.1701, cx: 0.4685, cy: 0.3313, fw: 0.3074 },
  "/speakers/delali-kwasi-dake.webp": { ar: 0.8108, cx: 0.4742, cy: 0.2650, fw: 0.4189 },
  "/speakers/derek-kweku-degbe.webp": { ar: 0.7511, cx: 0.4626, cy: 0.2663, fw: 0.3118 },
  "/speakers/elorm-ofori.webp": { ar: 1.0000, cx: 0.4997, cy: 0.3016, fw: 0.3035 },
  "/speakers/emmanuel-aidoo.webp": { ar: 0.9222, cx: 0.4757, cy: 0.2523, fw: 0.3174 },
  "/speakers/emmanuel-kusi.webp": { ar: 0.9789, cx: 0.4508, cy: 0.3215, fw: 0.3560 },
  "/speakers/elisha-owusu-akyaw.webp": { ar: 0.6667, cx: 0.4700, cy: 0.2500, fw: 0.2700 },
  "/speakers/francis-owusu-mensah.webp": { ar: 1.0000, cx: 0.5180, cy: 0.3250, fw: 0.2400 },
  "/speakers/isaac-aboah.webp": { ar: 0.7144, cx: 0.5393, cy: 0.2115, fw: 0.3131 },
  "/speakers/joseph-kwesi-mills.webp": { ar: 0.8711, cx: 0.5415, cy: 0.2934, fw: 0.3863 },
  "/speakers/kaleel.webp": { ar: 0.6667, cx: 0.5050, cy: 0.3794, fw: 0.3100 },
  "/speakers/joojo-ocran.webp": { ar: 0.6667, cx: 0.5500, cy: 0.4000, fw: 0.3800 },
  "/speakers/jovells-appiah.webp": { ar: 1.1139, cx: 0.4916, cy: 0.4678, fw: 0.4211 },
  "/speakers/kwame-stalwart.webp": { ar: 0.8195, cx: 0.4780, cy: 0.2640, fw: 0.3300 },
  "/speakers/muntala-piniyini-shaibu.webp": { ar: 1.2335, cx: 0.4804, cy: 0.3841, fw: 0.3621 },
  "/speakers/nathaniel-dwamena.webp": { ar: 0.3989, cx: 0.4510, cy: 0.1215, fw: 0.3388 },
  "/speakers/norbert-dziwornu.webp": { ar: 0.7778, cx: 0.4439, cy: 0.3638, fw: 0.4980 },
  "/speakers/peter-adetor.webp": { ar: 0.8056, cx: 0.5026, cy: 0.2057, fw: 0.3044 },
  "/speakers/peter-ayea-okai.webp": { ar: 0.9140, cx: 0.4750, cy: 0.2900, fw: 0.2900 },
  "/speakers/philip-kwaw-sebuabe.webp": { ar: 0.5067, cx: 0.4535, cy: 0.1301, fw: 0.3423 },
  "/speakers/ryan-nii-akwei-brown.webp": { ar: 0.6667, cx: 0.4610, cy: 0.4477, fw: 0.4911 },
  "/speakers/seth-terkper.webp": { ar: 0.9577, cx: 0.5120, cy: 0.3600, fw: 0.4000 },
  "/speakers/suhuyini-hussein.webp": { ar: 0.7484, cx: 0.5060, cy: 0.3600, fw: 0.3900 },
};

/** Card is 4:5, so in card-width units it is 1 wide and 1.25 tall. */
const CARD_H = 1.25;
/** Target face width as a share of the card width, and where its centre sits. */
const FACE_W = 0.34;
const FACE_CY = 0.46;
/** Full-frame photos are cropped tight, so their faces sit a little lower. */
const PHOTO_FACE_CY = 0.5;
/** A cutout's top edge is the top of the head: keep at least this much room above it. */
const HEAD_ROOM = 0.09;
/** Faces are never smaller, or (when filling the card) bigger, than this share of the width. */
const MIN_FACE_W = 0.3;
const MAX_FACE_W = 0.56;

/** Absolute-position style (in % of the card) that puts the face of `src` at about
 * the same size and height on every card, with room above the head. Cutouts reach
 * the card bottom (a tight crop is enlarged to do so, up to MAX_FACE_W); full-frame
 * photos always cover the whole card. */
export function speakerPhotoStyle(src: string, image: "cutout" | "photo") {
  const f = speakerFaces[src];
  if (!f) return undefined;

  if (image === "photo") {
    const wd = Math.max(FACE_W / f.fw, 1, CARD_H * f.ar);
    const hd = wd / f.ar;
    const left = Math.min(0, Math.max(1 - wd, 0.5 - f.cx * wd));
    const top = Math.min(0, Math.max(CARD_H - hd, PHOTO_FACE_CY - f.cy * hd));
    return box(wd, hd, left, top);
  }

  let wd = FACE_W / f.fw;
  // Keep the head from being cropped at the top (but the face from getting tiny).
  wd = Math.min(wd, ((FACE_CY - HEAD_ROOM) / f.cy) * f.ar);
  wd = Math.max(wd, MIN_FACE_W / f.fw);
  // A tight crop would stop short of the card bottom: enlarge it to fill the space
  // between the head room and the bottom edge.
  const fillWd = (CARD_H - HEAD_ROOM) * f.ar;
  if (wd < fillWd) wd = Math.min(fillWd, MAX_FACE_W / f.fw);
  const hd = wd / f.ar;
  const top = Math.max(HEAD_ROOM, FACE_CY - f.cy * hd);
  return box(wd, hd, 0.5 - f.cx * wd, top);
}

function box(wd: number, hd: number, left: number, top: number) {
  return {
    position: "absolute" as const,
    width: `${wd * 100}%`,
    height: `${(hd / CARD_H) * 100}%`,
    left: `${left * 100}%`,
    top: `${(top / CARD_H) * 100}%`,
    maxWidth: "none",
  };
}
