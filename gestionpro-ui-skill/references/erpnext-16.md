# Using GestionPro UI on ERPNext 16

**Nothing on this page was run on a bench.** Hook names and whitelisted methods
were read from the `version-16` branch of `frappe/frappe`; the front-end build
options come from frappe-ui's `vite/README.md`; the route pattern is the one in
Frappe CRM's `hooks.py`. Where a detail was not checked against source, the text
says so. Test on a development site before a client sees it.

ERPNext 16 runs on Frappe Framework 16. Frappe's `package.json` lists jQuery
and Vue 3 as dependencies and does not list frappe-ui, so the built-in
interface, Desk, is not built on it. frappe-ui is a separate Vue 3 library used
by the newer Frappe apps. That gives two routes.

| Route | What you build | Choose it when |
|---|---|---|
| **A. Own front end** | a Vue 3 app served by your Frappe app at its own URL, talking to ERPNext through the API | the client should never see Desk. This is the route the system was designed for |
| **B. Inside Desk** | GestionPro parts inside Desk pages, dialogs and HTML fields | you are adding one screen to an existing Desk installation |

Both need a custom Frappe app to hold the files. Create one with `bench new-app`
or use the client's existing app. `your_app` below stands for its name.

## Route A: your own front end

### 1. Scaffold the front end

This route needs [`frappe-ui-skill`](../../frappe-ui-skill) installed beside this
skill; the links to it on this page resolve only then. Without it, use
frappe-ui's own documentation at <https://ui.frappe.io> and start from
`npm create frappe-ui@latest`.

Follow [`frappe-ui-skill/references/setup.md`](../../frappe-ui-skill/references/setup.md).
Run the scaffold inside the app folder so the front end lives next to the app's
Python package; the paths below assume `apps/your_app/frontend`, which is not
something this page verified the scaffold does by default. In `vite.config.js`, give the plugin your
route and leave its Frappe options on:

```js
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import frappeui from 'frappe-ui/vite'

export default defineConfig({
  plugins: [frappeui({ frontendRoute: '/gp' }), vue()],
})
```

With `frontendRoute: '/gp'`, the plugin's documented defaults are:

- the build goes to `../your_app/public/frontend`, served from
  `/assets/your_app/frontend/`
- the built `index.html` is copied to `../your_app/www/gp.html`
- the dev server proxies `/api`, `/app`, `/assets`, `/files`, `/login` and
  `/private` to the bench

### 2. Route the URL to the app

In `your_app/hooks.py`:

```python
website_route_rules = [
    {"from_route": "/gp/<path:app_path>", "to_route": "gp"},
]
```

This sends every URL under `/gp/` to the `gp` page, so the Vue router can own
the paths. `add_to_apps_screen` in the same file adds a tile for it to the apps
screen; the commented example in the `hooks.py` that `bench new-app` generates
shows its fields.

### 3. Pass the session to the page

`your_app/www/gp.py`, as described in the plugin's "Jinja Boot Data" section:

```python
import frappe

no_cache = 1


def get_context(context):
    context.boot = {
        "csrf_token": frappe.sessions.get_csrf_token(),
        "user": frappe.session.user,
    }
    return context
```

The plugin puts each key of `context.boot` on `window`.
`frappe.sessions.get_csrf_token` exists on `version-16`, and `no_cache = 1` is
what Frappe CRM's own page handler sets. If the scaffold generated a handler,
keep that one.

### 4. Add the stylesheet and the fonts

Copy `assets/gestionpro-ui.css` from this skill to `frontend/src/` and import it
once:

```js
// frontend/src/main.js
import './gestionpro-ui.css'
```

Put the scope class on the app root, in `frontend/index.html`:

```html
<body>
  <div id="app" class="gp-scope"></div>
</body>
```

Icons need the sprite. Copy the `<svg>` sprite from the top of
`references/components.html` into `frontend/index.html`, just inside `<body>`,
or render icons from the project's own Lucide package with class `gp-i`.
Without the symbols an icon draws nothing and nothing reports an error.

**Untested combination.** The scaffold sets up Tailwind with frappe-ui's preset,
which includes Tailwind's forms plugin. Its base styles apply to the whole
page, including inputs inside `.gp-scope`. Whether one of them changes a `gp-`
part was not checked. Compare your first form with the catalogue, focus rings
and input sizes in particular.

Load the three typefaces (Plus Jakarta Sans 600, 700, 800; Inter 400, 500, 600;
IBM Plex Mono 400, 500, 600). All three are under the SIL Open Font License, so
they can be self-hosted in `frontend/public/` with `@font-face`, which avoids a
call to a third-party font service from every client screen.

### 5. Read and write ERPNext data

Use frappe-ui's composables for data and `gp-` parts for what is seen. The
composables are documented in
[`frappe-ui-skill/references/data.md`](../../frappe-ui-skill/references/data.md).

| Screen | Data | Parts |
|---|---|---|
| list | `useList({ doctype, fields, filters, orderBy, limit })` | `#view-list`, `#view-filters`, `#view-columns` |
| document | `useDoc({ doctype, name })` | `#page-doc`, the field parts |
| new document | `useNewDoc(doctype, defaults)` | the field parts, `#doc-quick` |
| the form's fields | `useDoctype` | the fieldtype map |
| validate, cancel | `useCall`, see below | `#doc-actions` |

`useDoctype` returns a DocType's meta. `data.md` does not document its return
shape, so log it once before relying on a property name. Each field in the meta
is a DocField; the properties a form needs are `fieldname`, `label`,
`fieldtype`, `options`, `reqd`, `read_only`, `hidden`, `depends_on` and
`description`.

Validating and cancelling are whitelisted methods in `frappe/client.py` on
`version-16`. Each one is restricted to the HTTP methods shown, and Frappe
rejects any other with a permission error:

| GestionPro action | Method | Arguments | HTTP |
|---|---|---|---|
| Valider | `frappe.client.submit` | `doc`: the whole document | POST or PUT |
| Annuler | `frappe.client.cancel` | `doctype`, `name` | POST or PUT |
| Enregistrer | `frappe.client.save` | `doc` | POST or PUT |
| Supprimer | `frappe.client.delete` | `doctype`, `name` | DELETE or POST |

`useCall` sends GET unless told otherwise, so **pass `method: 'POST'`**. Without
it the call fails and the whole document is put in the query string. The same
applies to `frappe.client.rename_doc`, `set_value` and `insert`.

```js
import { useCall } from 'frappe-ui'

const validate = useCall({ url: 'frappe.client.submit', method: 'POST', immediate: false })

async function valider(doc) {
  try {
    await validate.submit({ doc })
    // toast "Facture FA-2026-0042 validée." and reload the document
  } catch (e) {
    // show e.message in a #fb-alert, in the user's words
  }
}
```

### 6. Map Frappe's states to the parts

| In Frappe | In GestionPro UI |
|---|---|
| `docstatus` 0 | fields are inputs; status pill `gp-status--draft` "Brouillon"; primary button "Valider" |
| `docstatus` 1 | fields are read-only values (`#fld-readonly`); pill from the document's `status` field; primary button is the next step |
| `docstatus` 2 | read-only values; pill `gp-status--cancelled` "Annulée"; no primary button |
| a field with `reqd` | red asterisk in the label (`gp-req`) |
| a server validation error | `#fb-alert` danger, placed at the form, saying how to fix it |
| a permission error | `#fb-empty`, the "denied" variant |

A document already has its number while it is a draft: on `version-16`,
`Document.insert` names the document before it is first saved. Do not write
copy that promises a number "at validation".

**The document trail is not a Frappe concept.** ERPNext links documents through
fields on the document and on its lines, and those fields differ per DocType.
Build the trail for each chain from the link fields you find in that DocType's
meta on the client's site. This page does not list them, because they were not
checked.

### 7. Words

Label the interface in the user's business language. The same word must appear
in the button, the confirmation and the toast.

| ERPNext | GestionPro (French) |
|---|---|
| Save | Enregistrer |
| Submit | Valider |
| Cancel (a document) | Annuler |
| Amend | Corriger |
| Draft, Submitted, Cancelled | Brouillon, Validé, Annulé |
| Quotation | Devis |
| Sales Order | Commande client |
| Delivery Note | Bon de livraison |
| Sales Invoice | Facture de vente |
| Payment Entry | Paiement |
| Purchase Order | Commande fournisseur |
| Purchase Receipt | Réception |
| Purchase Invoice | Facture fournisseur |
| Customer, Supplier, Item | Client, Fournisseur, Article |

### 8. Build

`npm run build` in `frontend/` writes the files described in step 1. Then build
the bench assets and reload the site. The app is at `https://<site>/gp`.

## Route B: inside Desk

Use this to add GestionPro parts to an installation that keeps Desk.

1. Copy `assets/gestionpro-ui.css` to `your_app/public/css/`.
2. In `your_app/hooks.py`:

   ```python
   app_include_css = "/assets/your_app/css/gestionpro-ui.css"
   ```

   `app_include_css` loads a stylesheet on every Desk page. It is one of the
   commented examples in the `hooks.py` template on `version-16`, next to
   `app_include_js`, `page_js` and `doctype_js`.
3. Build the bench assets and reload.
4. Wherever your own code renders markup (a custom page, a dialog body, an HTML
   field), put it inside an element with class `gp-scope`.

What this does and does not do:

- **Desk keeps its look.** The stylesheet only reaches inside `.gp-scope`.
  Desk's sidebar, navbar, list view and form view are unchanged. Restyling Desk
  itself is not what this system does.
- **Dark mode follows Desk.** Desk sets `data-theme` on `<html>`
  (`theme_switcher.js` on `version-16`), which is the attribute the tokens
  switch on.
- **Fonts.** Desk loads Inter (`desk.bundle.scss` imports it on `version-16`)
  but not Plus Jakarta Sans or IBM Plex Mono. Self-host those two in
  `your_app/public/` and add `@font-face` rules to a second stylesheet listed in
  `app_include_css`, or override `--gp-font-display` and `--gp-font-num`.
- **Behaviour.** The parts need the behaviours listed in `SKILL.md`. In Desk you
  write them in plain JavaScript; the script at the end of `components.html` is
  a demo to start from. It does not trap or return focus.
- **Icons.** The sprite must be in the page. Inject it once from a script
  listed in `app_include_js`, or inline the symbols you use.
- **Not run.** This route was not tried on a Desk page.
- **Not checked:** whether a Desk stylesheet has a rule strong enough to
  override a part inside `.gp-scope`. Open the screen and compare it with the
  catalogue.

## Checking a screen

```bash
node <path-to-skill>/scripts/audit-ui.mjs frontend/src
```

Then, in the browser: switch the theme, switch to an Arabic user or set
`dir="rtl"`, open every dialog, and narrow the window until the tables scroll.
