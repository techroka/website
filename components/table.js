// SPDX-License-Identifier: Apache-2.0
// Copyright 2026 The Techroka Authors

/*
 * Table
 * Guide: Import once. Clicking a header button in a .table sorts the rows by that column, numbers as numbers and text as text, and flips the direction on the second click. The header cell needs aria-sort="none" to start with.
 * Usage:
 *   import "./table.js";
 *   <th aria-sort="none"><button type="button">Host</button></th>
 */

document.addEventListener("click", (event) => {
  const button = event.target instanceof Element ? event.target.closest(".table th[aria-sort] button") : null;
  if (!button) return;
  const head = button.closest("th");
  const table = head.closest("table");
  const column = [...head.parentElement.children].indexOf(head);
  const rising = head.getAttribute("aria-sort") !== "ascending";
  for (const other of head.parentElement.children) if (other.hasAttribute("aria-sort")) other.setAttribute("aria-sort", "none");
  head.setAttribute("aria-sort", rising ? "ascending" : "descending");
  const text = (row) => row.children[column]?.textContent.trim() ?? "";
  const rows = [...table.tBodies[0].rows].sort((a, b) => text(a).localeCompare(text(b), undefined, { numeric: true, sensitivity: "base" }));
  table.tBodies[0].append(...(rising ? rows : rows.reverse()));
});
