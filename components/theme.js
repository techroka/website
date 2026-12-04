// SPDX-License-Identifier: Apache-2.0
// Copyright 2026 The Techroka Authors

/*
 * Theme toggle
 * Guide: Binds a button to the light and dark themes and remembers the choice under the localStorage key "theme". Light is the default. Also set the saved theme in the head before first paint (see theme.css) so the page does not flash.
 * Usage:
 *   import { bindTheme } from "./theme.js";
 *   bindTheme(document.querySelector(".theme-toggle"));
 */

export function bindTheme(button) {
  const root = document.documentElement;
  const sync = () => button.setAttribute("aria-label", root.dataset.theme === "dark" ? "Switch to light theme" : "Switch to dark theme");
  button.addEventListener("click", () => {
    const dark = root.dataset.theme !== "dark";
    if (dark) root.dataset.theme = "dark";
    else delete root.dataset.theme;
    try {
      localStorage.setItem("theme", dark ? "dark" : "light");
    } catch {
      /* storage can be blocked; the toggle still works for this visit */
    }
    sync();
  });
  sync();
}
