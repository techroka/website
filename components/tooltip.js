// SPDX-License-Identifier: Apache-2.0
// Copyright 2026 The Techroka Authors

/*
 * Tooltip
 * Guide: Import once. Any element with data-tip then shows that text after a short hover, or at once on keyboard focus. It is a visual hint only, so keep the same words in aria-label.
 * Usage:
 *   import "./tooltip.js";
 *   <button class="tool" type="button" aria-label="Copy" data-tip="Copy">...</button>
 */

import { place } from "./anchor.js";

const DELAY_MS = 350;
let tip = null;
let owner = null;
let timer = 0;

function show(target) {
  if (!tip) {
    tip = document.createElement("div");
    tip.className = "tip";
    tip.popover = "manual";
    tip.setAttribute("role", "tooltip");
    document.body.append(tip);
  }
  tip.textContent = target.dataset.tip;
  tip.showPopover();
  place(target, tip, { side: "above", align: "center" });
}

function hide() {
  clearTimeout(timer);
  owner = null;
  if (tip?.matches(":popover-open")) tip.hidePopover();
}

const tipped = (event) => (event.target instanceof Element ? event.target.closest("[data-tip]") : null);

document.addEventListener("pointerover", (event) => {
  const target = tipped(event);
  if (target === owner) return;
  hide();
  if (!target) return;
  owner = target;
  timer = setTimeout(() => show(target), DELAY_MS);
});
document.addEventListener("focusin", (event) => {
  const target = tipped(event);
  if (!target?.matches(":focus-visible")) return;
  hide();
  owner = target;
  show(target);
});
for (const type of ["focusout", "pointerdown", "keydown"]) document.addEventListener(type, hide);
