---
name: gestionpro-ui-skill
description: Build ERPNext 16 and Frappe screens, or any web interface, in the GestionPro UI system, which keeps the ERPNext backend and replaces what the user sees. Use when building or restyling a list, document form, report, dashboard, point of sale or app shell for a GestionPro client; when turning a Frappe DocType into a GestionPro form; when the user mentions GestionPro UI; or when a Vue, React, Next.js or plain HTML project should carry the GestionPro look. Ships a 58-part HTML catalogue, a scoped drop-in stylesheet, a Frappe fieldtype map and a markup auditor.
license: MIT
---

# GestionPro UI

ERPNext does the accounting, stock and payroll correctly. People still get lost
in it. GestionPro UI is the layer the user sees: one stylesheet, 58 parts, and
five rules that keep every screen answering "where am I, what is this, what do
I do now".

```html
<div class="gp-scope">
  <header class="gp-pagehead">
    <div>
      <div class="gp-pagehead__title">
        <h1>FA-2026-0042</h1>
        <span class="gp-status gp-status--warning">Impayée</span>
      </div>
      <p>Atlas Emballage, <span class="gp-num">1 026,780 DT</span> TTC</p>
    </div>
    <div class="gp-pagehead__actions">
      <button class="gp-btn gp-btn--primary">Enregistrer le paiement</button>
    </div>
  </header>
</div>
```

## Look it up, do not guess

Class names, token names and the markup of each part are in the bundled files.
They are generated from the catalogue, so they are exact. Open the one you need
**before** writing markup.

| Writing this | Read |
|---|---|
| any part: which one, its id, its classes | [references/components.md](references/components.md) |
| the markup of a part | [references/components.html](references/components.html), at the line the index gives |
| a form for a Frappe DocType | the fieldtype map at the top of [references/components.md](references/components.md) |
| an icon, a toast, a state class, a `--cols` knob | "Outside the parts" in [references/components.md](references/components.md) |
| any colour, font, radius, shadow or size | [references/tokens.md](references/tokens.md) |
| a screen on ERPNext 16 or any Frappe site | [references/erpnext-16.md](references/erpnext-16.md) |
| a Next.js, React, Vue or plain HTML project | [references/other-stacks.md](references/other-stacks.md) |

The stylesheet to ship is [assets/gestionpro-ui.css](assets/gestionpro-ui.css)
(`assets/tokens.css` holds the tokens alone).

`components.html` is over 200 KB. Do not read it whole: find the part in the
index, then read only its lines. Opening the file in a browser shows every part
live, with dark mode and right-to-left switches.

If a class is not in `data/classes.json`, it does not exist. If a `--gp-`
property is not in `references/tokens.md`, it does not exist. An invented class
styles nothing and an invented token silently falls through.

## The five orientation rules

These are what the system is for. A screen that breaks one is wrong even if it
looks right.

1. **One place per job.** Seven modules, two levels deep: Ventes, Achats,
   Stock, Comptabilité, Paie, Rapports, Paramètres, with Accueil as the home
   page. Nothing lives on a third level.
2. **Every screen says where you are.** Breadcrumb at the top (`#nav-breadcrumb`),
   document trail under the title (`#nav-docflow`).
3. **Every document says what comes next.** One green primary button per screen.
   Amber is used only for the next step in the chain (`#nav-pagehead`).
4. **Search reaches everything.** One palette for documents, actions and pages
   (`#nav-command`).
5. **Business words, not database words.** "Facture de vente" and "Valider",
   never "Sales Invoice" and "Submit". The same word is used in the button, the
   confirmation and the toast.

## The eight build rules

**1. Everything sits inside `.gp-scope`.** The stylesheet resets and styles only
what is inside that class. It is built that way so it can share a page with
Frappe Desk or Tailwind; neither combination has been tested (see Limits). An
overlay you teleport to `<body>` needs `gp-scope` on its own root.

**2. Tokens only.** Colours, fonts, radii and shadows come from `var(--gp-*)`.
Never write a hex, `rgb()` or `hsl()` value beside a `gp-` class. It will not
follow the theme.

**3. Build components, do not paste HTML.** Turn each part into one reusable
component in the project's own framework and naming (`GpButton.vue`,
`<Button variant="primary">`, `gp_button.html`), with variants as props. The
catalogue is the specification, not a snippet library to copy screen by screen.

**4. State is an attribute first.** The CSS reads `aria-checked`,
`aria-selected`, `aria-pressed`, `aria-current`, `aria-invalid`, `aria-sort`
and `hidden`. Where no ARIA attribute fits, it reads an `is-` class: `is-open`
on `.gp-pop` and `.gp-overlay`, `is-done`, `is-here` and `is-next` on the
trail, `is-loading` on a button. The full table is in the index. Do not invent
`--active` or `--selected` modifiers.

**5. No native `<select>`, date, time, colour, checkbox, radio or range
input.** Use the custom parts (`#fld-select`, `#fld-date`, `#fld-check`,
`#fld-misc`). Text, e-mail, tel, password and textarea inputs are native and
take `.gp-input`.

**6. Numbers are isolated.** Amounts and document numbers use `.gp-num`,
`.is-num` or `.gp-ref`: mono, tabular, and left-to-right even in an Arabic
page. Without that, "1 026,780" renders as "026,780 1" in right-to-left. Dinar
amounts show three decimals. Compute money in integer millimes, never floats.

**7. Status is never colour alone.** `.gp-status--draft` has a hollow dot
(nothing posted, docstatus 0), posted statuses a full dot (docstatus 1),
`.gp-status--cancelled` a struck dash (docstatus 2). Alerts differ by icon.

**8. A table scrolls inside its own frame.** Always
`.gp-tablewrap > .gp-tablescroll > table.gp-table`. The scroller reserves a thin
scrollbar strip on purpose; see Traps.

## From a DocType to a screen

1. Read the DocType's fields in order.
2. Map each field with the fieldtype map. `Tab Break`, `Section Break` and
   `Column Break` give tabs, titled cards and columns (`#fld-layout`). Fields
   sit in a `.gp-cols` grid inside each card; `style="--cols:3"` gives three
   columns.
3. Draft (docstatus 0): fields are inputs. Validated or cancelled (1 or 2):
   the same fields are read-only values (`#fld-readonly`), with no input
   borders. That change is the signal that the document is locked.
4. Put the page header on top, the document trail under it, then the one-line
   next step. Inside the shell the breadcrumb goes in the top bar (`.gp-top`);
   without a shell, put it above the page header. Totals go right-aligned under
   the lines (`#doc-totals`).
5. Choose the one primary button from the document's state: "Enregistrer" on a
   new document that is not saved yet, "Valider" on a saved draft, the next
   step of the chain on a validated document, none on a cancelled one.
6. Label everything in the user's business language (orientation rule 5).

`#page-doc`, `#view-list` and `#view-report` in the catalogue are full pages
assembled this way. `#page-doc` shows a validated invoice; for a draft, combine
its header and trail with the inputs of `#fld-layout` and `#fld-table`.

## Picking the part

| You need | Part |
|---|---|
| the app frame, sidebar and top bar | `#shell-app` |
| a list of documents | `#view-list`, with `#view-filters` and `#view-columns` |
| one document | `#page-doc` |
| editable lines with live totals | `#fld-table`, `#doc-totals` |
| a link to another record | `#fld-link` |
| validate, cancel or approve | `#doc-actions` |
| a short create form inside another form | `#doc-quick` |
| a figure page | `#view-dashboard` |
| a report with totals | `#view-report` |
| a dead end (empty, no result, denied, error) | `#fb-empty` |
| a confirmation or a message | `#fb-modal`, `#fb-pop`, `#fb-toast`, `#fb-alert` |
| a counter sale | `#tool-pos` |
| an Excel import | `#tool-import` |

The index lists all 58.

## Icons

An icon is `<svg class="gp-i"><use href="#i-search"/></svg>`. It draws nothing
unless the page contains the symbol it points to. The sprite is at the top of
`components.html` (the index gives its lines and the list of ids), taken from
Lucide 0.460.0. Copy the symbols you use into the page, or render icons from
the project's own Lucide package with class `gp-i`.

## Behaviour you must write

The stylesheet gives the look. In the product, each interactive part needs
these behaviours from your framework:

- **Popovers** (menus, listbox, link results, date picker): toggle `is-open`,
  close on outside click and on Esc, return focus to the trigger.
- **Overlays** (modal, drawer, palette): add `is-open`, add `gp-locked` to
  `<html>`, close on Esc and on a backdrop click, trap focus, return focus when
  closed.
- **Custom controls**: `role="checkbox"`, `role="switch"`, `role="radio"`,
  `role="slider"`, `role="listbox"` with `role="option"`, `role="tab"`. Space
  and Enter must activate them; arrow keys move within a group.
- **Line table**: Tab or Enter moves to the next cell, Enter on the last cell
  adds a line, totals recompute on every change.
- **List**: selecting rows swaps the toolbar for the bulk-action bar.

The script at the bottom of `components.html` is a demo of most of these, not a
library. It does **not** trap focus, does not return focus to the trigger, and
handles arrow keys only in the command palette and the slider. The date
picker's calendar and the toasts are built by that script, so their markup is
in the script and not in the static part.

## Traps

- **Late scrollbars clip tables.** With `overflow-x:auto`, in the WebKit view
  this was tested in, the scrollbar appeared after layout and grid or flex
  ancestors kept their old height, so a frame with `overflow:hidden` cut off
  the totals row. `.gp-tablescroll` uses `overflow-x:scroll` with a thin
  styled scrollbar instead. Do not change it back.
- **Direction-neutral CSS only.** Use `margin-inline`, `inset-inline`,
  `text-align:start`. Add `gp-flip` to chevrons and arrows so they mirror.
  Number alignment is the one place that uses left and right, on purpose.
- **Two kinds of breakpoint.** Inside the shell, `.gp-app__main` is a
  container and `.gp-doc`, `.gp-cols` and `.gp-desc` collapse on its width.
  Outside a shell the same parts fall back to window-width queries (1180px,
  900px, 720px). Below 1180px, and in a narrow shell, `--cols` is forced to 2.
  Add your own layouts to the container query, not to a new window query.
- **`.gp-pop` panels are positioned by CSS only.** Near the right edge use
  `gp-pop--end`. `gp-pop--up` opens upward; it is in the stylesheet but no part
  in the catalogue shows it.
- **Fonts are not bundled.** The stylesheet names Plus Jakarta Sans, Inter and
  IBM Plex Mono. Load them, or override the three `--gp-font-*` tokens.

## Verifying your work

A screen can build and still be wrong: an invented class styles nothing, a raw
colour looks fine until the theme flips, and a native checkbox ignores the
tokens. After writing UI, run the auditor that ships with this skill, from
wherever the skill is installed:

```bash
node <skill-folder>/scripts/audit-ui.mjs src/
```

It reports unknown `gp-` classes, unknown `--gp-` tokens, unknown icon ids,
native controls and raw colours, and exits non-zero when it finds any. It does
not check behaviour, accessibility, a missing `.gp-scope` or the orientation
rules. Then check by eye:

1. Set `data-theme="dark"` on `<html>`: every surface and text flips.
2. Set `dir="rtl"`: nothing overflows and amounts still read left to right.
3. Open every overlay you added at least once.
4. Narrow the window: tables scroll inside their frame, the page does not.

## Limits

- The catalogue was checked in one browser engine (WebKit). Container queries,
  the styled scrollbar and `color-mix()` were not tested in Chrome or Firefox.
- Nothing in [references/erpnext-16.md](references/erpnext-16.md) was run on a
  bench. It is written from the Frappe `version-16` source and frappe-ui's docs.
- A frappe-ui component keeps Frappe's look. Giving frappe-ui components the
  GestionPro tokens is not covered. Use frappe-ui for data and `gp-` parts for
  what is seen.
- Running this stylesheet beside Tailwind's base styles is untested. That
  includes the front end frappe-ui's scaffold generates, which loads Tailwind
  with its forms plugin.
- Running it inside Frappe Desk is untested.
- There is no Arabic typeface or Arabic wordmark yet. Right-to-left layout was
  checked with French text, on the main screens only.
- Sample fiscal values in the catalogue (matricule fiscal format, timbre, TVA
  rates, account codes, the total in words) are illustrative. Have an
  accountant confirm them before they reach a real invoice.

## Regenerating

`references/components.html` is the single source. Everything else is derived:

```bash
npm run build
```

writes `assets/gestionpro-ui.css`, `assets/tokens.css`, `data/*.json`,
`references/components.md` and `references/tokens.md`. Edit the catalogue, then
rebuild; never edit the generated files.
