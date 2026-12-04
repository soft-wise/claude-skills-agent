# gestionpro-ui-skill

An agent skill for building interfaces in **GestionPro UI**, the design system
of [GestionPro.tn](https://gestionpro.tn): it keeps the ERPNext backend and
replaces what the user sees. It targets ERPNext 16 and other Frappe sites, and
Next.js, React, Vue and plain HTML projects. What has and has not been tested
on each is under [Limits](#limits).

Works with Claude Code, Claude.ai, and any agent that can read a folder of
Markdown and run Node scripts.

## What it gives an agent

| | |
|---|---|
| `SKILL.md` | the contract: five orientation rules, eight build rules, a part chooser, and the traps |
| `references/components.html` | **the catalogue: 58 parts**, live, with dark mode and right-to-left. Open it in a browser |
| `references/components.md` | the part index, and the map from every Frappe fieldtype to a part |
| `references/tokens.md` | 59 design tokens, light and dark |
| `references/erpnext-16.md` | how to use it on ERPNext 16: own front end, or inside Desk |
| `references/other-stacks.md` | plain HTML, Next.js and React, Vue, Tailwind |
| `assets/gestionpro-ui.css` | the drop-in stylesheet, scoped under `.gp-scope` (`assets/tokens.css` is the tokens alone) |
| `scripts/audit-ui.mjs` | checks written UI against the system |

## Install

**Claude Code**: copy the folder into your skills directory.

```bash
git clone https://github.com/soft-wise/claude-skills-agent.git
cd claude-skills-agent

# for one project
mkdir -p /path/to/project/.claude/skills && cp -r gestionpro-ui-skill /path/to/project/.claude/skills/

# or for every project on this machine
mkdir -p ~/.claude/skills && cp -r gestionpro-ui-skill ~/.claude/skills/
```

Start a new Claude Code session afterwards. The skill is then listed as
`gestionpro-ui-skill` and loads when the task matches its description, or when
you name it.

**For ERPNext work, install [`frappe-ui-skill`](../frappe-ui-skill) the same
way, beside this one.** The ERPNext guide's main route uses frappe-ui to read
and write Frappe data and sends the reader to that skill's `setup.md` and
`data.md`. Without it, use frappe-ui's own documentation at
<https://ui.frappe.io>. The two skills split the work: frappe-ui for data,
GestionPro UI for what is seen.

**Claude.ai**: zip `gestionpro-ui-skill/` and upload it under
Settings → Capabilities → Skills.

**Any other agent**: point it at `SKILL.md`. The references are plain Markdown
and HTML, and the scripts are dependency-free Node. They were run on Node 26. The
build and an earlier revision of the auditor were also run on Node 18.

To update, pull the repository and copy the folder again.

## Use

Ask in plain words. The skill tells the agent which file to open.

On ERPNext 16:

> Use gestionpro-ui-skill. Build the sales invoice screen for our Frappe app
> `sahel_app`: list, document page and the validate dialog, as a Vue front end
> at `/gp`.

> Use gestionpro-ui-skill. Turn the DocType "Maintenance Visit" into a form.
> Read its fields from the site and map each one with the fieldtype map.

In another project:

> Use gestionpro-ui-skill. Add a customer statement page to this Next.js app in
> the GestionPro look, with the totals block and the print preview.

Then check what was written:

```bash
node ~/.claude/skills/gestionpro-ui-skill/scripts/audit-ui.mjs src/
```

## Why the references can be trusted

`references/components.html` is the single source of truth. The stylesheet, the
part index, the token table and the auditor's data are **generated** from it by
`scripts/build.mjs`, so they cannot drift from the catalogue.

The catalogue itself was checked in a browser, not only read:

- eleven scripted interaction batches (listbox, link search, date picker, tabs,
  live invoice totals, row selection, sorting, dialogs, command palette, point
  of sale, theme and direction switches) passed with no script errors
- the same batches passed on a copy of the catalogue rebuilt on the extracted
  `assets/gestionpro-ui.css`, which shows the drop-in stylesheet is complete
- nearly every part was looked at rendered in light mode, and the main screens
  in dark mode and right-to-left
- the Frappe fieldtype list is the one in `frappe/model/__init__.py`

Those batches drove a browser pane on the author's machine and are not shipped,
so that check cannot be re-run from this folder. What ships and can be re-run
is the build and the auditor. What was not checked at all is listed under
Limits.

## The audit script

The reason this is a skill and not a document: it can check its own output.

```bash
node scripts/audit-ui.mjs src/                   # a directory
node scripts/audit-ui.mjs src/pages/Invoice.vue  # one file
```

It catches five failures a passing build does not:

- **an invented `gp-` class**, or an invented `is-` state beside one, which styles nothing
- **an invented `--gp-` token**, which silently falls through
- **an icon id with no symbol**, which draws nothing
- **a native `<select>`, date, time, colour, checkbox, radio or range input**, which ignores the tokens
- **a raw colour** written as the value of a colour property beside `gp-` classes, which looks right until the theme flips

```
$ node scripts/audit-ui.mjs src/pages/Invoice.vue
audited 1 file(s) against 282 classes, 63 custom properties and 59 icons (GestionPro UI 0.2)

unknown-class (2):
  src/pages/Invoice.vue:5  gp-status--paid is not a class in the stylesheet
  src/pages/Invoice.vue:6  gp-btn--xl is not a class in the stylesheet

unknown-token (1):
  src/pages/Invoice.vue:15  --gp-ink is not a token

native-control (2):
  src/pages/Invoice.vue:8  <select>: use the listbox in #fld-select
  src/pages/Invoice.vue:9  <input type="checkbox">: use the custom control

raw-colour (2):
  src/pages/Invoice.vue:10  #5f727a does not follow the theme; use a --gp- token
  src/pages/Invoice.vue:15  rgb(230, 244, 240) does not follow the theme; use a --gp- token
```

Exit code is 1 when anything is found and 2 when nothing could be audited, so
it drops into CI. A raw colour in a print-only rule is reported like any other;
use the `--gp-paper` tokens there.

The auditor reads text, not a syntax tree. Where it cannot be sure, it stays
silent rather than guess, so a clean run is not proof.

What it accepts on purpose:

- a dynamic class such as `gp-btn--${size}`, when some real class starts with that prefix
- a token, an icon or an `is-` state the audited files define themselves
- a component named `<Select>` or `<Input>`, and a custom element such as `<gp-button>`
- a `gp-` word that names a keyframe, a layer, a container or a grid area, or that is a registered component
  name, a storage key or a test id
- text such as "#0042", ids, anchors, file names and package names that contain `gp-`
- anything inside a block comment

Known false positives: a keyframe or grid-area name inside a quoted string, such as
`grid-template-areas: "gp-head gp-body"` or `el.style.animation = "gp-fade .2s"`, is reported as an unknown class.

What it does not check:

- **colours outside a colour declaration**: a hex held in a script constant or passed to canvas, a value on its
  own line inside a multi-line gradient or shadow, less common properties such as `filter` and `text-decoration`,
  named colours (`red`, `white`), and any colour in a file that uses no `gp-` class
- **`is-` states applied from script or a class binding** (`:class`, `classList.toggle`, `clsx`), and an `is-`
  class with no `gp-` class in the same attribute: only a plain `class="..."` attribute that also holds a `gp-`
  class is read
- **native controls created from script over several lines**, or through `setAttribute`
- class names assembled from pieces at run time, and a class stored in a variable named `name`, `key` or `to`
- the names of keyframes, layers and containers: `@container gp-mian` passes
- a colour that follows a `url(...#fragment)` in the same declaration
- text after `//` is still read, except by the native-control check, which skips it. In markup, where `//` is
  not a comment, that can hide a control on the same line
- whether a `.gp-scope` ancestor is present
- behaviour, accessibility, and the five orientation rules. Those need a person.

## Regenerating

```bash
cd gestionpro-ui-skill && npm run build
```

Edit `references/components.html`, then rebuild. The build fails loudly if a
CSS section, a token block or the fieldtype map is missing, if a part uses a
class that has no rule, or if a part or token count quoted in `SKILL.md` or a
README is out of date. Building twice gives no diff.

## Limits

- **One browser engine.** Everything was checked in WebKit. Container queries,
  the styled scrollbar and `color-mix()` were not tested in Chrome or Firefox.
- **No bench run.** `references/erpnext-16.md` is written from the Frappe
  `version-16` source and frappe-ui's documentation. No step in it was executed
  on a site.
- **Not run inside Frappe Desk, and not run beside Tailwind.** The stylesheet is
  scoped so that it should coexist with both. That includes the front end
  frappe-ui's scaffold generates, which loads Tailwind with its forms plugin.
- **No Next.js build.** The layout in `references/other-stacks.md` follows the
  Next.js 16.3.1 documentation but was not built.
- **frappe-ui components keep Frappe's look.** Giving them the GestionPro tokens
  is not covered.
- **Arabic.** Right-to-left layout was checked with French text on the main
  screens only. There is no Arabic typeface or wordmark in the system yet.
- **Sample fiscal values are illustrative**: the matricule fiscal format, the
  timbre, TVA rates, account codes and the total in words. No official source
  was found for the matricule format or the account codes.
- **Catalogue behaviour is a demo.** The script inside `components.html` shows
  most behaviours working once. It does not trap or return focus, and handles
  arrow keys only in the command palette and the slider. It is not a component
  library.

## Licence

The code in this folder is MIT, under the repository's `LICENSE`. Icons are from
[Lucide](https://lucide.dev) 0.460.0 under the ISC License; the notice is in
[`THIRD-PARTY-NOTICES.md`](THIRD-PARTY-NOTICES.md).

**The GestionPro name and logo are not covered by that licence.** They identify
GestionPro.tn and Softwise. Use the system to build GestionPro products; do not
present another product under that name or mark.
