// SPDX-License-Identifier: Apache-2.0
// Copyright 2026 The Techroka Authors

import type { Box } from "../components/Iso.astro";

export const org = "https://github.com/techroka";
export const file = (repo: string, path: string) => `${org}/${repo}/blob/main/${path}`;

export const links = {
  qsafe: `${org}/qsafe`,
  qsafeReleases: `${org}/qsafe/releases`,
  teras: `${org}/teras`,
  koloni: `${org}/koloni`,
  aturan: `${org}/aturan`,
  issues: `${org}/qsafe/issues`,
};

export const steps = [
  {
    title: "Explore",
    body: "Pick a real problem facing Malaysian organisations or the public, and research it in the open.",
  },
  {
    title: "Build",
    body: "Turn what we learn into open-source tools, guides and skills, developed in public on GitHub.",
  },
  {
    title: "Share",
    body: "Release everything under the Apache License 2.0, free for anyone to use, adapt and build on.",
  },
];

const heights = [1.4, 0.8, 1.1, 0.6, 0.9, 1.7, 0.7, 1.2, 0.6, 1.0, 1.5, 0.8, 1.2, 0.7, 0.9, 1.3];
const grid: Box[] = heights.map((h, i) => ({
  x: (i % 4) * 1.35,
  y: Math.floor(i / 4) * 1.35,
  w: 1,
  d: 1,
  h,
  tone: i === 5 || i === 10 ? "hot" : undefined,
}));

const terraces: Box[] = [0, 1, 2, 3, 4].map((i) => ({
  x: i * 0.55,
  y: i * 0.55,
  z: i * 0.5,
  w: 5 - i * 1.1,
  d: 5 - i * 1.1,
  h: 0.5,
  tone: i === 4 ? "hot" : undefined,
}));

const colony: Box[] = [
  [0, 0], [1, 0], [2, 0],
  [0.5, 1], [1.5, 1], [2.5, 1],
  [0, 2], [1, 2], [2, 2],
].map(([c, r], i) => ({
  x: c * 1.15,
  y: r,
  w: 0.9,
  d: 0.8,
  h: 0.55 + ((i * 3) % 5) * 0.14,
  tone: i === 4 ? "hot" : undefined,
}));

const checklist: Box[] = [0, 1, 2, 3, 4].flatMap((i): Box[] => [
  { x: 0, y: i * 0.8, w: 0.5, d: 0.5, h: i === 2 ? 1 : 0.5, tone: i === 2 ? "hot" : undefined },
  { x: 0.8, y: i * 0.8, w: 2.6, d: 0.5, h: 0.3 },
]);

const plot: Box[] = [
  { x: 0, y: 0, w: 3.2, d: 3.2, h: 2.2, tone: "ghost" },
  { x: 0, y: 2.2, w: 1, d: 1, h: 1 },
];

export const projects = [
  {
    name: "QSafe",
    status: "v0.1.0",
    statusHref: links.qsafeReleases,
    summary: "Post-quantum readiness for the systems you run. Inventories the cryptography on your hosts and flags what a quantum computer could break.",
    note: "Follows CyberSecurity Malaysia's PQC Migration Framework and MySEAL. Self-assessment aid only: not an official form, and not affiliated with or endorsed by any agency or regulator.",
    link: { href: links.qsafe, label: "Read the guide" },
    tile: "ink",
    art: grid,
    alt: "A grid of server blocks, two of them flagged.",
  },
  {
    name: "Teras",
    status: "Planned",
    statusHref: null,
    summary: "Baseline skills published in the open: a simpler, public-first companion to internal skill sets.",
    note: null,
    link: { href: links.teras, label: "Follow progress" },
    tile: "accent",
    art: terraces,
    alt: "Stacked terraces rising to a single block.",
  },
  {
    name: "Koloni",
    status: "In development",
    statusHref: null,
    summary: "A colony of local bees: small AI specialists that each do one job on an open-weight model, on your own machine. Teach one, test it, then share it.",
    note: "Runs entirely offline. The hive listens on 127.0.0.1 only.",
    link: { href: links.koloni, label: "Meet the colony" },
    tile: "ink",
    art: colony,
    alt: "A staggered cluster of small cells, one of them highlighted.",
  },
  {
    name: "Aturan",
    status: "In development",
    statusHref: null,
    summary: "A set procedure a bee can follow. Runs a checklist of commands, records what deviated and writes redacted evidence. A local model may explain a failure, never decide it.",
    note: null,
    link: { href: links.aturan, label: "Read the guide" },
    tile: "ink",
    art: checklist,
    alt: "A checklist of rows, one check raised above the others.",
  },
  {
    name: "Your project",
    status: "Open",
    statusHref: null,
    summary: "Have a problem worth exploring in the open? Propose it, and the lab can take it from question to tool.",
    note: null,
    link: { href: org, label: "Propose an idea" },
    tile: "plain",
    art: plot,
    alt: "An empty outlined plot with one block placed in the corner.",
  },
] as const;

export const principles = [
  { title: "Open by default", body: "Code, plans and discussion happen in a public repository anyone can read." },
  { title: "Non-commercial", body: "No paid tiers, no ads and no lock-in. The work exists to be useful." },
  { title: "Privacy first", body: "Our tools run on your own machines, with no telemetry and no phone-home." },
  { title: "Responsible", body: "We build for understanding and defence, never for attacking systems you do not own." },
] as const;

export const community = [
  { n: "01", title: "Contributing guide", body: "How to propose changes and sign off commits", href: file("qsafe", "CONTRIBUTING.md") },
  { n: "02", title: "Open issues", body: "Pick something up or report a problem", href: links.issues },
  { n: "03", title: "Code of conduct", body: "How we work together", href: file("qsafe", "CODE_OF_CONDUCT.md") },
  { n: "04", title: "Security policy", body: "Report a vulnerability privately", href: file("qsafe", "SECURITY.md") },
];
