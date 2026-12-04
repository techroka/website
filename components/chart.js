// SPDX-License-Identifier: Apache-2.0
// Copyright 2026 The Techroka Authors

/*
 * Line chart
 * Guide: Returns the SVG for a small trend chart. Each series is a list of [step, value] points. span is the last step on the x axis. Give one series tone "accent" and dots to make it the one to watch. The label and note are read by screen readers, so say what the chart shows.
 * Usage:
 *   import { lineChart } from "./chart.js";
 *   el.innerHTML = lineChart({ label: "Loss", note: "iteration 60 of 200", span: 200, series: [
 *     { name: "training loss", points: [[0, 3.1], [30, 1.4]] },
 *     { name: "held-out loss", points: [[0, 3.7], [30, 1.8]], tone: "accent", dots: true },
 *   ] });
 */

const W = 320;
const H = 180;
const BOX = { l: 12, r: W - 12, t: 30, b: H - 30 };

function esc(value) {
  return String(value).replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;");
}

export function lineChart({ series, span, label = "Chart", note = "" }) {
  const top = Math.max(...series.flatMap((line) => line.points.map(([, value]) => value)), 0.1) * 1.08;
  const spot = ([step, value]) => [
    (BOX.l + (Math.min(step, span) / span) * (BOX.r - BOX.l)).toFixed(1),
    (BOX.b - (value / top) * (BOX.b - BOX.t)).toFixed(1),
  ];
  const grid = [0, 0.5, 1].map((f) => {
    const y = BOX.b - f * (BOX.b - BOX.t);
    return `<line class="grid" x1="${BOX.l}" x2="${BOX.r}" y1="${y}" y2="${y}"/>`;
  }).join("");
  let legendAt = BOX.l;
  const legend = series.map((line) => {
    const text = `<text class="${esc(line.tone || "")}" x="${legendAt}" y="16">${esc(line.name)}</text>`;
    legendAt += line.name.length * 5.6 + 18;
    return text;
  }).join("");
  const lines = series.map((line) => {
    const tone = esc(line.tone || "");
    const dots = line.dots ? line.points.map(spot).map(([cx, cy]) => `<circle class="${tone}" cx="${cx}" cy="${cy}" r="2.6"/>`).join("") : "";
    return `<polyline class="${tone}" points="${line.points.map((point) => spot(point).join(",")).join(" ")}"/>${dots}`;
  }).join("");
  return `<svg class="chart" viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(`${label}. ${note}`)}">${legend}${grid}${lines}<text x="${BOX.l}" y="${H - 8}">${esc(note)}</text></svg>`;
}
