// SPDX-License-Identifier: Apache-2.0
// Copyright 2026 The Techroka Authors

/*
 * Slider
 * Guide: Import once. Every range input inside a .slider then keeps the output beside it showing the current value.
 * Usage:
 *   import "./slider.js";
 *   <span class="slider"><input type="range" min="0" max="2" step="0.1" value="0.2"><output>0.2</output></span>
 */

document.addEventListener("input", (event) => {
  const range = event.target;
  if (!(range instanceof HTMLInputElement) || range.type !== "range") return;
  const output = range.closest(".slider")?.querySelector("output");
  if (output) output.textContent = range.value;
});
