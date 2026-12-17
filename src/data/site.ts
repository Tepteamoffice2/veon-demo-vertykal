// Facts only from veon/client.json (B-F003, B-F004, B-F005, B-F006, B-F007, B-F022) and confirmed socials.
export interface Complex {
  slug: string;
  name: string;
  street: string;
  logo: { file: string; w: number; h: number; w2: number; h2: number };
  tag?: string; // confirmed class only (B-F006, B-F007)
  promo?: string; // B-F006
  quiz?: boolean; // UX-R012: future quiz page
}

export const complexes: Complex[] = [
  {
    slug: "porto-franko",
    name: "Porto Franko",
    street: "вул. Вовчинецька",
    logo: { file: "zhk-porto-franko", w: 72, h: 80, w2: 144, h2: 160 },
    tag: "комфорт+",
    promo: "Знижка −3% на перший внесок. Умови уточнюйте у відділі продажу.",
  },
  {
    slug: "lystopad",
    name: "Lystopad",
    street: "вул. Незалежності, 231",
    logo: { file: "zhk-lystopad", w: 99, h: 80, w2: 199, h2: 160 },
  },
  {
    slug: "mistechko-manufaktura",
    name: "Містечко Мануфактура",
    street: "вул. Ребета, 10Д",
    logo: { file: "zhk-mistechko-manufaktura", w: 111, h: 80, w2: 222, h2: 160 },
  },
  {
    slug: "hydropark-deluxe",
    name: "Hydropark Deluxe",
    street: "вул. Мазепи, 148/2",
    logo: { file: "zhk-hydropark-deluxe", w: 128, h: 78, w2: 256, h2: 156 },
  },
  {
    slug: "urbn",
    name: "URBN",
    street: "вул. Фортечна",
    logo: { file: "zhk-urbn", w: 128, h: 39, w2: 256, h2: 78 },
    tag: "комфорт+",
    quiz: true,
  },
  {
    slug: "mistechko-kozatske",
    name: "Містечко Козацьке",
    street: "вул. Бастіонна, Фортечна",
    logo: { file: "zhk-mistechko-kozatske", w: 128, h: 38, w2: 256, h2: 76 },
  },
];

export const company = {
  name: "Vertical Development",
  legalName: "ТОВ «Інвестиційно-будівельна компанія «ВЕРТИКАЛЬ»",
  city: "Івано-Франківськ",
  street: "вул. Івасюка, 82",
  email: "info@vertykal.if.ua",
  mainPhone: { tel: "+380502401067", label: "+38 050 240 10 67" },
  phones: [
    { tel: "+380502401067", label: "+38 050 240 10 67" },
    { tel: "+380931232791", label: "+38 093 123 27 91" },
    { tel: "+380974231213", label: "+38 097 423 12 13" },
  ],
  mapUrl:
    "https://www.google.com/maps/search/?api=1&query=" +
    encodeURIComponent("Івано-Франківськ, вул. Івасюка, 82"),
};

export const socials = [
  { name: "Instagram", url: "https://www.instagram.com/vertical_ua/" },
  { name: "TikTok", url: "https://www.tiktok.com/@vertical.ua" },
  { name: "YouTube", url: "https://www.youtube.com/channel/UCQZY8ls0CY-YXeoE7_ijVbA" },
  { name: "Facebook", url: "https://www.facebook.com/bkvertykal/" },
];

export const FUTURE = "Розділ у розробці";

/** Public asset path that also works when the site is built with `--base /repo/`. */
export function asset(path: string): string {
  const base = import.meta.env.BASE_URL.endsWith("/") ? import.meta.env.BASE_URL : import.meta.env.BASE_URL + "/";
  return base + path.replace(/^\//, "");
}
