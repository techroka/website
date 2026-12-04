// SPDX-License-Identifier: Apache-2.0
// Copyright 2026 The Techroka Authors

/*
 * Select
 * Guide: Turns every plain select under a root into the Techroka dropdown. The real select stays in the page, hidden, so forms, values and change events work as usual. Call it again after you re-render; a select that is already dressed is only refreshed. Add data-search to a select to get a filter box for long lists. An optgroup becomes a heading over its options.
 * Usage:
 *   import { dressSelects } from "./select.js";
 *   dressSelects(document.body);
 *   select.addEventListener("change", () => console.log(select.value));
 */

import { place } from "./anchor.js";

const CHEVRON = "m6 9 6 6 6-6";
const CHECK = "m5 12.5 4.5 4.5L19 7.5";
const dressed = new WeakMap();

function glyph(path) {
  const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  svg.setAttribute("class", "ic");
  svg.setAttribute("viewBox", "0 0 24 24");
  svg.setAttribute("aria-hidden", "true");
  svg.innerHTML = `<path d="${path}"/>`;
  return svg;
}

function dress(select) {
  if (dressed.has(select)) return dressed.get(select)();

  const wrap = document.createElement("span");
  wrap.className = "pick";
  const button = document.createElement("button");
  button.type = "button";
  button.className = "pick-btn";
  button.setAttribute("aria-haspopup", "listbox");
  const list = document.createElement("ul");
  list.className = "pick-list";
  list.setAttribute("role", "listbox");
  list.popover = "auto";
  select.before(wrap);
  wrap.append(select, button, list);
  select.tabIndex = -1;
  button.popoverTargetElement = list;

  let filter = null;
  if (select.dataset.search !== undefined) {
    filter = document.createElement("input");
    filter.type = "search";
    filter.placeholder = "Filter";
    filter.setAttribute("aria-label", "Filter options");
  }

  const options = () => [...list.querySelectorAll('[role="option"]:not([hidden])')];

  const narrow = () => {
    const wanted = filter.value.trim().toLowerCase();
    for (const item of list.querySelectorAll('[role="option"]')) item.hidden = !item.textContent.toLowerCase().includes(wanted);
    for (const head of list.querySelectorAll(".pick-group")) {
      let next = head.nextElementSibling;
      let shown = false;
      while (next && !next.classList.contains("pick-group")) {
        if (!next.hidden) shown = true;
        next = next.nextElementSibling;
      }
      head.hidden = !shown;
    }
  };

  const sync = () => {
    const name = select.getAttribute("aria-label") || select.closest("label")?.querySelector("span")?.textContent || "";
    const current = select.selectedOptions[0]?.textContent ?? "";
    const text = document.createElement("span");
    text.textContent = current;
    button.replaceChildren(text, glyph(CHEVRON));
    button.disabled = select.disabled;
    button.setAttribute("aria-label", name ? `${name}: ${current}` : current);
    list.setAttribute("aria-label", name);
    const items = [];
    for (const option of select.options) {
      const group = option.parentElement instanceof HTMLOptGroupElement ? option.parentElement : null;
      if (group && group.firstElementChild === option) {
        const head = document.createElement("li");
        head.className = "pick-group";
        head.setAttribute("role", "presentation");
        head.textContent = group.label;
        items.push(head);
      }
      const item = document.createElement("li");
      item.setAttribute("role", "option");
      item.setAttribute("aria-selected", String(option.selected));
      item.tabIndex = -1;
      item.dataset.value = option.value;
      const label = document.createElement("span");
      label.textContent = option.textContent;
      item.append(glyph(CHECK), label);
      items.push(item);
    }
    if (!filter) return list.replaceChildren(...items);
    const box = document.createElement("li");
    box.className = "pick-search";
    box.setAttribute("role", "presentation");
    box.append(filter);
    list.replaceChildren(box, ...items);
  };

  const choose = (value) => {
    list.hidePopover();
    button.focus();
    if (select.value === value) return;
    select.value = value;
    sync();
    select.dispatchEvent(new Event("input", { bubbles: true }));
    select.dispatchEvent(new Event("change", { bubbles: true }));
  };

  select.addEventListener("focus", () => button.focus());
  button.addEventListener("keydown", (event) => {
    if (event.key !== "ArrowDown" && event.key !== "ArrowUp") return;
    event.preventDefault();
    list.showPopover();
  });
  list.addEventListener("toggle", (event) => {
    button.setAttribute("aria-expanded", String(event.newState === "open"));
    if (event.newState !== "open") return;
    if (filter) {
      filter.value = "";
      narrow();
    }
    place(button, list, { match: true });
    (filter || list.querySelector('[aria-selected="true"]') || list.firstElementChild)?.focus();
  });
  list.addEventListener("click", (event) => {
    const item = event.target.closest('[role="option"]');
    if (item) choose(item.dataset.value);
  });
  list.addEventListener("input", (event) => {
    if (event.target !== filter) return;
    event.stopPropagation();
    narrow();
  });
  list.addEventListener("keydown", (event) => {
    const all = options();
    if (event.target === filter) {
      if (event.key === "ArrowDown") {
        event.preventDefault();
        all[0]?.focus();
      } else if (event.key === "Enter") {
        event.preventDefault();
        if (all[0]) choose(all[0].dataset.value);
      }
      return;
    }
    const at = all.indexOf(document.activeElement);
    const jump = { ArrowDown: Math.min(at + 1, all.length - 1), ArrowUp: at - 1, Home: 0, End: all.length - 1 }[event.key];
    if (jump !== undefined) {
      event.preventDefault();
      (all[jump] || filter || all[0])?.focus();
    } else if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      if (at >= 0) choose(all[at].dataset.value);
    } else if (event.key === "Tab") {
      list.hidePopover();
    } else if (event.key.length === 1 && filter) {
      event.preventDefault();
      filter.focus();
      filter.value += event.key;
      narrow();
    } else if (event.key.length === 1) {
      const letter = event.key.toLowerCase();
      [...all.slice(at + 1), ...all.slice(0, at + 1)].find((item) => item.textContent.trim().toLowerCase().startsWith(letter))?.focus();
    }
  });

  dressed.set(select, sync);
  sync();
}

export function dressSelects(root) {
  for (const select of root.querySelectorAll("select")) dress(select);
}
