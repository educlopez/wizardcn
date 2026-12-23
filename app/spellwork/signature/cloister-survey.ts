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
const xs = [...new Set(floors.flatMap((r) => [r[0], r[2]]))].sort(
  (a, b) => a - b,
);
const ys = [...new Set(floors.flatMap((r) => [r[1], r[3]]))].sort(
  (a, b) => a - b,
);
const cells = xs
  .slice(1)
  .map((x, i) =>
    ys
      .slice(1)
      .map((y, j) =>
        floors.some(
          ([l, t, r, b]) => xs[i] >= l && x <= r && ys[j] >= t && y <= b,
        ),
      ),
  );
let outline = "";
for (let i = 0; i < cells.length; i++)
  for (let j = 0; j < cells[i].length; j++) {
    if (!cells[i][j]) continue;
    const l = xs[i],
      r = xs[i + 1],
      t = ys[j],
      b = ys[j + 1];
    if (!cells[i - 1]?.[j]) outline += `M${l} ${t}V${b}`;
    if (!cells[i + 1]?.[j]) outline += `M${r} ${t}V${b}`;
    if (!cells[i][j - 1]) outline += `M${l} ${t}H${r}`;
    if (!cells[i][j + 1]) outline += `M${l} ${b}H${r}`;
  }
export const walls = outline;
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
