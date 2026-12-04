# GestionPro UI part index

Generated from `components.html` (catalogue version 0.2) by `scripts/build.mjs`. 58 parts.

Each part has a stable id. To get its markup, open `references/components.html` at the line given, or search the file
for `id="<the id>"`. The line numbers are exact for this version of the file. A class that is not listed in
`data/classes.json` does not exist.

## Frappe fieldtype map

To build a form for any DocType, read its fields in order and pick the part from this table.

| Frappe fieldtype | Part | Note |
|---|---|---|
| Data | `#fld-data` | Set the input type from the Email, Phone or URL option. |
| Int, Long Int, Float, Percent, Currency | `#fld-number` | Unit as a suffix. Currency shows three decimals for DT. |
| Select | `#fld-select` | Four options or fewer: radios or segmented. |
| Link, Autocomplete | `#fld-link` | Autocomplete has no create row. |
| Dynamic Link | `#fld-link` | Type select, then link, on one line. |
| Table MultiSelect | `#fld-multiselect` |  |
| Date, Datetime, Time, Duration | `#fld-date` | Datetime is a date field and a time field side by side. |
| Check | `#fld-check` | Switch only in settings pages. |
| Small Text, Text, Long Text | `#fld-text` |  |
| Text Editor, Markdown Editor, HTML Editor, Code, JSON | `#fld-editor` |  |
| Attach, Attach Image, Attachment Gallery, Image | `#fld-attach` |  |
| Password, Phone, Rating, Color, Barcode, Signature, Geolocation, Icon | `#fld-misc` | Icon uses the swatch pattern with icons in place of colours. |
| Read Only | `#fld-readonly` | Also every field of a validated or cancelled document. |
| Tab Break, Section Break, Column Break, Heading, Fold | `#fld-layout` |  |
| Table | `#fld-table` | More than eight columns: edit the line in a drawer. |
| Button | `#act-button` | Secondary style inside a form. |
| HTML, Vue Component | `Free slot` | No part of its own. Render inside a section, built from the parts here. |

## Index

| Group | Parts |
|---|---|
| Foundations | `#fd-color`, `#fd-type`, `#fd-space` |
| Orientation | `#shell-app`, `#nav-breadcrumb`, `#nav-command`, `#nav-docflow`, `#nav-pagehead`, `#nav-notifs` |
| Actions | `#act-button`, `#act-menu` |
| Fields | `#fld-data`, `#fld-number`, `#fld-select`, `#fld-link`, `#fld-multiselect`, `#fld-date`, `#fld-check`, `#fld-text`, `#fld-editor`, `#fld-attach`, `#fld-misc`, `#fld-readonly`, `#fld-layout`, `#fld-table`, `#fld-map` |
| Document | `#doc-status`, `#doc-actions`, `#doc-totals`, `#doc-links`, `#doc-timeline`, `#doc-side`, `#doc-quick`, `#doc-print` |
| Views | `#view-list`, `#view-filters`, `#view-columns`, `#view-report`, `#view-kanban`, `#view-calendar`, `#view-tree`, `#view-dashboard`, `#view-gantt`, `#view-image`, `#view-map`, `#view-inbox`, `#view-file` |
| Feedback | `#fb-alert`, `#fb-toast`, `#fb-modal`, `#fb-pop`, `#fb-progress`, `#fb-empty` |
| Small parts | `#ui-data`, `#ui-nav` |
| Tools | `#tool-import`, `#tool-pos` |
| Assembled | `#page-doc` |

## Outside the parts

Four things every screen needs live outside the parts, in the same file.

| What | Where in `components.html` | Note |
|---|---|---|
| Icon sprite | lines 713 to 773 | An icon is `<svg class="gp-i"><use href="#i-search"/></svg>`. The sprite must be in the page, or the icon is invisible. Copy the symbols you use, or use your project's own Lucide package. |
| Toast container | line 2403 | One `.gp-toasts` per page, at the end of the scoped root. Toasts are appended to it. |
| Demo script | lines 2408 to 2604 | Shows most behaviours once. It is a demo, not a library: it does not trap or return focus. |
| Stylesheet | lines 10 to 705 | The same rules as `assets/gestionpro-ui.css`, unscoped. Use the asset, not this block. |

Icons in the sprite (59): `i-logo`, `i-search`, `i-plus`, `i-minus`, `i-check`, `i-x`, `i-chev-d`, `i-chev-r`, `i-chev-l`, `i-home`, `i-doc`, `i-cart`, `i-bag`, `i-box`, `i-ledger`, `i-users`, `i-user`, `i-chart`, `i-settings`, `i-bell`, `i-cal`, `i-filter`, `i-sort`, `i-more`, `i-print`, `i-down`, `i-up`, `i-clip`, `i-eye`, `i-lock`, `i-trash`, `i-edit`, `i-link`, `i-clock`, `i-warn`, `i-info`, `i-ok`, `i-err`, `i-star`, `i-grip`, `i-sun`, `i-arrow-r`, `i-truck`, `i-cash`, `i-building`, `i-copy`, `i-ext`, `i-list`, `i-kanban`, `i-scan`, `i-pin`, `i-send`, `i-image`, `i-folder`, `i-file`, `i-sheet`, `i-columns`, `i-archive`, `i-checks`

### State classes

State that is not an ARIA attribute is an `is-` class. These are all of them.

| Class | Goes on |
|---|---|
| `is-active` | `.gp-menu__item.is-active` |
| `is-check` | `.is-check` |
| `is-current` | `.gp-step.is-current`, `.gp-step.is-current .gp-step__n` |
| `is-done` | `.gp-flow__step.is-done`, `.gp-flow__step.is-done .gp-flow__name .gp-i`, `.gp-step.is-done`, `.gp-step.is-done .gp-step__n`, `a.gp-flow__step.is-done`, `a.gp-flow__step.is-done:hover .gp-flow__ref` |
| `is-empty` | `[data-value].is-empty` |
| `is-grand` | `.is-grand`, `.is-grand dd`, `.is-grand dt` |
| `is-group` | `.is-group td` |
| `is-head` | `.gp-gantt__row.is-head` |
| `is-here` | `.gp-flow__step.is-here`, `.gp-flow__step.is-here .gp-flow__ref` |
| `is-late` | `.gp-gantt__bar.is-late`, `.is-late` |
| `is-loading` | `.gp-btn.is-loading` |
| `is-next` | `.gp-flow__step.is-next` |
| `is-now` | `.gp-bars__bar.is-now` |
| `is-num` | `.gp-cellin.is-num`, `.is-num`, `td.is-num`, `th.is-num` |
| `is-on` | `.gp-map__pin.is-on`, `.gp-maprow.is-on`, `.is-on`, `button.is-on`, `button.is-on .gp-i` |
| `is-open` | `.gp-mail.is-open`, `.gp-nav.is-open`, `.gp-overlay.is-open`, `.gp-pop.is-open` |
| `is-out` | `.gp-cal__day.is-out` |
| `is-planned` | `.gp-gantt__bar.is-planned` |
| `is-rowact` | `.is-rowact` |
| `is-rowno` | `.is-rowno` |
| `is-today` | `.gp-cal__day.is-today`, `.gp-month__day.is-today` |
| `is-unread` | `.gp-mail.is-unread .gp-mail__from`, `.gp-notif.is-unread` |
| `is-wide` | `.is-wide` |

### Knobs

Custom properties a part reads from a `style` attribute. They are not tokens.

| Property | Use |
|---|---|
| `--c` | colour of one `.gp-swatches` button. Set it to a token. |
| `--cols` | number of columns of `.gp-cols` and `.gp-desc` (default 2). Forced to 2 below 1180px of window width and inside a narrow shell. |
| `--gp-stack-gap` | vertical gap of `.gp-page` and `.gp-stack` children (default 18px). |
| `--v` | value of `.gp-slider` (a percentage) and of `.gp-ring` (a number from 0 to 100). |

### Classes with no example

These are in the stylesheet but no part in the catalogue shows them: `gp-modal--wide`, `gp-pop--up`, `gp-side__label`, `is-group`.

## Foundations

### Colour `#fd-color`

Line 876 of `components.html`.



### Typography `#fd-type`

Line 900 of `components.html`.

Plus Jakarta Sans for titles, Inter for everything read or typed, IBM Plex Mono for amounts and document numbers so columns line up.

Classes: `gp-label`, `gp-help`, `gp-num`, `gp-ref`

### Spacing, radius, elevation, grid `#fd-space`

Line 915 of `components.html`.

Radius depends on the role: 8 for controls, 12 for cards, 16 for overlays. Borders give structure. Shadows are kept for things that float.

Classes: `gp-vstack`, `gp-hstack`, `gp-divider`, `gp-row12`, `gp-c12`, `gp-c6`, `gp-c4`, `gp-c8`, `gp-c3`

## Orientation

### App shell `#shell-app`

Replaces in Frappe: Desk sidebar, navbar, Workspace. Line 943 of `components.html`.

Sidebar, top bar and content. The sidebar lists modules by job. Opening a module shows its documents in the order they are produced (see the assembled page at the end). The home page replaces the Workspace: what needs doing, where you left off, three figures.

Classes: `gp-app`, `gp-side`, `gp-pop`, `gp-pop--block`, `gp-side__org`, `gp-i`, `gp-pop__panel`, `gp-menu__label`, `gp-menu__item`, `gp-nav`, `gp-nav__count`, `gp-side__sp`, `gp-app__main`, `gp-top`, `gp-crumbs`, `gp-top__sp`, `gp-searchbtn`, `gp-kbd`, `gp-btn`, `gp-btn--primary`, `gp-btn--sm`, `gp-btn--ghost`, `gp-btn--icon`, `gp-badge`, `gp-badge__n`, `gp-avatar`, `gp-avatar--amber`, `gp-page`, `gp-pagehead`, `gp-statgrid`, `gp-stat`, `gp-stat__label`, `gp-stat__value`, `gp-stat__foot`, `gp-delta--up`, `gp-delta--down`, `gp-cols`, `gp-card`, `gp-card__head`, `gp-count`, `gp-card__body`, `gp-vstack`, `gp-linkrow`, `gp-ref`

### Breadcrumb `#nav-breadcrumb`

Replaces in Frappe: breadcrumbs. Line 1005 of `components.html`.

Module, list, document. Three levels at most, because the sidebar has two. The last item is the current page and is not a link.

Classes: `gp-crumbs`, `gp-i`, `gp-flip`

### Command palette `#nav-command`

Replaces in Frappe: awesomebar. Line 1017 of `components.html`.

Opens with ⌘K or Ctrl K from anywhere. It finds documents by number or customer name, starts actions, and jumps to pages. Results are grouped and say what kind of thing each one is.

Classes: `gp-hstack`, `gp-searchbtn`, `gp-i`, `gp-kbd`, `gp-overlay`, `gp-overlay--top`, `gp-cmd`, `gp-cmd__in`, `gp-i--lg`, `gp-cmd__list`, `gp-menu__label`, `gp-menu__item`, `is-active`, `gp-ref`, `gp-cmd__foot`

### Document trail `#nav-docflow`

Replaces in Frappe: Connections, "Create" menu. Line 1045 of `components.html`.

The chain a document belongs to, shown under its title. Done steps link to their document. The current step is marked. The next step is the amber one and starts the action. The same part serves purchases: demande, commande fournisseur, réception, facture fournisseur, paiement.

Classes: `gp-flow`, `gp-flow__step`, `is-done`, `gp-flow__name`, `gp-i`, `gp-flow__ref`, `gp-flow__meta`, `is-here`, `is-next`, `gp-flip`

### Page header and next step `#nav-pagehead`

Replaces in Frappe: page title, indicator, primary action, form message. Line 1059 of `components.html`.

Number, status, one line of context, and a single green button. Everything else goes in the menu. The amber line says in one sentence where the document stands. It never carries its own button. The counter with arrows moves through the list the user came from.

Classes: `gp-vstack`, `gp-pagehead`, `gp-pagehead__title`, `gp-status`, `gp-status--warning`, `gp-num`, `gp-pagehead__actions`, `gp-recnav`, `gp-btn`, `gp-btn--ghost`, `gp-btn--icon`, `gp-btn--sm`, `gp-i`, `gp-flip`, `gp-btn--secondary`, `gp-btn--primary`, `gp-next`

### Notification panel `#nav-notifs`

Replaces in Frappe: notification dropdown, ToDo, "Assigned To". Line 1077 of `components.html`.

Opens from the bell. "Pour vous" holds what waits for this user: approvals, assignments, mentions. "Activité" is everything else. An unread item has a dot. Each item names its document and leads to it.

Classes: `gp-notifs`, `gp-notifs__head`, `gp-btn`, `gp-btn--ghost`, `gp-btn--sm`, `gp-i`, `gp-tabs`, `gp-count`, `gp-notif`, `is-unread`, `gp-avatar`, `gp-avatar--info`, `gp-num`, `gp-tl__dot`, `gp-notifs__foot`, `gp-link`

## Actions

### Button `#act-button`

Replaces in Frappe: Button, primary action, secondary action. Line 1097 of `components.html`.

One primary button per screen. Secondary for the safe alternative, ghost for "cancel" and toolbars, danger only inside a confirmation.

Classes: `gp-vstack`, `gp-hstack`, `gp-btn`, `gp-btn--primary`, `gp-btn--secondary`, `gp-btn--ghost`, `gp-btn--danger`, `gp-btn--danger-quiet`, `gp-btn--sm`, `gp-btn--lg`, `gp-i`, `gp-btn--icon`, `is-loading`, `gp-spin`, `gp-btn-group`, `gp-muted`, `gp-kbd`

### Menu and split button `#act-menu`

Replaces in Frappe: Menu, Actions and Create dropdowns. Line 1128 of `components.html`.

ERPNext scatters actions across three dropdowns. Here there is one menu for secondary actions, and a split button when the primary action has close variants. Destructive items sit last, after a separator.

Classes: `gp-hstack`, `gp-pop`, `gp-btn`, `gp-btn--secondary`, `gp-i`, `gp-pop__panel`, `gp-menu__item`, `gp-menu__sep`, `gp-menu__item--danger`, `gp-btn-group`, `gp-btn--primary`, `gp-pop--end`, `gp-btn--icon`

## Fields

### Text input `#fld-data`

Replaces in Frappe: Data (also the Email, URL and Name options). Line 1162 of `components.html`.

Required fields carry a red asterisk. An error replaces the hint and says how to fix the value. Read-only and disabled look different: read-only can be copied, disabled cannot be used yet.

Classes: `gp-cols`, `gp-field`, `gp-label`, `gp-req`, `gp-input`, `gp-help`, `gp-error`, `gp-i`, `gp-affix`, `gp-affix__pre`, `gp-num`

### Numbers and currency `#fld-number`

Replaces in Frappe: Int, Long Int, Float, Percent, Currency. Line 1175 of `components.html`.

Numbers are right-aligned in the mono face. The unit sits in a fixed suffix, never typed by the user. Dinar amounts always show three decimals, with a comma.

Classes: `gp-cols`, `gp-field`, `gp-label`, `gp-input`, `gp-input--num`, `gp-affix`, `gp-affix__suf`

### Select `#fld-select`

Replaces in Frappe: Select. Line 1186 of `components.html`.

A custom listbox, so it looks the same in every browser and in dark mode. With four options or fewer, prefer radios or a segmented control (see Check, switch, radio).

Classes: `gp-link`, `gp-cols`, `gp-field`, `gp-label`, `gp-pop`, `gp-pop--block`, `gp-pop--fill`, `gp-input`, `gp-select`, `gp-i`, `gp-pop__panel`, `gp-menu__item`, `gp-req`, `is-empty`

### Link `#fld-link`

Replaces in Frappe: Link, Dynamic Link, Autocomplete. Line 1218 of `components.html`.

The field that connects documents, and the one people fight with most in ERPNext. Here each result shows a second line to tell two similar records apart, the last row creates a record without leaving the form, and the button on the right opens the chosen record. Autocomplete uses the same part without the create row. Dynamic Link is a select for the type followed by a link.

Classes: `gp-cols`, `gp-field`, `gp-label`, `gp-req`, `gp-pop`, `gp-pop--block`, `gp-pop--fill`, `gp-affix`, `gp-affix__pre`, `gp-i`, `gp-affix__btn`, `gp-pop__panel`, `gp-menu__item`, `gp-option__sub`, `gp-menu__create`, `gp-help`, `gp-input`, `gp-select`

### Multi-select `#fld-multiselect`

Replaces in Frappe: Table MultiSelect. Line 1253 of `components.html`.

Chosen values become removable chips inside the field. Typing opens the same result list as the link field.

Classes: `gp-cols`, `gp-field`, `gp-label`, `gp-chips`, `gp-tag`, `gp-i`, `gp-tag--brand`, `gp-tag--amber`

### Date and time `#fld-date`

Replaces in Frappe: Date, Datetime, Time, Duration. Line 1276 of `components.html`.

Dates are typed as jj/mm/aaaa or picked from the calendar. Weeks start on Monday. Datetime is a date and a time side by side. Duration is typed in plain words and shown the same way.

Classes: `gp-cols`, `gp-field`, `gp-label`, `gp-pop`, `gp-pop--block`, `gp-affix`, `gp-num`, `gp-affix__btn`, `gp-i`, `gp-pop__panel`, `gp-cal`, `gp-help`, `gp-affix__suf`, `gp-input`

Built by the demo script, so not in this part's static markup (search the script for them): `gp-cal__day`, `gp-cal__dow`, `gp-cal__foot`, `gp-cal__grid`, `gp-cal__head`, `is-out`

### Check, switch, radio, segmented `#fld-check`

Replaces in Frappe: Check, Select with few options. Line 1300 of `components.html`.

A checkbox for a yes or no that is saved with the form. A switch only where the change applies at once, as in settings. Radios or a segmented control when a Select has four options or fewer, so the choices are visible without a click.

Classes: `gp-cols`, `gp-vstack`, `gp-check`, `gp-check__box`, `gp-i`, `gp-switch`, `gp-switch__track`, `gp-radio`, `gp-seg`, `gp-field`, `gp-label`, `gp-num`, `gp-slider`, `gp-slider__track`, `gp-slider__fill`, `gp-slider__thumb`

### Long text `#fld-text`

Replaces in Frappe: Small Text, Text, Long Text. Line 1329 of `components.html`.

A plain textarea that grows with its content. Small Text starts at two lines, Text and Long Text at four.

Classes: `gp-cols`, `gp-field`, `gp-label`, `gp-input`, `gp-help`

### Editors and code `#fld-editor`

Replaces in Frappe: Text Editor, Markdown Editor, HTML Editor, Code, JSON. Line 1338 of `components.html`.

Rich text gets a short toolbar: bold, italic, lists, link. Code, JSON, Markdown and HTML fields are for administrators and use one mono block.

Classes: `gp-cols`, `gp-field`, `gp-label`, `gp-editor`, `gp-editor__bar`, `gp-i`, `gp-editor__body`, `gp-code`

### Attachments `#fld-attach`

Replaces in Frappe: Attach, Attach Image, Attachment Gallery, Image. Line 1362 of `components.html`.

A drop zone that also opens the file browser. Each file shows its name, size and a remove button. Images show a thumbnail.

Classes: `gp-cols`, `gp-vstack`, `gp-drop`, `gp-i`, `gp-i--lg`, `gp-help`, `gp-file`, `gp-btn`, `gp-btn--ghost`, `gp-btn--icon`, `gp-btn--sm`, `gp-label`, `gp-hstack`, `gp-thumb`

### Special fields `#fld-misc`

Replaces in Frappe: Password, Phone, Rating, Color, Barcode, Signature, Geolocation, Icon. Line 1381 of `components.html`.

Less common types. Each keeps the same label and hint structure as any other field.

Classes: `gp-cols`, `gp-field`, `gp-label`, `gp-affix`, `gp-affix__btn`, `gp-i`, `gp-affix__pre`, `gp-num`, `gp-rating`, `is-on`, `gp-swatches`, `gp-file`, `gp-btn`, `gp-btn--ghost`, `gp-btn--sm`, `gp-span-all`, `gp-pad`

### Read-only values `#fld-readonly`

Replaces in Frappe: Read Only, any field once the document is validated. Line 1405 of `components.html`.

A validated document is not a form any more. Its values are shown as text, label above value, with no input borders. This is the clearest signal that the document is locked.

Classes: `gp-desc`, `gp-link`, `gp-num`

### Tabs, sections, columns `#fld-layout`

Replaces in Frappe: Tab Break, Section Break, Column Break, Heading, Fold. Line 1422 of `components.html`.

A Tab Break starts a tab, a Section Break a titled card, a Column Break a column (two by default, three for short fields). A collapsible section starts closed when it is rarely needed. Fold becomes a closed section named "Plus d'informations". On a phone, columns stack.

Classes: `gp-tabs`, `gp-tabpanel`, `gp-collapse`, `gp-i`, `gp-collapse__body`, `gp-cols`, `gp-field`, `gp-label`, `gp-req`, `gp-input`, `gp-num`

### Line table `#fld-table`

Replaces in Frappe: Table (child table, Grid View). Line 1463 of `components.html`.

Lines are edited in place, like a spreadsheet. Tab or Enter moves to the next cell, and Enter on the last cell adds a line. The line total is calculated, not typed. Change a quantity or a price here and the totals below update.

Classes: `gp-stack`, `gp-tablewrap`, `gp-tablescroll`, `gp-table`, `gp-table--edit`, `is-rowno`, `is-wide`, `is-num`, `is-rowact`, `gp-cellin`, `gp-btn`, `gp-btn--ghost`, `gp-btn--icon`, `gp-btn--sm`, `gp-i`, `gp-addrow`, `gp-totals`, `is-grand`

### Fieldtype map `#fld-map`

Replaces in Frappe: all fieldtypes in frappe/model/__init__.py. Line 1487 of `components.html`.

To build a form for any DocType, read its fields in order and pick the part from this table.

Classes: `gp-tablewrap`, `gp-tablescroll`, `gp-table`, `gp-link`

## Document

### Status `#doc-status`

Replaces in Frappe: docstatus 0, 1, 2, status field, indicator, workflow state. Line 1521 of `components.html`.

Colour is never the only signal. The dot is hollow while nothing is posted (docstatus 0), full once validated (docstatus 1), and a struck dash when cancelled (docstatus 2). The word comes from the document's own status.

Classes: `gp-hstack`, `gp-status`, `gp-status--draft`, `gp-status--info`, `gp-status--warning`, `gp-status--success`, `gp-status--danger`, `gp-status--cancelled`

### Validate, cancel, workflow `#doc-actions`

Replaces in Frappe: Submit, Cancel, Amend, Workflow actions. Line 1538 of `components.html`.

ERPNext's "Submit" and "Amend" are the two words that confuse new users most. Here they are "Valider" and "Corriger", and each confirmation says in plain terms what will happen and what cannot be undone. A workflow shows as one line with who is waiting for whom.

Classes: `gp-vstack`, `gp-next`, `gp-i`, `gp-alert`, `gp-alert--info`, `gp-hstack`, `gp-btn`, `gp-btn--secondary`, `gp-btn--sm`, `gp-btn--primary`, `gp-btn--danger-quiet`, `gp-overlay`, `gp-modal`, `gp-modal__head`, `gp-btn--ghost`, `gp-btn--icon`, `gp-modal__body`, `gp-desc`, `gp-num`, `gp-modal__foot`, `gp-alert--warning`, `gp-link`, `gp-btn--danger`

### Totals `#doc-totals`

Replaces in Frappe: totals section, taxes and charges table. Line 1571 of `components.html`.

Right-aligned under the lines, one row per tax. The amount to pay carries the double rule that accountants draw under a final total. It is the only place the double rule is used.

Classes: `gp-totals`, `is-grand`

### Linked documents `#doc-links`

Replaces in Frappe: Connections tab, document links. Line 1586 of `components.html`.

What the document trail does not show: accounting entries, credit notes, stock movements. Listed by kind, with a count, in the side panel.

Classes: `gp-sidecard`, `gp-count`, `gp-vstack`, `gp-linkrow`, `gp-i`, `gp-num`, `gp-muted`

### Timeline and comments `#doc-timeline`

Replaces in Frappe: form timeline, comments, version history. Line 1603 of `components.html`.

Newest first. Each entry says who did what in a full sentence. Field changes show the old and the new value.

Classes: `gp-hstack`, `gp-avatar`, `gp-avatar--amber`, `gp-vstack`, `gp-input`, `gp-btn`, `gp-btn--secondary`, `gp-btn--sm`, `gp-timeline`, `gp-tl`, `gp-tl__dot`, `gp-i`, `gp-avatar--info`, `gp-comment`, `gp-num`, `gp-link`

### Side panel `#doc-side`

Replaces in Frappe: form sidebar (Assigned To, Attachments, Tags, Shared With). Line 1620 of `components.html`.

Small cards beside the form. Each has a title, its content, and one add action.

Classes: `gp-cols`, `gp-sidecard`, `gp-btn`, `gp-btn--ghost`, `gp-btn--icon`, `gp-btn--sm`, `gp-i`, `gp-hstack`, `gp-avatar`, `gp-avatar--info`, `gp-vstack`, `gp-linkrow`, `gp-tag`, `gp-tag--brand`

### Quick entry `#doc-quick`

Replaces in Frappe: Quick Entry dialog. Line 1633 of `components.html`.

Creating a customer or an article from inside another form must not make the user lose that form. The dialog asks only for the required fields and offers the full form as a link.

Classes: `gp-hstack`, `gp-btn`, `gp-btn--secondary`, `gp-i`, `gp-overlay`, `gp-modal`, `gp-modal__head`, `gp-btn--ghost`, `gp-btn--icon`, `gp-btn--sm`, `gp-modal__body`, `gp-cols`, `gp-field`, `gp-span-all`, `gp-label`, `gp-req`, `gp-input`, `gp-num`, `gp-affix`, `gp-affix__pre`, `gp-seg`, `gp-modal__foot`, `gp-link`, `gp-btn--primary`

### Print preview `#doc-print`

Replaces in Frappe: Print view, Print Format. Line 1651 of `components.html`.

The page as it will print, on white in both themes, with the format choice and two actions above it. The total is repeated in words, as is common on invoices; have an accountant confirm the exact sentence.

Classes: `gp-vstack`, `gp-toolbar`, `gp-seg`, `gp-toolbar__sp`, `gp-btn`, `gp-btn--secondary`, `gp-i`, `gp-btn--primary`, `gp-paper`, `gp-paper__head`, `is-num`, `gp-totals`, `is-grand`

## Views

### List `#view-list`

Replaces in Frappe: List View, Report Builder (Report view). Line 1691 of `components.html`.

Saved views are tabs, so "Impayées" is one click and not a filter to rebuild. Active filters are visible as chips. Selecting rows replaces the toolbar with the actions for the selection. Amounts are totalled at the foot. Report view is the same list with a column picker. It is shown inside the shell, as a full page. Select a row or sort a column to try it.

Classes: `gp-app`, `gp-app--tall`, `gp-side`, `gp-side__org`, `gp-i`, `gp-nav`, `is-open`, `gp-nav--sub`, `gp-nav__count`, `gp-side__sp`, `gp-app__main`, `gp-top`, `gp-crumbs`, `gp-flip`, `gp-top__sp`, `gp-searchbtn`, `gp-kbd`, `gp-btn`, `gp-btn--ghost`, `gp-btn--icon`, `gp-btn--sm`, `gp-badge`, `gp-badge__n`, `gp-avatar`, `gp-avatar--amber`, `gp-page`, `gp-pagehead`, `gp-pagehead__title`, `gp-count`, `gp-pagehead__actions`, `gp-btn--secondary`, `gp-btn--primary`, `gp-tabs`, `gp-toolbar`, `gp-affix`, `gp-affix__pre`, `gp-filterchip`, `gp-toolbar__sp`, `gp-btn-group`, `gp-bulk`, `gp-tablewrap`, `gp-tablescroll`, `gp-table`, `gp-table--data`, `is-check`, `gp-check`, `gp-check__box`, `is-num`, `gp-ref`, `gp-num`, `gp-status`, `gp-status--warning`, `gp-status--success`, `is-late`, `gp-cellsub`, `gp-status--danger`, `gp-status--draft`, `gp-listfoot`, `gp-pager`

### Filters `#view-filters`

Replaces in Frappe: filter area, "Edit Filters", saved filters. Line 1786 of `components.html`.

Each condition reads as a sentence: field, comparison, value. Field names are the labels the user sees on the form, not database names. A set of conditions can be saved as a view, which then appears as a tab on the list.

Classes: `gp-filterrow`, `gp-input`, `gp-select`, `gp-i`, `gp-chips`, `gp-tag`, `gp-btn`, `gp-btn--ghost`, `gp-btn--icon`, `gp-affix`, `gp-input--num`, `gp-affix__suf`, `gp-hstack`, `gp-btn--sm`, `gp-toolbar__sp`, `gp-btn--secondary`, `gp-btn--primary`

### Columns and grouping `#view-columns`

Replaces in Frappe: Report view "Pick Columns", "Group By", list settings. Line 1811 of `components.html`.

Which columns a list shows, in what order, and how rows are grouped. Tick to show, drag the handle to reorder. The choice is saved with the view, so each saved tab keeps its own columns.

Classes: `gp-colpick`, `gp-notifs__head`, `gp-btn`, `gp-btn--ghost`, `gp-btn--sm`, `gp-colpick__row`, `gp-i`, `gp-check`, `gp-check__box`, `gp-colpick__foot`, `gp-label`, `gp-seg`

### Report `#view-report`

Replaces in Frappe: Query Report, Script Report. Line 1830 of `components.html`.

Filters on one line above the table, a sentence that says what the figures cover, and a totals row. Empty cells show a dash, not zeros, so the eye goes to the amounts. Any amount opens the documents behind it.

Classes: `gp-app`, `gp-app--tall`, `gp-side`, `gp-side__org`, `gp-i`, `gp-nav`, `gp-nav__count`, `gp-side__sp`, `gp-app__main`, `gp-top`, `gp-crumbs`, `gp-flip`, `gp-top__sp`, `gp-searchbtn`, `gp-kbd`, `gp-btn`, `gp-btn--ghost`, `gp-btn--icon`, `gp-btn--sm`, `gp-badge`, `gp-badge__n`, `gp-avatar`, `gp-avatar--amber`, `gp-page`, `gp-pagehead`, `gp-pagehead__actions`, `gp-btn--secondary`, `gp-toolbar`, `gp-input`, `gp-select`, `gp-affix`, `gp-num`, `gp-affix__suf`, `gp-seg`, `gp-tablewrap`, `gp-tablescroll`, `gp-table`, `gp-table--data`, `is-num`, `gp-muted`, `is-late`

### Kanban `#view-kanban`

Replaces in Frappe: Kanban View (needs a Select field). Line 1882 of `components.html`.

One column per status, with its count. A card shows the number, the party, the amount and who owns it.

Classes: `gp-kanban`, `gp-kcol`, `gp-count`, `gp-kcard`, `gp-ref`, `gp-kcard__foot`, `gp-num`, `gp-avatar`, `gp-avatar--sm`, `gp-avatar--info`, `gp-avatar--amber`, `gp-tag`, `gp-tag--amber`, `gp-muted`

### Calendar `#view-calendar`

Replaces in Frappe: Calendar View (needs a start and an end date). Line 1905 of `components.html`.

Month grid starting on Monday. An event is a document: its colour follows its status, its label is the party. Two weeks are shown here.

Classes: `gp-vstack`, `gp-toolbar`, `gp-btn`, `gp-btn--secondary`, `gp-btn--icon`, `gp-btn--sm`, `gp-i`, `gp-flip`, `gp-btn--ghost`, `gp-toolbar__sp`, `gp-seg`, `gp-month`, `gp-month__dow`, `gp-month__day`, `gp-event`, `is-today`, `gp-event--danger`, `gp-event--warning`

### Tree `#view-tree`

Replaces in Frappe: Tree View (nested set DocTypes: accounts, warehouses, item groups). Line 1937 of `components.html`.

The account code in mono, the name, and the balance on the right. Parents are bold and show the sum of their children.

Classes: `gp-tree`, `gp-i`, `gp-tree__code`, `gp-tree__amt`, `gp-tree__kids`, `gp-tree__leaf`, `gp-muted`

### Dashboard `#view-dashboard`

Replaces in Frappe: Dashboard, Number Card, Dashboard Chart. Line 1967 of `components.html`.

A figure card has a plain label, the amount, and one line that gives it meaning. Clicking it opens the list behind the number. Charts use the brand colour for the period in progress and grey for the rest.

Classes: `gp-vstack`, `gp-statgrid`, `gp-stat`, `gp-stat__label`, `gp-stat__value`, `gp-stat__foot`, `gp-delta--up`, `gp-delta--down`, `gp-cols`, `gp-card`, `gp-card__head`, `gp-seg`, `gp-card__body`, `gp-bars`, `gp-bars__col`, `gp-num`, `gp-bars__bar`, `is-now`, `gp-linkrow`, `gp-progress`

### Gantt `#view-gantt`

Replaces in Frappe: Gantt View (reuses the calendar dates). Line 2003 of `components.html`.

One row per document, one column per day. Late bars turn red, planned ones stay grey until they start.

Classes: `gp-gantt`, `gp-gantt__row`, `is-head`, `gp-gantt__bar`, `is-late`, `is-planned`

### Image grid `#view-image`

Replaces in Frappe: Image View. Line 2015 of `components.html`.

For articles and anything recognised by sight. Photo, name, reference, price, and stock in words.

Classes: `gp-cards`, `gp-itemcard`, `gp-itemcard__img`, `gp-i`, `gp-i--lg`, `gp-itemcard__body`, `gp-ref`, `gp-muted`, `gp-num`, `gp-status`, `gp-status--success`, `gp-status--warning`, `gp-status--danger`

### Map `#view-map`

Replaces in Frappe: Map View (needs a Geolocation field, or latitude and longitude). Line 2027 of `components.html`.

A list on one side and the map on the other, kept in step: choosing a row highlights its pin. The map area here is a placeholder. The app loads the map library and its tiles.

Classes: `gp-mapview`, `gp-mapview__list`, `gp-maprow`, `is-on`, `gp-pinno`, `gp-cellsub`, `gp-map`, `gp-map__pin`, `gp-map__card`, `gp-map__note`

### Inbox `#view-inbox`

Replaces in Frappe: Inbox View (Communication, Email Account). Line 2050 of `components.html`.

Messages on the left, the open message on the right. A message that belongs to a document shows that document as a link, so an e-mail about an invoice is one click from the invoice.

Classes: `gp-inbox`, `gp-inbox__list`, `gp-mail`, `is-open`, `gp-mail__top`, `gp-mail__from`, `gp-mail__sub`, `gp-mail__snip`, `is-unread`, `gp-inbox__read`, `gp-pagehead`, `gp-pagehead__actions`, `gp-tag`, `gp-tag--brand`, `gp-i`, `gp-num`, `gp-file`, `gp-input`, `gp-hstack`, `gp-btn`, `gp-btn--primary`, `gp-btn--ghost`

### Files `#view-file`

Replaces in Frappe: File View, File manager. Line 2071 of `components.html`.

Folders first, then files. The path is a breadcrumb. A lock marks a private file, and a file attached to a document names that document.

Classes: `gp-stack`, `gp-toolbar`, `gp-crumbs`, `gp-i`, `gp-flip`, `gp-toolbar__sp`, `gp-btn`, `gp-btn--secondary`, `gp-btn--primary`, `gp-tablewrap`, `gp-tablescroll`, `gp-table`, `gp-table--data`, `is-num`, `gp-filecell`, `gp-link`, `gp-muted`, `gp-num`, `gp-ref`

## Feedback

### Alert `#fb-alert`

Replaces in Frappe: msgprint, form intro, validation error. Line 2098 of `components.html`.

Inline, at the place it concerns. A bold line for what happened, a plain line for what to do. The icon differs per tone, so the tone does not rest on colour.

Classes: `gp-cols`, `gp-alert`, `gp-alert--info`, `gp-i`, `gp-alert--success`, `gp-alert--warning`, `gp-alert--danger`

### Toast `#fb-toast`

Replaces in Frappe: show_alert. Line 2109 of `components.html`.

Confirms an action the user just took, in the same words as the button, then leaves after a few seconds. Errors that need a decision are never toasts.

Classes: `gp-hstack`, `gp-btn`, `gp-btn--secondary`, `gp-toast`, `gp-toast--success`, `gp-i`, `gp-toast--danger`

### Modal and drawer `#fb-modal`

Replaces in Frappe: Dialog, grid row form. Line 2119 of `components.html`.

A modal for a decision or a short form (see Validate and Quick entry). A drawer for the detail of one line, so the document stays visible behind it. Both close on Esc and on a click outside.

Classes: `gp-link`, `gp-hstack`, `gp-btn`, `gp-btn--secondary`, `gp-overlay`, `gp-overlay--drawer`, `gp-drawer`, `gp-modal__head`, `gp-btn--ghost`, `gp-btn--icon`, `gp-btn--sm`, `gp-i`, `gp-modal__body`, `gp-cols`, `gp-field`, `gp-label`, `gp-input`, `gp-input--num`, `gp-affix`, `gp-affix__suf`, `gp-span-all`, `gp-modal__foot`, `gp-btn--primary`

### Confirm, popover, tooltip `#fb-pop`

Replaces in Frappe: frappe.confirm, popover, title attribute. Line 2141 of `components.html`.

A small confirmation attached to the button for actions that are easy to undo or low in cost. A popover for detail on demand. A tooltip for the name of an icon-only button.

Classes: `gp-hstack`, `gp-pop`, `gp-btn`, `gp-btn--danger-quiet`, `gp-i`, `gp-pop__panel`, `gp-popbody`, `gp-btn--ghost`, `gp-btn--sm`, `gp-btn--danger`, `gp-desc`, `gp-num`, `gp-progress`, `gp-btn--secondary`, `gp-btn--icon`

### Progress and loading `#fb-progress`

Replaces in Frappe: show_progress, freeze, list skeleton. Line 2163 of `components.html`.

A bar with a count when the length is known, as in an import. Grey placeholders in the shape of the content while a page loads. A spinner only inside the button that was pressed.

Classes: `gp-cols`, `gp-vstack`, `gp-num`, `gp-progress`, `gp-help`, `gp-hstack`, `gp-ring`, `gp-skel`

### Empty, no result, denied, error `#fb-empty`

Replaces in Frappe: empty list state, "Not permitted", "Page not found", server error. Line 2173 of `components.html`.

The four dead ends of an ERP. Each one says what the situation is and offers a way out. An empty list is an invitation to create the first record.

Classes: `gp-cols`, `gp-empty`, `gp-empty__icon`, `gp-i`, `gp-hstack`, `gp-btn`, `gp-btn--primary`, `gp-btn--secondary`, `gp-btn--ghost`

## Small parts

### Avatar, badge, tag, count `#ui-data`

Replaces in Frappe: avatar, notification count, tag, indicator pill. Line 2189 of `components.html`.

Avatars are initials on a tint. A red badge counts things waiting for the user. A grey count gives the size of a list. Tags are free labels and can be removed.

Classes: `gp-hstack`, `gp-avatar`, `gp-avatar--sm`, `gp-avatar--amber`, `gp-avatar--lg`, `gp-avatar--info`, `gp-avatars`, `gp-btn`, `gp-btn--secondary`, `gp-btn--icon`, `gp-badge`, `gp-i`, `gp-badge__n`, `gp-count`, `gp-tag`, `gp-tag--brand`, `gp-tag--amber`

### Tabs, steps, pagination `#ui-nav`

Replaces in Frappe: Tab Break, Setup Wizard, onboarding, list paging. Line 2201 of `components.html`.

Tabs switch between parts of one thing. Steps are for a sequence done once, such as setting up a company: horizontal in a wizard, vertical as a checklist on the home page.

Classes: `gp-vstack`, `gp-steps`, `gp-step`, `is-done`, `gp-step__n`, `gp-i`, `is-current`, `gp-divider`, `gp-cols`, `gp-steps--v`, `gp-tabs`, `gp-count`, `gp-pager`, `gp-flip`

## Tools

### Data import `#tool-import`

Replaces in Frappe: Data Import. Line 2231 of `components.html`.

Four steps, one screen each. Columns of the file are matched to fields by name and the user corrects the matches. Rows with a problem are listed with their line number and the reason before anything is written, and the other rows can go in without them.

Classes: `gp-stack`, `gp-steps`, `gp-step`, `is-done`, `gp-step__n`, `gp-i`, `is-current`, `gp-tablewrap`, `gp-tablescroll`, `gp-table`, `gp-muted`, `gp-input`, `gp-select`, `gp-status`, `gp-status--success`, `gp-status--warning`, `gp-status--draft`, `gp-alert`, `gp-alert--warning`, `gp-hstack`, `gp-btn`, `gp-btn--ghost`, `gp-btn--secondary`, `gp-toolbar__sp`, `gp-btn--primary`

### Point of sale `#tool-pos`

Replaces in Frappe: Point of Sale (POS Invoice). Line 2256 of `components.html`.

Made for a touch screen and a barcode reader: large tiles, quantity buttons, and one payment button that shows the amount. Prices are tax included. Tap a tile or a quantity button and the ticket updates. Stamp duty is left off this demo, since the rule for retail tickets belongs to the backend.

Classes: `gp-pos`, `gp-vstack`, `gp-toolbar`, `gp-affix`, `gp-affix__pre`, `gp-i`, `gp-seg`, `gp-pos__items`, `gp-tile`, `gp-cellsub`, `gp-num`, `gp-cart`, `gp-cart__head`, `gp-label`, `gp-btn`, `gp-btn--ghost`, `gp-btn--sm`, `gp-cartline`, `gp-stepper`, `gp-cart__foot`, `gp-totals`, `is-grand`, `gp-btn--primary`, `gp-btn--lg`

## Assembled

### Sales invoice page `#page-doc`

Replaces in Frappe: Form View of Sales Invoice, docstatus 1. Line 2293 of `components.html`.

Reading order: where am I (sidebar and breadcrumb), what is this (number, status, context), where does it sit in the chain (trail), what now (amber line and green button), then the content. The invoice is validated, so its fields are text, not inputs.

Classes: `gp-app`, `gp-app--tall`, `gp-side`, `gp-side__org`, `gp-i`, `gp-nav`, `is-open`, `gp-nav--sub`, `gp-nav__count`, `gp-side__sp`, `gp-app__main`, `gp-top`, `gp-crumbs`, `gp-flip`, `gp-top__sp`, `gp-searchbtn`, `gp-kbd`, `gp-btn`, `gp-btn--ghost`, `gp-btn--icon`, `gp-btn--sm`, `gp-badge`, `gp-badge__n`, `gp-avatar`, `gp-avatar--amber`, `gp-page`, `gp-pagehead`, `gp-pagehead__title`, `gp-status`, `gp-status--warning`, `gp-num`, `gp-pagehead__actions`, `gp-recnav`, `gp-btn--secondary`, `gp-pop`, `gp-pop--end`, `gp-pop__panel`, `gp-menu__item`, `gp-menu__sep`, `gp-menu__item--danger`, `gp-btn--primary`, `gp-flow`, `gp-flow__step`, `is-done`, `gp-flow__name`, `gp-flow__ref`, `gp-flow__meta`, `is-here`, `is-next`, `gp-next`, `gp-doc`, `gp-doc__main`, `gp-card`, `gp-card__body`, `gp-desc`, `gp-link`, `gp-tablewrap`, `gp-tablescroll`, `gp-table`, `gp-table--data`, `is-num`, `gp-cellsub`, `gp-totals`, `is-grand`, `gp-card__head`, `gp-tl`, `gp-tl__dot`, `gp-doc__side`, `gp-sidecard`, `gp-count`, `gp-vstack`, `gp-linkrow`, `gp-hstack`, `gp-avatar--info`
