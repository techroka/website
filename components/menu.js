// SPDX-License-Identifier: Apache-2.0
// Copyright 2026 The Techroka Authors

/*
 * Menu
 * Guide: Import once. Every .menu opened with the popover attribute is then placed under its button, gets arrow-key movement, and closes after an item is chosen. Put your own click handlers on the items.
 * Usage:
 *   import "./menu.js";
 *   <button class="tool" type="button" aria-label="More actions" popovertarget="row-menu">...</button>
 *   <ul class="menu" id="row-menu" popover role="menu"><li role="none"><button type="button" role="menuitem">Duplicate</button></li></ul>
 */

import { place } from "./anchor.js";

const itemsOf = (menu) => [...menu.querySelectorAll('[role="menuitem"]:not(:disabled)')];

document.addEventListener("toggle", (event) => {
  const menu = event.target;
  if (!(menu instanceof Element) || !menu.matches(".menu")) return;
  const opener = menu.id ? document.querySelector(`[popovertarget="${CSS.escape(menu.id)}"]`) : null;
  opener?.setAttribute("aria-expanded", String(event.newState === "open"));
  if (event.newState !== "open") return;
  if (opener) place(opener, menu, { align: "end" });
  itemsOf(menu)[0]?.focus();
}, true);

document.addEventListener("click", (event) => {
  if (!(event.target instanceof Element)) return;
  event.target.closest('.menu [role="menuitem"]')?.closest(".menu").hidePopover();
});

document.addEventListener("keydown", (event) => {
  const menu = event.target instanceof Element ? event.target.closest(".menu") : null;
  if (!menu) return;
  const all = itemsOf(menu);
  const at = all.indexOf(document.activeElement);
  const jump = { ArrowDown: (at + 1) % all.length, ArrowUp: (at - 1 + all.length) % all.length, Home: 0, End: all.length - 1 }[event.key];
  if (jump === undefined) return;
  event.preventDefault();
  all[jump]?.focus();
});
