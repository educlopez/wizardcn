import { mountCharm } from "./charm-button.js";
import { mountCalendar, mountSelect } from "./charm-pickers.js";
import { mountEntrance } from "./charm-entrances.js";
import { spark } from "./charm-light.js";
const form = document.querySelector("#settings");
const feedback = document.querySelector("#form-feedback");
const light = document.querySelector("#light");
const level = document.querySelector("#light-value");
const prism = document.querySelector("[data-prism]");
const dock = document.querySelector("#preview-text");

for (const root of document.querySelectorAll("[data-charm]")) mountCharm(root);
for (const root of document.querySelectorAll("[data-select]"))
  mountSelect(root);
for (const root of document.querySelectorAll("[data-date]"))
  mountCalendar(root);
mountEntrance(document.querySelector("#preview"), "seal");
mountEntrance(document.querySelector("#drawer"), "rails");
for (const root of document.querySelectorAll("[data-file-picker]")) {
  const native = root.querySelector("input");
  const name = root.querySelector(".file-name");
  const sync = () => {
    name.textContent = native.files[0]?.name ?? "No file selected";
  };
  root.dataset.enhanced = "";
  native.addEventListener("change", sync);
  native.form?.addEventListener("reset", () => requestAnimationFrame(sync));
  sync();
}

for (const ink of document.querySelectorAll("[data-ink]")) {
  let lastGlint = -1000;
  const glint = () => {
    const now = performance.now();
    if (now - lastGlint < 360) return;
    lastGlint = now;
    spark(ink, "edge", { tone: "ink" });
  };
  ink.addEventListener("focusin", glint);
  ink.addEventListener("pointerdown", glint);
  ink.addEventListener("input", () => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (ink.classList.contains("inking")) return;
    ink.classList.add("inking");
  });
  ink.addEventListener("animationend", () => ink.classList.remove("inking"));
  ink.addEventListener("focusout", () => ink.classList.remove("inking"));
}

for (const input of document.querySelectorAll(".seal-control input")) {
  input.addEventListener("change", () =>
    spark(input.nextElementSibling, "stamp", { tone: "wax" }),
  );
}
for (const input of document.querySelectorAll(".feather-control input")) {
  input.addEventListener("change", () =>
    spark(input.nextElementSibling, "lift", {
      tone: "feather",
      reverse: !input.checked,
    }),
  );
}
for (const details of document.querySelectorAll(".disclosure")) {
  details.addEventListener("toggle", () => {
    if (details.open) spark(details, "unfold", { tone: "wax" });
  });
}

function paintLight() {
  const percent = Number(light.value);
  const fraction = percent / 100;
  prism.style.setProperty("--level", percent + "%");
  prism.style.setProperty("--fraction", String(fraction));
  level.value = percent + "%";
}
let lastBeam = -1000;
light.addEventListener("input", () => {
  paintLight();
  const now = performance.now();
  if (now - lastBeam > 115) {
    lastBeam = now;
    spark(prism, "beam", {
      tone: "prism",
      fraction: Number(light.value) / 100,
    });
  }
  if (!matchMedia("(prefers-reduced-motion: reduce)").matches)
    prism.classList.add("refracting");
});
prism.addEventListener("animationend", () =>
  prism.classList.remove("refracting"),
);
prism.addEventListener("focusout", () => prism.classList.remove("refracting"));
paintLight();

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const data = new FormData(form);
  const name = String(data.get("name") ?? "").trim();
  if (name.length < 3) {
    feedback.textContent = "Enter a name with at least three characters.";
    form.elements.namedItem("name").focus();
    return;
  }
  feedback.textContent = "Settings saved in this demo.";
  const date = data.get("review");
  dock.textContent = `${name} · ${data.get("role")} · ${data.get("visibility")} · light at ${data.get("light")}%${date ? " · review " + date : ""}`;
});
form.addEventListener("reset", () => {
  requestAnimationFrame(() => {
    paintLight();
    feedback.textContent = "Form reset.";
  });
});

for (const opener of document.querySelectorAll("[data-open-dialog]")) {
  opener.addEventListener("click", () => {
    const dialog = document.getElementById(opener.dataset.openDialog);
    if (!dialog || dialog.open) return;
    if (dialog.id === "drawer")
      document.querySelector("#digest-state").textContent =
        form.elements.namedItem("digest").checked
          ? "Digest enabled."
          : "Digest disabled.";
    dialog.showModal();
    const latch = dialog.querySelector(".panel-latch");
    const { left, top } = dialog.getBoundingClientRect();
    const box = latch.getBoundingClientRect();
    spark(dialog, dialog.id === "drawer" ? "rails" : "seal", {
      origin: { x: box.left - left + box.width / 2, y: box.top - top + box.height / 2 },
    });
    dialog.addEventListener(
      "close",
      () => {
        if (opener.isConnected) opener.focus({ preventScroll: true });
      },
      { once: true },
    );
  });
}
