// SPDX-License-Identifier: Apache-2.0
// Copyright 2026 The Techroka Authors

/*
 * Isometric figure
 * Guide: Draws the Techroka box illustrations as SVG. A figure is a list of pieces; a piece is one or more boxes, an optional caption (title, sub) and an optional pick value that makes it clickable. Box tones are base, hot, bad, ink and ghost. Use block() to make a box centred on a point. projector() and faces() are the raw geometry, for code that draws its own polygons.
 * Usage:
 *   import { isoFigure, block } from "./iso.js";
 *   el.innerHTML = isoFigure({ label: "Two specialists", pieces: [
 *     { pick: "a", title: "Commit subject", sub: "packed", boxes: [block(0, 0, 1, 1, 1.2, "hot")] },
 *     { title: "New", boxes: [block(2, -2, 1, 1, 0.7, "ghost")] },
 *   ] });
 *   el.addEventListener("click", (event) => console.log(event.target.closest("[data-pick]")?.dataset.pick));
 */

const COS = Math.cos(Math.PI / 6);

function esc(value) {
  return String(value).replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;");
}

export function projector(unit) {
  return (x, y, z) => [(x - y) * COS * unit, ((x + y) * 0.5 - z) * unit];
}

export function faces({ x, y, z = 0, w, d, h }) {
  return {
    top: [[x, y, z + h], [x + w, y, z + h], [x + w, y + d, z + h], [x, y + d, z + h]],
    left: [[x, y + d, z], [x + w, y + d, z], [x + w, y + d, z + h], [x, y + d, z + h]],
    right: [[x + w, y, z], [x + w, y + d, z], [x + w, y + d, z + h], [x + w, y, z + h]],
  };
}

export function block(cx, cy, w, d, h, tone = "base", z = 0) {
  return { x: cx - w / 2, y: cy - d / 2, z, w, d, h, tone };
}

export function isoFigure({ pieces, links = [], label, unit = 34, grow = 1.25 }) {
  const project = projector(unit);
  const seen = [];
  const points = (corners) => corners.map((corner) => {
    const at = project(corner[0], corner[1], corner[2]);
    seen.push(at);
    return at.map((n) => n.toFixed(1)).join(",");
  }).join(" ");

  const body = [...pieces]
    .sort((a, b) => a.boxes[0].x + a.boxes[0].y - (b.boxes[0].x + b.boxes[0].y))
    .map((piece) => {
      const shapes = [...piece.boxes].sort((a, b) => a.z - b.z).map((box) => {
        const side = faces(box);
        return `<g class="${esc(box.tone)}"><polygon class="l" points="${points(side.left)}"/><polygon class="r" points="${points(side.right)}"/><polygon class="t" points="${points(side.top)}"/></g>`;
      }).join("");
      let caption = "";
      if (piece.title) {
        const foot = piece.boxes[0];
        const [tx, ty] = project(foot.x + foot.w, foot.y + foot.d, 0);
        const reach = Math.max(piece.title.length * 3.4, (piece.sub || "").length * 3.1);
        seen.push([tx - reach, ty + 20], [tx + reach, ty + (piece.sub ? 40 : 26)]);
        caption = `<text class="iso-t" x="${tx.toFixed(1)}" y="${(ty + 20).toFixed(1)}">${esc(piece.title)}</text>${piece.sub ? `<text class="iso-s" x="${tx.toFixed(1)}" y="${(ty + 34).toFixed(1)}">${esc(piece.sub)}</text>` : ""}`;
      }
      const pick = piece.pick ? ` data-pick="${esc(piece.pick)}"` : "";
      return `<g class="piece${piece.busy ? " busy" : ""}"${pick}>${shapes}${caption}</g>`;
    }).join("");

  const rails = links.map(([from, to]) => {
    const [x1, y1] = project(from[0], from[1], 0);
    const [x2, y2] = project(to[0], to[1], 0);
    return `<line class="rail" x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}"/>`;
  }).join("");

  const xs = seen.map((p) => p[0]);
  const ys = seen.map((p) => p[1]);
  const pad = 10;
  const left = Math.min(...xs) - pad;
  const top = Math.min(...ys) - pad;
  const width = Math.max(...xs) - left + pad;
  const height = Math.max(...ys) - top + pad;
  return `<svg class="iso" viewBox="${left.toFixed(1)} ${top.toFixed(1)} ${width.toFixed(1)} ${height.toFixed(1)}" style="max-width:${(width * grow).toFixed(0)}px;max-height:${(height * grow).toFixed(0)}px" role="img" aria-label="${esc(label)}">${rails}${body}</svg>`;
}
