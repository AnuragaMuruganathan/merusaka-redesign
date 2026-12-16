/** Shared state between the DOM sections and the WebGL stage that draws the one travelling picture. */
export const LAYERS = ['crest', 'door', 'suite', 'villa', 'plate', 'frangipani', 'lotus', 'arch', 'lagoon', 'kite', 'foam', 'leaf', 'star', 'scallop', 'sunset', 'fan', 'burst', 'roofs'] as const;
export type Shape = 'shore' | 'tide' | (typeof LAYERS)[number];
/** width / height of each outline. 0 = stretch to the slot. */
export const ASPECT: Record<Shape, number> = {
  shore: 0, tide: 0, crest: 0, door: 0.92, suite: 1.3, villa: 1.3, plate: 1, frangipani: 1.021, lotus: 1.026, arch: 0, lagoon: 0, kite: 0.95,
  foam: 1.429, leaf: 1.479, star: 1, scallop: 1, sunset: 1.12, fan: 1.977, burst: 1, roofs: 0,
};
/** where the subject sits in photos that are not centred */
export const FOCUS: Record<string, [number, number]> = {
  's-massage': [0.34, 0.5], 's-dewi': [0.5, 0.42], 'o-dance': [0.42, 0.6], lobby: [0.66, 0.5], 'd-bar': [0.52, 0.5], 'r-family': [0.62, 0.5],
  's-beach': [0.5, 0.62], 'd-sea': [0.4, 0.5],
  'd-cake': [0.6, 0.5], dawn: [0.36, 0.42], 'm-garden': [0.5, 0.66], 'main-pool': [0.4, 0.8], 'r-deluxe': [0.4, 0.5], 'r-ocean': [0.62, 0.5], 'r-pool': [0.45, 0.5], 'o-dsc': [0.5, 0.6],
};
export const SECTIONS = [
  { id: 'top', bg: '#f3f6f4', dark: false },
  { id: 'story', bg: '#0b2c30', dark: true },
  { id: 'rooms', bg: '#f3f6f4', dark: false },
  { id: 'dining', bg: '#231f20', dark: true },
  { id: 'spa', bg: '#d5e4df', dark: false },
  { id: 'weddings', bg: '#ffffff', dark: false },
  { id: 'resort', bg: '#12474b', dark: true },
  { id: 'offers', bg: '#5d3b24', dark: true },
  { id: 'contact', bg: '#0b2c30', dark: true },
  { id: 'footer', bg: '#efdcc7', dark: false },
];

export type Look = { shape: Shape; img: string };
export type Slot = { el: HTMLElement; now: Look; next: Look | null; want: Look | null; k: number; grow: number; all: string[]; tint: number };
export const slots = new Map<string, Slot>();
/** signed distance of each section from rest, -1..1 */
export const offs: Record<string, number> = {};
export const stage = { change: null as null | ((id: string, look: Look, grow: number) => void) };

export function place(id: string, el: HTMLElement, look: Look, grow: number, all: string[], tint: number) {
  const s = slots.get(id);
  if (!s) slots.set(id, { el, now: look, next: null, want: null, k: 0, grow, all, tint });
  else if (stage.change) { s.el = el; stage.change(id, look, grow); }
  else Object.assign(s, { el, now: look, grow });
}
export const reduced = () => typeof window !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches;
export const smooth = (a: number, b: number, x: number) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
