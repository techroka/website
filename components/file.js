// SPDX-License-Identifier: Apache-2.0
// Copyright 2026 The Techroka Authors

/*
 * File input
 * Guide: Import once. Every .file then names the chosen file (or how many), takes a dropped file, and clears when its form resets.
 * Usage:
 *   import "./file.js";
 *   <label class="file"><input type="file"><span class="file-text"><b>Choose a file</b></span><span class="file-name">No file chosen</span></label>
 */

const empty = new WeakMap();

function show(zone) {
  const input = zone.querySelector("input[type=file]");
  const name = zone.querySelector(".file-name");
  if (!input || !name) return;
  if (!empty.has(name)) empty.set(name, name.textContent);
  const files = input.files ? [...input.files] : [];
  name.textContent = files.length === 0 ? empty.get(name) : files.length === 1 ? files[0].name : `${files.length} files`;
  zone.dataset.chosen = String(files.length > 0);
}

const zoneOf = (target) => (target instanceof Element ? target.closest(".file") : null);

document.addEventListener("change", (event) => {
  const zone = zoneOf(event.target);
  if (zone) show(zone);
});

document.addEventListener("reset", (event) => {
  if (!(event.target instanceof HTMLFormElement)) return;
  const zones = event.target.querySelectorAll(".file");
  setTimeout(() => zones.forEach(show));
});

for (const type of ["dragenter", "dragover"]) {
  document.addEventListener(type, (event) => {
    const zone = zoneOf(event.target);
    if (!zone || zone.querySelector("input:disabled")) return;
    event.preventDefault();
    zone.dataset.drag = "true";
  });
}

document.addEventListener("dragleave", (event) => {
  const zone = zoneOf(event.target);
  if (zone && !zone.contains(event.relatedTarget)) delete zone.dataset.drag;
});

document.addEventListener("drop", (event) => {
  const zone = zoneOf(event.target);
  if (!zone) return;
  event.preventDefault();
  delete zone.dataset.drag;
  const input = zone.querySelector("input[type=file]");
  if (!input || input.disabled || !event.dataTransfer?.files.length) return;
  const transfer = new DataTransfer();
  const files = [...event.dataTransfer.files];
  for (const f of input.multiple ? files : files.slice(0, 1)) transfer.items.add(f);
  input.files = transfer.files;
  input.dispatchEvent(new Event("change", { bubbles: true }));
});
