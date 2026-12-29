/**
 * Color sets. Pick one in site.ts, or copy a block here and change the values.
 * `npm test` checks that everything stays readable (WCAG).
 */
export type Palette = {
  label: string;
  /** Page headings, the logo and the dark sections. */
  deep: string;
  /** Buttons and links. White is written on it. */
  main: string;
  /** The step numbers, and the phone number on a dark section. */
  bright: string;
  /** Behind every other section. */
  soft: string;
  /** Smaller headings. Does the job of black. */
  ink: string;
  /** Everything else that's written. */
  text: string;
};

const sets = {
  blue: {
    label: "Harbor blue",
    deep: "#011577",
    main: "#2E3CD7",
    bright: "#5AD5CA",
    soft: "#EEF3FC",
    ink: "#0B1238",
    text: "#3B4263",
  },
  green: {
    label: "Main Street green",
    deep: "#0B3D2E",
    main: "#0E7350",
    bright: "#F2C94C",
    soft: "#EDF5F0",
    ink: "#0A231B",
    text: "#3A4E46",
  },
  red: {
    label: "Brick red",
    deep: "#5C1420",
    main: "#B3261E",
    bright: "#F6C177",
    soft: "#F8F0EF",
    ink: "#2B0E13",
    text: "#574146",
  },
  slate: {
    label: "Slate and orange",
    deep: "#25323E",
    main: "#B8420A",
    bright: "#8CCBE0",
    soft: "#EFF3F5",
    ink: "#161F27",
    text: "#45525D",
  },
} satisfies Record<string, Palette>;

export type PaletteId = keyof typeof sets;
export const palettes: Record<PaletteId, Palette> = sets;
export const paletteIds = Object.keys(sets) as PaletteId[];

export const colorsOf = ({ deep, main, bright, soft, ink, text }: Palette) => ({
  deep,
  main,
  bright,
  soft,
  ink,
  text,
});
const variables = (p: Palette) =>
  Object.entries(colorsOf(p))
    .map(([name, value]) => `--c-${name}:${value}`)
    .join(";");

/** The chosen set as CSS. The demo also carries the others, for the "Make it yours" panel. */
export const paletteCss = (chosen: PaletteId, all: boolean) =>
  [
    `:root{${variables(palettes[chosen])}}`,
    ...(all
      ? paletteIds.map((id) => `:root[data-palette="${id}"]{${variables(palettes[id])}}`)
      : []),
  ].join("");
