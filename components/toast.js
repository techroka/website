// SPDX-License-Identifier: Apache-2.0
// Copyright 2026 The Techroka Authors

/*
 * Toast
 * Guide: A short notice that appears bottom left and leaves by itself. Use it to confirm something that just happened ("Copied") or to report a failure the person did not cause. Never put an action the person must take in a toast; it disappears.
 * Usage:
 *   import { toast } from "./toast.js";
 *   toast("Copied");
 *   toast("Packed commit-subject", { tone: "good" });
 *   toast("Ollama is not answering at 127.0.0.1:11434.", { tone: "bad", ms: 7000 });
 */

let stack = null;

export function toast(message, { tone = "", ms = 4500 } = {}) {
  if (!stack) {
    stack = document.createElement("div");
    stack.className = "toasts";
    stack.popover = "manual";
    document.body.append(stack);
  }
  const item = document.createElement("p");
  item.className = `toast ${tone}`.trim();
  item.setAttribute("role", tone === "bad" ? "alert" : "status");
  item.textContent = message;
  stack.append(item);
  if (stack.matches(":popover-open")) stack.hidePopover();
  stack.showPopover();
  setTimeout(() => {
    item.remove();
    if (!stack.children.length && stack.matches(":popover-open")) stack.hidePopover();
  }, ms);
}
