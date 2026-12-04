<img src="brand/readme-banner.png" alt="Techroka: a Malaysian lab for exploring technology in the open" width="100%">

# Techroka website

The Techroka landing page: a static [Astro](https://astro.build) site with no
client-side framework and self-hosted fonts, so it makes no third-party requests.

```sh
npm ci
npm run dev        # http://127.0.0.1:4321
npm run build      # astro check + static output in dist/
npm run preview
```

## Deploying

`.github/workflows/ci.yml` builds every pull request and deploys `main` to
GitHub Pages. In the repository settings, set **Pages → Source** to
**GitHub Actions** once.

Two variables set the public URL at build time. The workflow reads them from
repository variables (Settings → Secrets and variables → Actions → Variables):

| Variable | Workflow default | Custom domain |
| --- | --- | --- |
| `SITE_URL` | `https://techroka.github.io` | `https://<domain>` |
| `BASE_PATH` | `/website` | `/` |

For a custom domain, add it under **Pages → Custom domain**, point DNS at
GitHub Pages, then set the two variables above. Local builds default to `/`.

## Components

Shared interface parts for every Techroka project live in
[`components/`](components/README.md): tokens, one stylesheet per component and the
rules for using them. The gallery is at `/components` (not listed in the sitemap).

## Brand

Logo files and colours live in [`brand/`](brand/README.md).

## Content

Copy and data (projects, steps, principles) live in
`src/data/site.ts`; layout is in `src/pages/index.astro` and `src/components/`.
Add a project to `projects` in `site.ts` when it starts.
