# Techroka components

The shared interface parts for every Techroka project: design tokens, one small
stylesheet per component, and one script. Plain CSS and plain JavaScript, so they
work in Astro, in a page with no build step, or anywhere else.

See them rendered, with the markup to copy, at `/components` on the website
(`npm run dev`, then http://127.0.0.1:4321/components).

Brand assets (logo, colours, typefaces) are in [`../brand`](../brand/README.md).
The site's own Astro parts (header, footer, isometric art) are in `../src/components`.

## Using them

**In any Techroka project with a bundler**, install the published package
[`@techroka/ui`](https://www.npmjs.com/package/@techroka/ui) and pin the version:

```sh
npm install --save-exact @techroka/ui
```

```css
@import "@techroka/ui/index.css";                /* everything */
@import "@techroka/ui/button.css";               /* or only what the page needs */
```

```js
import { dressSelects } from "@techroka/ui/select.js";
```

**In the website itself**, import the source directly so the gallery always shows the
current files:

```css
@import "../../components/index.css";
```

`tokens.css` and `base.css` come first. The home page imports only tokens, base,
button and link, because its sections have their own scoped styles.

**In a project with no build step** (Koloni), install the package the same way and have
the server hand out `node_modules/@techroka/ui` at a path such as `/ui/`, then link
`/ui/index.css` and import `/ui/select.js`. Never copy the files into the project.

**Fonts** are not included. Load Instrument Sans Variable and Geist Mono Variable
yourself: the website uses `@fontsource-variable`, Koloni ships the two files.

**Dropdowns** need one call after the markup exists, and again after you re-render:

```js
import { dressSelects } from "./select.js";
dressSelects(document.body);
```

## Files

Every file opens with a comment: what the component is, a **Guide** line saying when
to use it, and **Usage** with the markup or call to copy. The gallery prints the same
guide, so the comment is the one place to edit it.

| File | What it gives you |
| --- | --- |
| `tokens.css` | Colours for light and dark, type scale, radii, control height, `.dense` |
| `base.css` | Reset, body, focus ring, `.sr`, reduced motion |
| `icon.css` | `.ic`, the 24px stroke icon |
| `text.css` | `.kicker`, `.fig`, `.mono`, `.note`, `.lead`, `.ch-n` |
| `button.css` | `.button`, `.ghost`, `.danger`, `.small`, `.tool`, `.icon-btn` |
| `link.css` | `.inline-link`, `.arrow-link` |
| `field.css` | `.field`, `.fields`, `.inline`, inputs, text areas, `.code` |
| `check.css` | `.check` for checkboxes and radios, `.switch` |
| `slider.css`, `slider.js` | `.slider` around a range input, with a live value |
| `file.css`, `file.js` | Styled native file input, and `.file`, a drop zone that names the chosen file |
| `select.css`, `select.js` | The dropdown that stands in for the native select; `data-search` adds a filter |
| `search.css` | `.search` |
| `segmented.css` | `.seg` |
| `tabs.css` | `.tabs` |
| `tag.css` | `.tag` |
| `status.css` | `.pill`, `.led`, `.dots` |
| `section.css` | `.sec`, `.sec-count`, `.sec-actions`, `.chips`, `.rowend` |
| `card.css` | `.card`, `.panel`, `.mini` |
| `choice.css` | `.choice`, `.radio` |
| `rows.css` | `.rows`, `.row`, `.io`, `.step` |
| `table.css`, `table.js` | `.table`, `.table-wrap`, `.num`, click-to-sort headers |
| `code.css` | `pre`, `.out`, `.code-card` |
| `checklist.css` | `.gate`, `.tick` |
| `route.css` | `.route`, `.node`, `.step-n` |
| `cells.css` | `.cells` |
| `breadcrumb.css` | `.breadcrumb` |
| `pagination.css` | `.pagination` |
| `feedback.css`, `toast.js` | `.warn`, `.empty`, `.bar`, `.toast`, `toast()` |
| `skeleton.css` | `.skeleton` |
| `tooltip.css`, `tooltip.js` | `data-tip` on any control |
| `menu.css`, `menu.js` | `.menu`, opened with the `popover` attribute |
| `dialog.css`, `dialog.js` | `.dialog`, `confirmDialog()` |
| `chart.css`, `chart.js` | `lineChart()` |
| `iso.css`, `iso.js` | `isoFigure()`, `block()`, the isometric illustration |
| `theme.css`, `theme.js` | `.theme-toggle`, `bindTheme()` |
| `shell.css` | `.shell`, `.shell-main`, `.shell-bar`, `.shell-side`, `.side-head`, `.brand` |
| `anchor.js` | `place()`, used by select, menu and tooltip to sit beside their control |

Scripts that say "import once" (`menu.js`, `tooltip.js`, `slider.js`, `file.js`, `table.js`)
attach themselves to the page. The rest export a function you call.

## Rules

1. **Tokens only.** No colour, font or radius written by hand. If a value is
   missing, add a token.
2. **Light is the default.** Dark is `:root[data-theme="dark"]`, set by a toggle
   and remembered in `localStorage` under `theme`. Do not follow the system setting.
3. **Teal means something.** Use `--accent` for the current pick, a passed state or
   a link the eye should find. Not for decoration. One ink button per view for the
   main action; everything else is ghost.
4. **States have three tones:** `good`, `bad`, `busy`. Anything else is neutral.
   Always say the state in words too; a dot or a colour never stands alone.
5. **Lines, not shadows.** Surfaces are separated by a 1px `--line`. Radius is 7px
   for controls and 12px for cards. No accent stripe down the side of a card.
6. **Mono for labels, sans for reading.** Small uppercase Geist Mono for figure
   labels, field captions and numbers; Instrument Sans at weight 400 or 500 for
   everything a person reads.
7. **Components carry no outside margin.** The page decides the spacing between
   them. This is why they drop into any layout.
8. **Apps are dense.** Put `.dense` on an app shell or sidebar: controls drop to
   2.25rem and text to 0.875rem. Marketing pages stay at the default.
9. **Keyboard and screen reader first.** Real buttons and links, `aria-pressed` on
   toggles, `aria-label` on icon-only buttons, a visible focus ring, and motion
   that stops under `prefers-reduced-motion`.

## Releasing

1. Update `CHANGELOG.md` with a `## <version>` heading and bump `version` in
   `package.json`. Removing or renaming a token or class is a major change.
2. Merge to `main`, then tag and push: `git tag ui-v<version> && git push origin ui-v<version>`.
3. The `release @techroka/ui` workflow checks the tag matches, then publishes to npm with
   provenance. Projects upgrade by bumping their pinned version.

## Adding a component

1. Check the gallery first. Extend an existing part before making a new one.
2. Add `name.css` here (and `name.js` only if it needs behaviour), using tokens.
   Open the file with the comment block: name, `Guide:` on one line, then `Usage:`.
3. Add it to `index.css`.
4. Add an example to `src/pages/components.astro`, in light and dark.
5. Run `npm run build`, add a `CHANGELOG.md` entry, and release it (see Releasing).
