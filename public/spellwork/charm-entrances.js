const svgNS = "http://www.w3.org/2000/svg";
function svg(name, attrs) {
  const shape = document.createElementNS(svgNS, name);
  Object.entries(attrs).forEach(([key, value]) =>
    shape.setAttribute(key, value),
  );
  return shape;
}
function modalTrace(art) {
  const group = svg("g", { class: "seal-rings" });
  art.append(group);
  for (const [r, cls] of [
    [42, "inner-ring"],
    [57, "middle-ring"],
    [70, "outer-ring"],
  ]) {
    group.append(
      svg("circle", { cx: 80, cy: 80, r, class: cls, pathLength: 100 }),
    );
  }
  for (let i = 0; i < 8; i++) {
    const angle = (i * Math.PI) / 4;
    group.append(
      svg("path", {
        d: "M80 5l2 5-2 5-2-5Z",
        transform: "rotate(" + (angle * 180) / Math.PI + " 80 80)",
        class: "seal-mark",
      }),
    );
  }
  group.append(
    svg("path", {
      d: "M80 29l8 40 43 11-43 9-8 43-9-43-42-9 42-11Z",
      class: "seal-star",
      pathLength: 100,
    }),
  );
}
function rails(art) {
  for (const [index, y] of [15, 34, 126, 145].entries()) {
    const trace = svg("path", {
      d: `M4 ${y}h38l10 ${index < 2 ? 8 : -8}h92l10 ${index < 2 ? -8 : 8}h2`,
      class: "rail-trace",
      pathLength: 100,
    });
    trace.style.setProperty("--rail-delay", index * 28 + "ms");
    art.append(trace);
  }
  for (const [index, y] of [17, 39, 121, 143].entries()) {
    const bolt = svg("path", {
      d: `M16 ${y}h20l5 4-5 4H16Z`,
      class: "rail-bolt",
    });
    bolt.style.setProperty("--rail-delay", index * 28 + "ms");
    art.append(bolt);
  }
}
export function mountEntrance(panel, style) {
  const art = svg("svg", {
    viewBox: "0 0 160 160",
    class: "entrance-art " + style,
    "aria-hidden": "true",
    focusable: "false",
  });
  if (style === "seal") modalTrace(art);
  else rails(art);
  panel.prepend(art);
}
