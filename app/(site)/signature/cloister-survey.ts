// All geometry is in manuscript units (800 × 500). Where a passage meets a
// chamber, their shared floor removes the wall rather than painting over it.
export type Point = readonly [number, number];
type Floor = readonly [number, number, number, number];
export const floors: readonly Floor[] = [
  [72, 77, 230, 156],
  [245, 84, 327, 150],
  [83, 273, 224, 392],
  [259, 294, 330, 368],
  [111, 148, 138, 281],
  [214, 104, 255, 128],
  [275, 147, 299, 304],
  [210, 321, 267, 345],
  [117, 205, 688, 231],
  [469, 79, 552, 154],
  [585, 74, 728, 158],
  [468, 294, 544, 375],
  [577, 275, 720, 392],
  [540, 105, 598, 131],
  [491, 143, 519, 312],
  [524, 323, 595, 349],
  [655, 151, 683, 283],
  [384, 223, 416, 311],
  [351, 307, 449, 396],
];
/** The outer edge of a set of overlapping floors. */
export function wallsOf(floors: readonly Floor[]) {
  const sorted = (at: readonly number[]) =>
    [...new Set(floors.flatMap((r) => at.map((n) => r[n])))].sort((a, b) => a - b);
  const xs = sorted([0, 2]);
  const ys = sorted([1, 3]);
  const inside = (i: number, j: number) =>
    i >= 0 && j >= 0 && i < xs.length - 1 && j < ys.length - 1 &&
    floors.some(([l, t, r, b]) => xs[i] >= l && xs[i + 1] <= r && ys[j] >= t && ys[j + 1] <= b);
  let outline = "";
  for (let i = 0; i < xs.length - 1; i++)
    for (let j = 0; j < ys.length - 1; j++) {
      if (!inside(i, j)) continue;
      const [l, r, t, b] = [xs[i], xs[i + 1], ys[j], ys[j + 1]];
      if (!inside(i - 1, j)) outline += `M${l} ${t}V${b}`;
      if (!inside(i + 1, j)) outline += `M${r} ${t}V${b}`;
      if (!inside(i, j - 1)) outline += `M${l} ${t}H${r}`;
      if (!inside(i, j + 1)) outline += `M${l} ${b}H${r}`;
    }
  return outline;
}
export const walls = wallsOf(floors);
// Two independent circuits, including the last leg back to the first point.
export const alma: readonly Point[] = [
  [125, 132],
  [125, 327],
  [143, 333],
  [286, 333],
  [287, 119],
  [270, 116],
  [147, 116],
];
export const elias: readonly Point[] = [
  [505, 136],
  [505, 335],
  [660, 335],
  [669, 325],
  [669, 130],
  [655, 118],
  [523, 118],
];
export const routes = {
  west: "M400 352V225Q400 218 392 218H132Q125 218 125 209V125",
  east: "M400 352V225Q400 218 408 218H661Q669 218 669 210V125",
};

/* The same cloister on a tall sheet (500 × 800): one gallery with four rooms on each side. */
export const tallFloors: readonly Floor[] = [
  [237, 118, 263, 650],
  [56, 96, 206, 180], [200, 126, 243, 152],
  [296, 92, 444, 178], [257, 126, 300, 152],
  [74, 236, 196, 316], [190, 264, 243, 290],
  [306, 232, 432, 318], [257, 264, 310, 290],
  [54, 372, 208, 486], [202, 418, 243, 444],
  [292, 372, 446, 486], [257, 418, 296, 444],
  [68, 542, 204, 622], [190, 570, 243, 596],
  [296, 540, 434, 624], [257, 570, 308, 596],
  [196, 640, 304, 716],
];
export const tallWalls = wallsOf(tallFloors);
export const tallAlma: readonly Point[] = [
  [150, 139], [250, 139], [250, 431], [150, 431], [250, 431], [250, 277], [140, 277], [250, 277], [250, 139],
];
export const tallElias: readonly Point[] = [
  [364, 583], [250, 583], [250, 277], [366, 277], [250, 277], [250, 431], [360, 431], [250, 431], [250, 583],
];
/** How far each piece of furniture moves from its place on the wide sheet. */
export const tallPlaces: Readonly<Record<string, Point>> = {
  "archive-stacks": [-20, 19], "archive-scrolls": [-23, 22], "writing-desk": [-157, 151],
  "owl-roost": [-120, 156], post: [-283, 18], "winter-trellis": [-26, 99], still: [-141, 253],
  well: [-135, 248], "index-drawers": [-154, 332],
  "glasshouse-bench": [-284, 99], "glasshouse-cloche": [-276, 100],
};
