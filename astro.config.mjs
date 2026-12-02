// SPDX-License-Identifier: Apache-2.0
// Copyright 2026 The Techroka Authors

import { defineConfig } from "astro/config";

// SITE_URL and BASE_PATH let the same build serve GitHub Pages or a custom domain, default https://techroka.com at /.
export default defineConfig({
  site: process.env.SITE_URL ?? "https://techroka.com",
  base: process.env.BASE_PATH ?? "/",
  trailingSlash: "ignore",
});
