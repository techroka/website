// SPDX-License-Identifier: Apache-2.0
// Copyright 2026 The Techroka Authors

/*
 * Dialog
 * Guide: Asks one yes-or-no question before something that cannot be undone. The title says what will happen, the confirm button is named after the action, and Escape or Cancel always backs out. With danger set, Cancel takes the first focus.
 * Usage:
 *   import { confirmDialog } from "./dialog.js";
 *   const yes = await confirmDialog({ title: "Delete Commit subject?", body: "Its examples and tests go with it.", confirm: "Delete", danger: true });
 *   if (yes) remove();
 */

function part(tag, className, text = "") {
  const el = document.createElement(tag);
  el.className = className;
  el.textContent = text;
  return el;
}

export function confirmDialog({ title, body = "", confirm = "Confirm", cancel = "Cancel", danger = false }) {
  const dialog = part("dialog", "dialog dense");
  const form = document.createElement("form");
  form.method = "dialog";
  const main = part("div", "dialog-body");
  main.append(part("h2", "", title));
  if (body) main.append(part("p", "", body));
  const foot = part("div", "dialog-foot");
  const no = part("button", "button ghost", cancel);
  no.value = "no";
  const yes = part("button", danger ? "button danger" : "button", confirm);
  yes.value = "yes";
  (danger ? no : yes).autofocus = true;
  foot.append(no, yes);
  form.append(main, foot);
  dialog.append(form);
  document.body.append(dialog);
  dialog.showModal();
  return new Promise((resolve) => {
    dialog.addEventListener("close", () => {
      dialog.remove();
      resolve(dialog.returnValue === "yes");
    }, { once: true });
  });
}
