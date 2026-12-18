import altTexts from "@/assets/gallery/alt-texts.json";

const desktopModules = import.meta.glob("@/assets/gallery/gallery-[0-9][0-9].webp", {
  eager: true,
  import: "default",
}) as Record<string, string>;
const mobileModules = import.meta.glob("@/assets/gallery/gallery-[0-9][0-9]-800.webp", {
  eager: true,
  import: "default",
}) as Record<string, string>;

// Intrinsic dimensions of the 2000px desktop file for each photo.
const dimensions: Record<string, [number, number]> = {
  "01": [2000, 1333],
  "02": [2000, 1333],
  "03": [2000, 1305],
  "04": [2000, 1333],
  "05": [2000, 1215],
  "06": [2000, 1156],
  "07": [2000, 1208],
  "08": [2000, 1333],
  "09": [2000, 1083],
  "10": [2000, 1296],
  "11": [2000, 1333],
  "12": [2000, 1333],
  "13": [2000, 1206],
  "14": [1536, 1024],
  "15": [1536, 1024],
};

type GalleryAlts = { en: string; es: string; fr: string };

function findUrl(modules: Record<string, string>, suffix: string) {
  const path = Object.keys(modules).find((k) => k.endsWith(suffix));
  return path ? modules[path] : "";
}

export const gallery = Array.from({ length: 15 }, (_, i) => {
  const n = String(i + 1).padStart(2, "0");
  const key = `gallery-${n}`;
  const [width, height] = dimensions[n];
  return {
    key,
    desktopUrl: findUrl(desktopModules, `${key}.webp`),
    mobileUrl: findUrl(mobileModules, `${key}-800.webp`),
    width,
    height,
    alts: (altTexts as Record<string, GalleryAlts>)[key],
  };
});
