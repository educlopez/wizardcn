import { spark } from "./charm-light.js";

const el = (tag, cls, text) => {
  const node = document.createElement(tag);
  if (cls) node.className = cls;
  if (text) node.textContent = text;
  return node;
};
const button = (cls, text) => {
  const node = el("button", cls, text);
  node.type = "button";
  return node;
};
const fire = (node) => {
  node.dispatchEvent(new Event("input", { bubbles: true }));
  node.dispatchEvent(new Event("change", { bubbles: true }));
};
function buildTrigger(root, native, mark) {
  const label = root.querySelector("label");
  const trigger = button("picker-trigger");
  trigger.id = native.id + "-trigger";
  const value = el("span", "picker-value");
  value.id = trigger.id + "-value";
  const icon = el("span", "picker-glyph");
  icon.dataset.glyph = mark;
  icon.setAttribute("aria-hidden", "true");
  trigger.append(value, icon);
  trigger.setAttribute("aria-labelledby", label.id + " " + value.id);
  trigger.setAttribute("aria-expanded", "false");
  root.append(trigger);
  label.htmlFor = trigger.id;
  native.closest(".picker-native").hidden = true;
  return { trigger, value };
}

export function mountSelect(root) {
  const native = root.querySelector("select");
  if (!native || native.multiple) return;
  const { trigger, value } = buildTrigger(root, native, "chevron");
  const list = el("div", "picker-list");
  list.id = native.id + "-list";
  list.role = "listbox";
  list.setAttribute("aria-labelledby", root.querySelector("label").id);
  list.hidden = true;
  trigger.setAttribute("role", "combobox");
  trigger.setAttribute("aria-haspopup", "listbox");
  trigger.setAttribute("aria-controls", list.id);
  trigger.disabled = native.disabled;
  root.append(list);
  let current = -1,
    search = "",
    lastKey = 0;
  const options = Array.from(native.options, (option, index) => {
    const row = el("div", "picker-option", option.label);
    row.role = "option";
    row.id = list.id + "-" + index;
    if (option.disabled) row.setAttribute("aria-disabled", "true");
    row.addEventListener("pointermove", () => highlight(index, false));
    row.addEventListener("mousedown", (event) => event.preventDefault());
    row.addEventListener("click", () => choose(index));
    list.append(row);
    return { option, row };
  });
  const enabled = options
    .map(({ option }, i) => (option.disabled ? -1 : i))
    .filter((i) => i >= 0);
  function sync() {
    value.textContent = native.selectedOptions[0]?.label || "Choose an option";
    options.forEach(({ row }, i) =>
      row.setAttribute("aria-selected", String(native.selectedIndex === i)),
    );
  }
  function highlight(index, scroll = true) {
    if (!enabled.includes(index)) return;
    if (current >= 0) delete options[current].row.dataset.active;
    current = index;
    options[index].row.dataset.active = "";
    trigger.setAttribute("aria-activedescendant", options[index].row.id);
    if (scroll) {
      const row = options[index].row;
      const bounds = row.getBoundingClientRect();
      const view = list.getBoundingClientRect();
      if (bounds.top < view.top) list.scrollTop += bounds.top - view.top;
      else if (bounds.bottom > view.bottom)
        list.scrollTop += bounds.bottom - view.bottom;
    }
  }
  function open() {
    if (!list.hidden || !enabled.length) return;
    list.hidden = false;
    trigger.setAttribute("aria-expanded", "true");
    const box = trigger.getBoundingClientRect();
    list.dataset.above = String(
      innerHeight - box.bottom < Math.min(200, list.scrollHeight + 14) &&
        box.top > innerHeight - box.bottom,
    );
    highlight(
      enabled.includes(native.selectedIndex)
        ? native.selectedIndex
        : enabled[0],
    );
    spark(list, "unfold", { tone: "feather" });
  }
  function close() {
    if (list.hidden) return;
    list.hidden = true;
    trigger.setAttribute("aria-expanded", "false");
    trigger.removeAttribute("aria-activedescendant");
    if (current >= 0) delete options[current].row.dataset.active;
    current = -1;
    search = "";
  }
  function choose(index) {
    if (!enabled.includes(index)) return;
    const changed = native.selectedIndex !== index;
    native.selectedIndex = index;
    close();
    if (changed) fire(native);
    sync();
    trigger.focus({ preventScroll: true });
    if (changed) spark(trigger, "edge", { tone: "wax" });
  }
  trigger.addEventListener("click", () => (list.hidden ? open() : close()));
  trigger.addEventListener("blur", close);
  trigger.addEventListener("keydown", (event) => {
    if (event.key === "Tab") {
      close();
      return;
    }
    if (event.key === "Escape" && !list.hidden) {
      event.preventDefault();
      close();
      return;
    }
    const key = event.key;
    if (
      [
        "Enter",
        " ",
        "ArrowUp",
        "ArrowDown",
        "Home",
        "End",
        "PageUp",
        "PageDown",
      ].includes(key)
    ) {
      event.preventDefault();
      if (list.hidden) {
        open();
        if (key === "Home") highlight(enabled[0]);
        if (key === "End") highlight(enabled.at(-1));
        return;
      }
      if (key === "Enter" || key === " ") {
        choose(current);
        return;
      }
      const n = enabled.indexOf(current);
      const next =
        key === "Home"
          ? 0
          : key === "End"
            ? enabled.length - 1
            : n + { ArrowUp: -1, ArrowDown: 1, PageUp: -5, PageDown: 5 }[key];
      highlight(enabled[Math.max(0, Math.min(enabled.length - 1, next))]);
    } else if (
      key.length === 1 &&
      !event.altKey &&
      !event.ctrlKey &&
      !event.metaKey
    ) {
      event.preventDefault();
      open();
      if (performance.now() - lastKey > 650) search = "";
      lastKey = performance.now();
      search += key.toLocaleLowerCase("en");
      const needle = [...search].every((c) => c === search[0])
        ? search[0]
        : search;
      const n = enabled.indexOf(current) + 1;
      const next = [...enabled.slice(n), ...enabled.slice(0, n)].find((i) =>
        options[i].option.label.toLocaleLowerCase("en").startsWith(needle),
      );
      if (next !== undefined) highlight(next);
    }
  });
  const outside = (event) => {
    if (!root.contains(event.target)) close();
  };
  document.addEventListener("pointerdown", outside);
  native.addEventListener("change", sync);
  const form = native.form;
  const onReset = () =>
    requestAnimationFrame(() => {
      close();
      sync();
    });
  form?.addEventListener("reset", onReset);
  sync();
  return () => {
    document.removeEventListener("pointerdown", outside);
    native.removeEventListener("change", sync);
    form?.removeEventListener("reset", onReset);
    trigger.remove();
    list.remove();
    root.querySelector("label").htmlFor = native.id;
    native.closest(".picker-native").hidden = false;
  };
}

const full = new Intl.DateTimeFormat("en-US", {
  dateStyle: "full",
  timeZone: "UTC",
});
const brief = new Intl.DateTimeFormat("en-US", {
  dateStyle: "medium",
  timeZone: "UTC",
});
const monthName = new Intl.DateTimeFormat("en-US", {
  month: "long",
  year: "numeric",
  timeZone: "UTC",
});
const weekday = new Intl.DateTimeFormat("en-US", {
  weekday: "long",
  timeZone: "UTC",
});
const validYear = (year) => year >= 1 && year <= 9999;
function utc(y, m, d) {
  const date = new Date(0);
  date.setUTCFullYear(y, m, d);
  return date;
}
function fromISO(value) {
  const [y, m, d] = value.split("-").map(Number);
  return y && m && d ? utc(y, m - 1, d) : null;
}
function iso(date) {
  const pad = (v) => String(v).padStart(2, "0");
  return (
    String(date.getUTCFullYear()).padStart(4, "0") +
    "-" +
    pad(date.getUTCMonth() + 1) +
    "-" +
    pad(date.getUTCDate())
  );
}
function moveMonth(date, delta) {
  const a = utc(date.getUTCFullYear(), date.getUTCMonth() + delta, 1);
  const y = a.getUTCFullYear(),
    m = a.getUTCMonth();
  return validYear(y)
    ? utc(y, m, Math.min(date.getUTCDate(), utc(y, m + 1, 0).getUTCDate()))
    : date;
}

export function mountCalendar(root) {
  const native = root.querySelector('input[type="date"]');
  if (
    !native ||
    typeof HTMLDialogElement === "undefined" ||
    !HTMLDialogElement.prototype.showModal
  )
    return;
  const { trigger, value } = buildTrigger(root, native, "calendar");
  const dialog = el("dialog", "calendar-panel");
  dialog.id = native.id + "-calendar";
  const heading = el(
    "h2",
    "calendar-title",
    root.dataset.calendarTitle || "Choose review date",
  );
  heading.id = dialog.id + "-title";
  dialog.setAttribute("aria-labelledby", heading.id);
  trigger.setAttribute("aria-haspopup", "dialog");
  trigger.setAttribute("aria-controls", dialog.id);
  trigger.disabled = native.disabled;
  const nav = el("div", "calendar-nav");
  const prev = button("calendar-arrow", "");
  const next = button("calendar-arrow", "");
  prev.dataset.direction = "previous";
  next.dataset.direction = "next";
  prev.setAttribute("aria-label", "Previous month");
  next.setAttribute("aria-label", "Next month");
  const month = el("h3", "calendar-month");
  month.id = dialog.id + "-month";
  month.setAttribute("aria-live", "polite");
  nav.append(prev, month, next);
  const grid = el("table", "calendar-grid");
  grid.role = "grid";
  grid.setAttribute("aria-labelledby", month.id);
  const weekdays = grid.createTHead().insertRow();
  for (let i = 0; i < 7; i++) {
    const name = weekday.format(utc(2024, 0, 7 + i));
    const th = el("th", null, name.slice(0, 2));
    th.scope = "col";
    th.setAttribute("abbr", name);
    weekdays.append(th);
  }
  const matrix = grid.createTBody();
  const footer = el("div", "calendar-footer");
  const clear = button("calendar-utility", "Clear date");
  const todayButton = button("calendar-utility", "Today");
  const cancel = button("calendar-utility calendar-close", "Cancel");
  footer.append(clear, todayButton, cancel);
  dialog.append(heading, nav, grid, footer);
  const portal = el("div", root.closest(".spellwork-ui") ? "spellwork-ui" : "");
  portal.append(dialog);
  document.body.append(portal);

  let cursor, today;
  function localToday() {
    const n = new Date();
    return utc(n.getFullYear(), n.getMonth(), n.getDate());
  }
  function sync() {
    value.textContent = native.value
      ? brief.format(fromISO(native.value))
      : "Choose a date";
  }
  function render(focus = false) {
    const y = cursor.getUTCFullYear(),
      m = cursor.getUTCMonth();
    const start = utc(y, m, 1).getUTCDay(),
      days = utc(y, m + 1, 0).getUTCDate();
    const selected = native.value;
    month.textContent = monthName.format(cursor);
    prev.disabled = y === 1 && m === 0;
    next.disabled = y === 9999 && m === 11;
    matrix.replaceChildren();
    let focusTarget;
    for (let i = 0; i < Math.ceil((start + days) / 7) * 7; i++) {
      const row = i % 7 === 0 ? matrix.insertRow() : matrix.lastElementChild;
      const cell = row.insertCell();
      const d = i - start + 1;
      if (d < 1 || d > days) continue;
      const date = utc(y, m, d);
      const key = iso(date);
      const day = button("calendar-day", String(d));
      day.dataset.day = String(d);
      day.setAttribute("aria-label", full.format(date));
      if (key === iso(today)) day.setAttribute("aria-current", "date");
      cell.setAttribute("aria-selected", String(key === selected));
      day.tabIndex = d === cursor.getUTCDate() ? 0 : -1;
      if (day.tabIndex === 0) focusTarget = day;
      day.addEventListener("click", () => commit(date));
      cell.append(day);
    }
    if (focus) focusTarget?.focus({ preventScroll: true });
  }
  function commit(value) {
    const next = value ? iso(value) : "";
    if (native.value !== next) {
      native.value = next;
      fire(native);
    }
    sync();
    dialog.close();
    requestAnimationFrame(() => spark(trigger, "edge", { tone: "prism" }));
  }
  function navigate(delta, direction) {
    cursor = moveMonth(cursor, delta);
    render();
    if (direction.disabled)
      grid
        .querySelector('button[tabindex="0"]')
        ?.focus({ preventScroll: true });
  }
  trigger.addEventListener("click", () => {
    if (dialog.open) return;
    today = localToday();
    cursor = fromISO(native.value) || today;
    render();
    trigger.setAttribute("aria-expanded", "true");
    dialog.showModal();
    spark(dialog, "unfold", { tone: "prism" });
    grid.querySelector('button[tabindex="0"]')?.focus({ preventScroll: true });
  });
  dialog.addEventListener("close", () => {
    trigger.setAttribute("aria-expanded", "false");
    trigger.focus({ preventScroll: true });
  });
  prev.addEventListener("click", () => navigate(-1, prev));
  next.addEventListener("click", () => navigate(1, next));
  cancel.addEventListener("click", () => dialog.close());
  clear.addEventListener("click", () => commit(null));
  todayButton.addEventListener("click", () => commit(localToday()));
  grid.addEventListener("keydown", (event) => {
    const d = Number(event.target.dataset.day);
    if (!d) return;
    const actual = utc(cursor.getUTCFullYear(), cursor.getUTCMonth(), d);
    const delta = {
      ArrowLeft: -1,
      ArrowRight: 1,
      ArrowUp: -7,
      ArrowDown: 7,
      Home: -actual.getUTCDay(),
      End: 6 - actual.getUTCDay(),
    }[event.key];
    let candidate;
    if (delta !== undefined)
      candidate = utc(actual.getUTCFullYear(), actual.getUTCMonth(), d + delta);
    else if (event.key === "PageUp" || event.key === "PageDown")
      candidate = moveMonth(
        actual,
        (event.key === "PageUp" ? -1 : 1) * (event.shiftKey ? 12 : 1),
      );
    if (!candidate) return;
    event.preventDefault();
    if (validYear(candidate.getUTCFullYear())) {
      cursor = candidate;
      render(true);
    }
  });
  const form = native.form;
  const onReset = () => requestAnimationFrame(sync);
  form?.addEventListener("reset", onReset);
  native.addEventListener("change", sync);
  sync();
  return () => {
    if (dialog.open) dialog.close();
    native.removeEventListener("change", sync);
    form?.removeEventListener("reset", onReset);
    portal.remove();
    trigger.remove();
    root.querySelector("label").htmlFor = native.id;
    native.closest(".picker-native").hidden = false;
  };
}
