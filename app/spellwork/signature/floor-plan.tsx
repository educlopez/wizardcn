import { useId } from "react";
import { CloisterFurnishings } from "./cloister-furnishings";
import {
  InkMap, type InkMapProps,
  type InkMapDestination,
} from "@/registry/default/ink-map/ink-map";
import { alma, elias, floors, walls, routes, tallAlma, tallElias, tallFloors, tallPlaces, tallWalls } from "./cloister-survey";

const hall = "M400 352V218";
const destinations: InkMapDestination[] = [
  { id: "sealed-letter", title: "Sealed Letter", description: "Post room. Break the wax to read it.", href: "/spellwork/docs/sealed-letter", x: 653, y: 124, route: routes.east + "H653" },
  { id: "owl-post", title: "Owl Post", description: "Owl loft. A letter that flies in.", href: "/spellwork/docs/owl-post", x: 511, y: 117, route: hall + "H505V128" },
  { id: "potion-meter", title: "Potion Meter", description: "Stillroom. Progress you can pour.", href: "/spellwork/docs/potion-meter", x: 299, y: 334, route: hall + "H287V336" },
  { id: "familiar", title: "Familiars", description: "Winter garden. Small companions for your agents.", href: "/spellwork/docs/familiar", x: 154, y: 338, route: hall + "H125V338" },
  { id: "data-table", title: "Data Table", description: "Archive. Search, sort and page.", href: "/spellwork/docs/data-table", x: 146, y: 124, route: routes.west + "H146" },
  { id: "input", title: "Input", description: "Scriptorium. Fields that take ink.", href: "/spellwork/docs/input", x: 289, y: 113, route: hall + "H287V118" },
  { id: "voice", title: "Voice Relay", description: "Cistern. The room answers when you speak.", href: "/spellwork/docs/voice", x: 506, y: 336, route: hall + "H505V336" },
  { id: "charts", title: "Charts", description: "Glasshouse. Everything that grows.", href: "/spellwork/charts", x: 649, y: 338, route: hall + "H669V338" },
];
const tallHall = "M250 690V";
/** Where each room lies on the tall sheet. */
const tallSpots: Record<string, readonly [x: number, y: number]> = {
  "data-table": [131, 142], "sealed-letter": [370, 142], input: [135, 281], "owl-post": [369, 285],
  familiar: [131, 432], charts: [369, 432], "potion-meter": [140, 584], voice: [364, 584],
};
const tallDestinations = destinations.map((entry) => {
  const [x, y] = tallSpots[entry.id];
  return { ...entry, x, y, route: `${tallHall}${y - 3}H${x}` };
});
const wideLegends = [
  ["M57 178V87Q56 55 85 55H310", "The western survey · instruments and manuscripts in the custody of the keepers · "],
  ["M471 56H710Q748 54 747 88V193", "Chart of the eastern rooms · letters and specimens received by night · "],
  ["M63 280V384Q63 413 97 413H318", "Winter garden · the night presses · catalogue of the lesser herbs · "],
  ["M471 412H710Q745 414 745 380V285", "Eastern conservatory · the cistern stair · surveyed by lantern light · "],
];
const tallLegends = [
  ["M42 330V94Q42 62 74 62H202", "The western survey · instruments and manuscripts in the custody of the keepers · "],
  ["M300 62H426Q459 62 459 94V330", "Chart of the eastern rooms · letters and specimens received by night · "],
  ["M42 500V690Q42 722 74 722H186", "Winter garden · the night presses · catalogue of the lesser herbs · "],
  ["M314 722H426Q459 722 459 690V500", "Eastern conservatory · the cistern stair · surveyed by lantern light · "],
];
const wideNames: [number, number, string][] = [
  [150, 144, "Archive"], [287, 135, "Scriptorium"], [511, 138, "Owl loft"], [653, 104, "Post room"],
  [154, 360, "Winter garden"], [294, 356, "Stillroom"], [506, 356, "Cistern"], [649, 360, "Glasshouse"],
  [400, 340, "Index hall"], [400, 80, "N"],
];
const tallNames: [number, number, string][] = [
  [131, 164, "Archive"], [135, 304, "Scriptorium"], [369, 307, "Owl loft"], [370, 164, "Post room"],
  [131, 456, "Winter garden"], [140, 607, "Stillroom"], [364, 607, "Cistern"], [369, 456, "Glasshouse"],
  [250, 684, "Index hall"], [250, 38, "N"],
];
function Flight({ x, y, steps }: { x: number; y: number; steps: number }) {
  return (
    <g transform={`translate(${x} ${y})`} stroke="#765035" opacity=".8">
      {Array.from({ length: steps }, (_, i) => (
        <path
          key={i}
          d={`M-11 ${i * 4}q9 .6 22 0`}
          strokeWidth={i % 4 === 0 ? 1.1 : 0.65}
        />
      ))}
      <path d={`M-11 -2v${steps * 4}m22 0v-${steps * 4}`} strokeWidth=".7" />
    </g>
  );
}
export function FloorPlan({ tall = false }: { tall?: boolean }) {
  const id = useId();
  const legends = tall ? tallLegends : wideLegends;
  const outline = tall ? tallWalls : walls;
  return (
    <g fill="none" stroke="#715034" strokeLinejoin="round">
      <defs>
        <pattern
          id={id + "hatch"}
          width="4"
          height="4"
          patternUnits="userSpaceOnUse"
        >
          <path
            d="m-1 1 2-2m-1 5 4-4m-1 5 2-2"
            stroke="#593923"
            strokeWidth=".9"
          />
        </pattern>
        {legends.map(([d], i) => (
          <path id={id + i} key={i} d={d} />
        ))}
      </defs>
      {(tall ? tallFloors : floors).map(([l, t, r, b], i) => (
        <rect
          key={i}
          x={l}
          y={t}
          width={r - l}
          height={b - t}
          fill="#f4dfb7"
          fillOpacity=".28"
          stroke="none"
        />
      ))}
      <g data-survey-walls="">
        <path d={outline} strokeWidth="5" strokeLinecap="round" />
        <path d={outline} stroke="#e5c898" strokeWidth="3.3" />
        <path d={outline} stroke={`url(#${id}hatch)`} strokeWidth="3.3" />
      </g>
      {legends.map(([, line], i) => (
        <g key={i}>
          {[0, 1].map((j) => (
            <text
              key={j}
              dy={-2 - j * 6}
              fill="#714b30"
              stroke="none"
              fontSize="7.2"
              fontStyle="italic"
              fontFamily="Georgia, serif"
            >
              <textPath href={"#" + id + i} startOffset={j * 2 + "%"}>
                {line.repeat(2)}
              </textPath>
            </text>
          ))}
        </g>
      ))}
      {tall ? (
        <Flight x={250} y={336} steps={9} />
      ) : (
        <>
          <Flight x={125} y={164} steps={9} />
          <Flight x={669} y={237} steps={8} />
          <Flight x={400} y={258} steps={9} />
          <g strokeWidth=".8" strokeDasharray="2 4">
            <path d="M280 159v38m14-38v38M498 242v41m14-41v41" />
          </g>
        </>
      )}
      <g strokeWidth=".9">
        <CloisterFurnishings places={tall ? tallPlaces : undefined} />
        <g transform={tall ? "translate(-90 -23) scale(.85)" : undefined}>
          <circle cx="400" cy="127" r="26" />
          <circle cx="400" cy="127" r="21" />
          <path d="m400 90 5 33 21 4-21 5-5 33-5-33-21-5 21-4Z" />
        </g>
      </g>
      <g
        fill="#573923"
        stroke="none"
        textAnchor="middle"
        fontFamily="Georgia, serif"
        fontStyle="italic"
        fontSize={tall ? 14 : 11}
      >
        {(tall ? tallNames : wideNames).map(([x, y, label]) => (
          <text key={label} x={x} y={y}>
            {label}
          </text>
        ))}
        <text {...(tall ? { transform: "translate(230 345) rotate(-90)" } : { x: 400, y: 198 })} fontSize="9" letterSpacing="2">
          THE LANTERN GALLERY
        </text>
        <text x={tall ? 250 : 400} y={tall ? 750 : 450} fontSize={tall ? 21 : 19}>
          A survey of the North Cloister
        </text>
        <text x={tall ? 250 : 400} y={tall ? 768 : 466} fontSize="8" letterSpacing="1.8">
          WEST AND EAST PRECINCTS · PLATE IV
        </text>
      </g>
    </g>
  );
}
export function CloisterMap({ bare, opening, tall = false }: Pick<InkMapProps, "bare" | "opening"> & { tall?: boolean }) {
  return (
    <InkMap
      // A sheet folds along its long side, so each shape is a sheet of its own.
      key={tall ? "tall" : "wide"}
      size={tall ? [500, 800] : undefined}
      destinations={tall ? tallDestinations : destinations}
      label="The North Cloister"
      bare={bare}
      opening={opening}
      artwork={<FloorPlan tall={tall} />}
      walkers={[
        { name: "Alma Vesper", points: tall ? tallAlma : alma, seconds: tall ? 38 : 27, phase: 0.27 },
        { name: "Elias Wren", points: tall ? tallElias : elias, seconds: tall ? 43 : 31, phase: 0.65 },
      ]}
    />
  );
}
