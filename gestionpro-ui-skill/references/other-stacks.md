# Using GestionPro UI outside ERPNext

The system is one stylesheet and a catalogue of markup. It has no framework
dependency, so it works anywhere HTML and CSS do. Four things are always the
same:

1. Load `assets/gestionpro-ui.css` once.
2. Put class `gp-scope` on the root of what you build.
3. Load the three typefaces, or override the `--gp-font-*` tokens.
4. Build each part as a component of your framework, with the behaviours listed
   in `SKILL.md`. The catalogue's script is a demo, not a library.

Theme and direction are attributes on `<html>`: `data-theme="dark"` and
`dir="rtl"`.

## Plain HTML

```html
<!doctype html>
<html lang="fr" dir="ltr" data-theme="light">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;500;600&family=Inter:wght@400;500;600&family=Plus+Jakarta+Sans:wght@600;700;800&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="gestionpro-ui.css">
</head>
<body class="gp-scope" style="margin:0;background:var(--gp-bg)">
  <button class="gp-btn gp-btn--primary">Valider la facture</button>
</body>
</html>
```

The scope does not style `<body>` itself beyond font and text colour, which is
why the page background and margin are set here.

Icons in the catalogue are an inline SVG sprite at the top of
`components.html`, taken from Lucide 0.460.0 (ISC License). Copy the symbols you
use, or use your project's own Lucide package. An icon is
`<svg class="gp-i"><use href="#i-search"/></svg>`.

## Next.js (App Router)

Checked against the documentation shipped with Next.js 16.3.1, under
`node_modules/next/dist/docs/01-app/`: `01-getting-started/11-css.md` for the
global CSS import and `03-api-reference/02-components/font.md` for the
`variable` option. Next.js changes between major versions: read the docs in the
project's own `node_modules/next/dist/docs/` before writing code, and follow
them if they differ from this page.

Global CSS is imported in the root layout, and `next/font` exposes each font as
a CSS variable:

```tsx
// app/layout.tsx
import { Inter, Plus_Jakarta_Sans, IBM_Plex_Mono } from 'next/font/google'
import './gestionpro-ui.css'
import './gestionpro-fonts.css'

const sans = Inter({ subsets: ['latin'], variable: '--font-inter', display: 'swap' })
const display = Plus_Jakarta_Sans({ subsets: ['latin'], weight: ['600', '700', '800'], variable: '--font-jakarta', display: 'swap' })
const num = IBM_Plex_Mono({ subsets: ['latin'], weight: ['400', '500', '600'], variable: '--font-plex-mono', display: 'swap' })

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr" className={`${sans.variable} ${display.variable} ${num.variable}`}>
      <body className="gp-scope">{children}</body>
    </html>
  )
}
```

```css
/* app/gestionpro-fonts.css: point the system's font tokens at the next/font variables */
:root {
  --gp-font-sans: var(--font-inter), system-ui, sans-serif;
  --gp-font-display: var(--font-jakarta), system-ui, sans-serif;
  --gp-font-num: var(--font-plex-mono), ui-monospace, monospace;
}
body { margin: 0; background: var(--gp-bg); }
```

The three export names (`Inter`, `Plus_Jakarta_Sans`, `IBM_Plex_Mono`) are
declared in the font package of Next.js 16.3.1. The layout above was not run in
a build.

Notes for React:

- A part with behaviour (popover, modal, listbox, tabs, line table) is a Client
  Component. Static parts (status pill, totals, read-only values) can stay on
  the server.
- One component per part, variants as props:
  `<Button variant="primary" size="sm">`, `<Status tone="warning">Impayée</Status>`.
  The class string is built inside the component, never repeated in pages.
- State goes on ARIA attributes, as the CSS expects: `aria-checked`,
  `aria-selected`, `aria-pressed`, `aria-current`, `aria-invalid`.
- To switch theme, set `data-theme` on `<html>`. To teleport an overlay with a
  portal, give the portal root `className="gp-scope"`.

## Vue without Frappe

Same as Route A in [erpnext-16.md](erpnext-16.md), without the Frappe plugin and
hooks: import the stylesheet in `main.js`, put `gp-scope` on `#app`, build
single-file components with props. Use `<Teleport>` for overlays and add
`gp-scope` to the teleported root.

## Tailwind in the same project

Untested. What is known from the stylesheet itself:

- Everything `gp-` is plain CSS and does not need Tailwind.
- The reset is scoped to `.gp-scope` and weighs one class, so component rules
  win over it. Tailwind's own base styles apply to the whole page; whether one
  of them changes a part was not checked. Compare your screen with the
  catalogue.
- To use the tokens in utilities, reference the variables directly
  (`bg-[var(--gp-surface)]`) or map them in the project's Tailwind theme. The
  mapping is not supplied here.
- frappe-ui's Tailwind preset replaces Tailwind's colour, font-size, radius and
  shadow scales (see `frappe-ui-skill/references/setup.md`). GestionPro UI does
  not use those scales, so the two do not collide by name.

## Checking

```bash
node <path-to-skill>/scripts/audit-ui.mjs src/
```

The auditor reads markup, script and style files (`.html`, `.vue`, `.jsx`,
`.tsx`, `.js`, `.ts`, `.svelte`, `.astro`, `.css`, `.scss`, `.less`, `.php`,
`.jinja` and a few more; the script lists them) and exits with code 2 when it
is given nothing it can read. It flags raw colours only in
files that use `gp-` classes or `--gp-` tokens, so the rest of a mixed project
is left alone.
