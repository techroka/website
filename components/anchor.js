// SPDX-License-Identifier: Apache-2.0
// Copyright 2026 The Techroka Authors

/*
 * Anchor
 * Guide: Places a top-layer panel (anything shown with the popover attribute) beside the control that opened it. It flips to the other side when there is no room, stays inside the window, and closes when the page scrolls or resizes. Select, menu and tooltip all use it.
 * Usage:
 *   import { place } from "./anchor.js";
 *   panel.addEventListener("toggle", (event) => {
 *     if (event.newState === "open") place(button, panel, { side: "below", align: "start", match: true });
 *   });
 */

const GAP = 4;
const EDGE = 8;

export function place(anchor, panel, { side = "below", align = "start", match = false } = {}) {
  const at = anchor.getBoundingClientRect();
  if (match) panel.style.minWidth = `${at.width}px`;
  panel.style.maxHeight = "";
  const width = panel.offsetWidth;
  const height = panel.offsetHeight;
  const below = at.bottom + GAP;
  const above = at.top - GAP - height;
  const fitsBelow = below + height <= window.innerHeight - EDGE;
  const fitsAbove = above >= EDGE;
  const goBelow = side === "above" ? !fitsAbove && fitsBelow : fitsBelow || !fitsAbove;
  const top = goBelow ? below : Math.max(EDGE, above);
  const wanted = { start: at.left, center: at.left + at.width / 2 - width / 2, end: at.right - width }[align];
  panel.style.top = `${top}px`;
  panel.style.left = `${Math.max(EDGE, Math.min(wanted, window.innerWidth - width - EDGE))}px`;
  if (goBelow) panel.style.maxHeight = `${window.innerHeight - top - EDGE}px`;
  panel.dataset.anchored = "";
}

function closeOpen(event) {
  if (event.target instanceof Element && event.target.closest("[data-anchored]")) return;
  for (const panel of document.querySelectorAll("[data-anchored]:popover-open")) panel.hidePopover();
}
window.addEventListener("scroll", closeOpen, true);
window.addEventListener("resize", closeOpen);
