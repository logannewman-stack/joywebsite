/**
 * The 33 company marks of the logo showcase, in the client's order (READ_ME.txt of her logo
 * package, 01 NSK to 33 Denti.AI), eleven to a ribbon as designed. The files are her package's
 * Website_Assets, byte for byte (the same bytes as the logos embedded in the design), under their
 * package names with hyphens for underscores. width/height are each file's real size.
 */
export type Logo = { name: string; file: string; width: number; height: number };

export const LOGO_ROWS: Logo[][] = [
  [
    { name: "NSK", file: "nsk.png", width: 700, height: 255 },
    { name: "Colgate", file: "colgate.png", width: 700, height: 353 },
    { name: "Ansell", file: "ansell.png", width: 404, height: 125 },
    { name: "Monarch by Air Techniques", file: "monarch-by-air-techniques.png", width: 700, height: 401 },
    { name: "Garrison", file: "garrison.svg", width: 163, height: 39 },
    { name: "LM Instruments", file: "lm-instruments.png", width: 633, height: 315 },
    { name: "Premier Dental", file: "premier.png", width: 763, height: 265 },
    { name: "Medicom", file: "medicom.png", width: 390, height: 80 },
    { name: "Solventum", file: "solventum.png", width: 900, height: 225 },
    { name: "Waterpik", file: "waterpik.png", width: 394, height: 128 },
    { name: "GC America", file: "gc-america.png", width: 676, height: 164 },
  ],
  [
    { name: "VOCO", file: "voco.png", width: 700, height: 249 },
    { name: "PDT", file: "pdt.png", width: 700, height: 697 },
    { name: "Ultradent", file: "ultradent.png", width: 900, height: 594 },
    { name: "Kettenbach Dental", file: "kettenbach-dental.png", width: 700, height: 553 },
    { name: "Parkell", file: "parkell.png", width: 700, height: 212 },
    { name: "Directa USA", file: "directa-usa.png", width: 700, height: 158 },
    { name: "Sunstar GUM", file: "sunstar-gum.png", width: 900, height: 330 },
    { name: "SDI", file: "sdi.png", width: 548, height: 143 },
    { name: "Cloud Dentistry", file: "cloud-dentistry.png", width: 374, height: 68 },
    { name: "Centrix", file: "centrix.png", width: 900, height: 158 },
    { name: "Nordent", file: "nordent.png", width: 700, height: 200 },
  ],
  [
    { name: "vVardis", file: "vvardis.png", width: 900, height: 412 },
    { name: "Kilgore International", file: "kilgore-international.png", width: 700, height: 110 },
    { name: "Crest + Oral-B", file: "crest-oral-b.png", width: 500, height: 124 },
    { name: "Curaden", file: "curaden.png", width: 166, height: 36 },
    { name: "Young Innovations", file: "young-innovations.png", width: 900, height: 249 },
    { name: "Dental Herb", file: "dental-herb.png", width: 700, height: 133 },
    { name: "Lotus", file: "lotus.png", width: 700, height: 345 },
    { name: "Pulpdent", file: "pulpdent.png", width: 900, height: 127 },
    { name: "Dental Hygiene Seminars", file: "dental-hygiene-seminars.png", width: 700, height: 409 },
    { name: "Andau Medical", file: "andau.png", width: 313, height: 122 },
    { name: "Denti.AI", file: "denti-ai.png", width: 171, height: 49 },
  ],
];
