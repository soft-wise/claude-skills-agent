#!/usr/bin/env node
// Builds every derived file from the one source of truth, references/components.html:
//   assets/gestionpro-ui.css   drop-in stylesheet, scoped under .gp-scope
//   assets/tokens.css          tokens only
//   data/classes.json          classes, custom properties, knobs and icon ids, read by the auditor
//   data/tokens.json           token names and values, for other tools (the auditor does not read it)
//   references/components.md   index of parts, with the Frappe fieldtype map
//   references/tokens.md       token table
// It also checks that the part and token counts quoted in SKILL.md and README.md are current.
// No dependencies. Output is deterministic: building twice gives no diff.

import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const fail = (msg) => { console.error('build failed: ' + msg); process.exit(1) }
const write = (rel, text) => {
  mkdirSync(dirname(join(root, rel)), { recursive: true })
  writeFileSync(join(root, rel), text.endsWith('\n') ? text : text + '\n')
  console.log('wrote ' + rel)
}
const uniq = (list) => [...new Set(list)].sort()
const tick = (list) => list.map((c) => '`' + c + '`').join(', ')

const html = readFileSync(join(root, 'references/components.html'), 'utf8')
const lineOf = (index) => html.slice(0, index).split('\n').length
const styleStart = html.indexOf('<style>')
const styleEnd = html.indexOf('</style>')
if (styleStart < 0 || styleEnd < 0) fail('no <style> block in components.html')
const css = html.slice(styleStart + 7, styleEnd)
const version = (css.match(/Component catalogue, version ([\d.]+)/) || [])[1] || fail('no version line in the catalogue CSS')
const scriptStart = html.indexOf('<script>')
const scriptEnd = html.indexOf('</script>')
if (scriptStart < 0 || scriptEnd < 0) fail('no <script> block in components.html')
const script = html.slice(scriptStart, scriptEnd)
const markup = html.slice(html.indexOf('<body>'), scriptStart)

// ---- CSS sections, split on the numbered banner comments
const banner = /\/\* -{10} (\d+)\. (.+?) -{10} \*\//g
const sections = []
for (let m; (m = banner.exec(css));) sections.push({ n: +m[1], name: m[2], at: m.index, from: banner.lastIndex })
sections.forEach((s, i) => { s.body = css.slice(s.from, i + 1 < sections.length ? sections[i + 1].at : css.length).trim() })
const section = (n) => sections.find((s) => s.n === n) || fail('CSS section ' + n + ' is missing')
if (sections.length !== 15) fail('expected 15 CSS sections, found ' + sections.length)

// ---- tokens
const tokenCss = section(1).body
const block = (re, label) => (tokenCss.match(re) || fail('no ' + label + ' token block'))[1].replace(/\/\*[\s\S]*?\*\//g, '')
const decls = (text) => Object.fromEntries(
  text.split(';').map((d) => d.trim()).filter((d) => d.startsWith('--gp-')).map((d) => {
    const i = d.indexOf(':')
    return [d.slice(0, i).trim(), d.slice(i + 1).trim()]
  }),
)
const light = decls(block(/:root\{([\s\S]*?)\n\}/, ':root'))
const dark = decls(block(/\[data-theme="dark"\]\{([\s\S]*?)\n\}/, 'dark'))
for (const name of Object.keys(dark)) if (!(name in light)) fail('dark token ' + name + ' has no light value')

// roles come from the colour swatches in the catalogue
const roles = {}
for (const m of html.matchAll(/<li style="--c:var\((--gp-[\w-]+)\)"><i><\/i><b>[^<]*<\/b><span>([^<]*)<\/span><\/li>/g)) roles[m[1]] = m[2]

// ---- drop-in stylesheet
const keyframes = section(2).body.split('\n').filter((l) => l.startsWith('@keyframes')).join('\n')
if (!keyframes) fail('no @keyframes found in the reset section')
const base = `/* Base rules apply only inside .gp-scope, so the stylesheet is built not to restyle a host page such as
   Frappe Desk. :where() keeps the element part at zero specificity: a reset weighs one class and every component
   rule, which comes later, wins over it. Add gp-scope to any overlay you teleport outside the scoped root. */
.gp-scope{font:14px/1.5 var(--gp-font-sans);color:var(--gp-text);-webkit-font-smoothing:antialiased}
.gp-scope,.gp-scope :where(*,*::before,*::after){box-sizing:border-box}
.gp-scope :where(*){margin:0;padding:0}
.gp-scope :where(button){font:inherit;color:inherit;background:none;border:0;cursor:pointer}
.gp-scope :where(input,textarea){font:inherit;color:inherit}
.gp-scope :where(a){color:inherit}
.gp-scope :where(ul,ol){list-style:none}
.gp-scope :where(:focus-visible){outline:3px solid var(--gp-ring);outline-offset:1px}
.gp-scope [hidden]{display:none!important}
html.gp-locked{overflow:hidden}
@media(prefers-reduced-motion:reduce){.gp-scope,.gp-scope :where(*,*::before,*::after){animation:none!important;transition:none!important}}`
const componentCss = sections.filter((s) => s.n >= 4).map((s) => {
  const body = s.body.replace(/\/\*CSS-APPEND\*\//g, '').replace(/\[data-tip\]/g, '.gp-scope [data-tip]').trim()
  return `/* ---------- ${s.name} ---------- */\n${body}`
}).join('\n\n')
const header = (what) => `/* GestionPro UI ${version}: ${what}
   Generated by scripts/build.mjs from references/components.html. Do not edit by hand; edit the catalogue and rebuild. */`
const sheet = [header('drop-in stylesheet'), '/* ---------- TOKENS ---------- */\n' + tokenCss, keyframes, base, componentCss].join('\n\n')
write('assets/gestionpro-ui.css', sheet)
write('assets/tokens.css', header('tokens only') + '\n' + tokenCss)

// ---- what the stylesheet defines
const classes = uniq([...sheet.matchAll(/\.((?:gp|is)-[A-Za-z0-9_-]+)/g)].map((m) => m[1]))
const names = uniq([...sheet.matchAll(/(?<![\w-])gp-[A-Za-z0-9_-]+/g)].map((m) => m[0]))
const customProperties = uniq([...sheet.matchAll(/--gp-[A-Za-z0-9_-]+/g)].map((m) => m[0]))
const rules = [...componentCss.matchAll(/([^{}]+)\{([^{}]*)\}/g)].map((m) => ({ selector: m[1].replace(/\/\*[\s\S]*?\*\//g, '').trim(), body: m[2] }))
// knobs: custom properties a part reads that are not tokens. They are set per element, in a style attribute.
const KNOB_NOTE = {
  '--cols': 'number of columns of `.gp-cols` and `.gp-desc` (default 2). Forced to 2 below 1180px of window width and inside a narrow shell.',
  '--v': 'value of `.gp-slider` (a percentage) and of `.gp-ring` (a number from 0 to 100).',
  '--c': 'colour of one `.gp-swatches` button. Set it to a token.',
  '--gp-stack-gap': 'vertical gap of `.gp-page` and `.gp-stack` children (default 18px).',
}
const knobs = {}
for (const r of rules) {
  for (const m of r.body.matchAll(/var\((--[\w-]+)/g)) {
    if (m[1] in light) continue
    ;(knobs[m[1]] ||= new Set()).add(r.selector.split(',')[0].trim())
  }
}
for (const k of Object.keys(knobs)) if (!(k in KNOB_NOTE)) fail('custom property ' + k + ' is neither a token nor a described knob; describe it in KNOB_NOTE')
const sprite = html.match(/<svg width="0" height="0"[\s\S]*?<\/svg>/) || fail('no icon sprite')
const icons = [...sprite[0].matchAll(/<symbol id="(i-[\w-]+)"/g)].map((m) => m[1])
write('data/tokens.json', JSON.stringify({ version, tokens: Object.fromEntries(Object.keys(light).map((k) => [k, { light: light[k], ...(k in dark ? { dark: dark[k] } : {}) }])) }, null, 2))
write('data/classes.json', JSON.stringify({ version, classes, names, customProperties, knobs: Object.keys(knobs).sort(), icons }, null, 2))

// ---- part index
const text = (s) => s.replace(/<[^>]+>/g, '').replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/\s+/g, ' ').trim()
const classesIn = (chunk) => [...new Set([...chunk.matchAll(/class="([^"]+)"/g)].flatMap((c) => c[1].split(/\s+/)).filter((c) => /^(gp|is)-/.test(c)))]
const groups = [...html.matchAll(/<section class="ds-sec" id="([^"]+)">\s*<h2>([^<]+)<\/h2>/g)].map((m) => ({ id: m[1], title: m[2], at: m.index, parts: [] }))
const parts = []
for (const m of html.matchAll(/<article class="ds-item" id="([^"]+)">([\s\S]*?)<\/article>/g)) {
  const head = (m[2].match(/<header>([\s\S]*?)<\/header>/) || fail('part ' + m[1] + ' has no header'))[1]
  const part = {
    id: m[1],
    title: text((head.match(/<h3>([\s\S]*?)<\/h3>/) || fail('part ' + m[1] + ' has no title'))[1]),
    replaces: text((head.match(/<span class="ds-map">([\s\S]*?)<\/span>/) || ['', ''])[1]).replace(/^Frappe: /, ''),
    about: text((head.match(/<p>([\s\S]*?)<\/p>/) || ['', ''])[1]),
    line: lineOf(m.index),
    classes: classesIn(m[2]),
    scripted: [],
  }
  if (!html.split('\n')[part.line - 1].includes(`id="${part.id}"`)) fail('line number of part ' + part.id + ' is off')
  for (const c of part.classes) if (!classes.includes(c)) fail('part ' + part.id + ' uses class ' + c + ' which has no CSS')
  const group = [...groups].reverse().find((g) => g.at < m.index) || fail('part ' + part.id + ' is outside any section')
  group.parts.push(part)
  parts.push(part)
}
if (!parts.length) fail('no parts found')

// Classes the demo script creates at run time (the calendar, toasts) never appear in the static markup.
// Attach each to the part that owns its block, so the index still leads to them.
const staticClasses = new Set(classesIn(markup))
const blockOf = (c) => c.replace(/(__|--).*$/, '')
const scripted = classes.filter((c) => !staticClasses.has(c) && new RegExp(`(?<![\\w-])${c}(?![\\w-])`).test(script))
for (const c of scripted) {
  let owner = c.startsWith('gp-') ? blockOf(c) : null
  if (!owner) {
    const r = rules.find((x) => new RegExp(`\\.${c}(?![\\w-])`).test(x.selector))
    owner = r ? blockOf((r.selector.match(/\.(gp-[\w-]+)/) || [])[1] || '') : ''
  }
  const part = parts.find((p) => p.classes.includes(owner))
  if (part) part.scripted.push(c)
}
const noExample = classes.filter((c) => !staticClasses.has(c) && !scripted.includes(c) && c !== 'gp-scope' && c !== 'gp-locked')

const mapRows = [...(html.match(/<article class="ds-item" id="fld-map">([\s\S]*?)<\/article>/) || fail('no fieldtype map'))[1]
  .matchAll(/<tr><td>([\s\S]*?)<\/td><td>([\s\S]*?)<\/td><td>([\s\S]*?)<\/td><\/tr>/g)].map((r) => [text(r[1]), text(r[2]), text(r[3])])
if (mapRows.length < 10) fail('fieldtype map looks incomplete: ' + mapRows.length + ' rows')

const stateClasses = classes.filter((c) => c.startsWith('is-')).map((c) => {
  const where = uniq(rules.filter((r) => new RegExp(`\\.${c}(?![\\w-])`).test(r.selector))
    .flatMap((r) => r.selector.split(',').map((s) => s.trim()).filter((s) => new RegExp(`\\.${c}(?![\\w-])`).test(s)))
    .map((s) => s.replace(/^.*\s(?=\S*\.is-)/, '').replace(/[>+~].*$/, '').replace(/::?[\w-]+(\([^)]*\))?$/, '')))
  return [c, where]
})
const toastAt = html.indexOf('class="gp-toasts"')
if (toastAt < 0) fail('no toast container')

let md = `# GestionPro UI part index

Generated from \`components.html\` (catalogue version ${version}) by \`scripts/build.mjs\`. ${parts.length} parts.

Each part has a stable id. To get its markup, open \`references/components.html\` at the line given, or search the file
for \`id="<the id>"\`. The line numbers are exact for this version of the file. A class that is not listed in
\`data/classes.json\` does not exist.

## Frappe fieldtype map

To build a form for any DocType, read its fields in order and pick the part from this table.

| Frappe fieldtype | Part | Note |
|---|---|---|
${mapRows.map((r) => `| ${r[0]} | \`${r[1]}\` | ${r[2]} |`).join('\n')}

## Index

| Group | Parts |
|---|---|
${groups.filter((g) => g.parts.length).map((g) => `| ${g.title} | ${g.parts.map((p) => `\`#${p.id}\``).join(', ')} |`).join('\n')}

## Outside the parts

Four things every screen needs live outside the parts, in the same file.

| What | Where in \`components.html\` | Note |
|---|---|---|
| Icon sprite | lines ${lineOf(sprite.index)} to ${lineOf(sprite.index + sprite[0].length)} | An icon is \`<svg class="gp-i"><use href="#i-search"/></svg>\`. The sprite must be in the page, or the icon is invisible. Copy the symbols you use, or use your project's own Lucide package. |
| Toast container | line ${lineOf(toastAt)} | One \`.gp-toasts\` per page, at the end of the scoped root. Toasts are appended to it. |
| Demo script | lines ${lineOf(scriptStart)} to ${lineOf(scriptEnd)} | Shows most behaviours once. It is a demo, not a library: it does not trap or return focus. |
| Stylesheet | lines ${lineOf(styleStart)} to ${lineOf(styleEnd)} | The same rules as \`assets/gestionpro-ui.css\`, unscoped. Use the asset, not this block. |

Icons in the sprite (${icons.length}): ${tick(icons)}

### State classes

State that is not an ARIA attribute is an \`is-\` class. These are all of them.

| Class | Goes on |
|---|---|
${stateClasses.map(([c, where]) => `| \`${c}\` | ${tick(where)} |`).join('\n')}

### Knobs

Custom properties a part reads from a \`style\` attribute. They are not tokens.

| Property | Use |
|---|---|
${Object.keys(knobs).sort().map((k) => `| \`${k}\` | ${KNOB_NOTE[k]} |`).join('\n')}

### Classes with no example

These are in the stylesheet but no part in the catalogue shows them: ${noExample.length ? tick(noExample) : 'none'}.
`
for (const g of groups.filter((x) => x.parts.length)) {
  md += `\n## ${g.title}\n`
  for (const p of g.parts) {
    md += `\n### ${p.title} \`#${p.id}\`\n\n`
    if (p.replaces) md += `Replaces in Frappe: ${p.replaces}. `
    md += `Line ${p.line} of \`components.html\`.\n\n${p.about}\n`
    if (p.classes.length) md += `\nClasses: ${tick(p.classes)}\n`
    if (p.scripted.length) md += `\nBuilt by the demo script, so not in this part's static markup (search the script for them): ${tick(p.scripted)}\n`
  }
}
write('references/components.md', md)

// ---- token table
const cell = (v) => (v === undefined ? '' : '`' + v.replace(/\|/g, '\\|') + '`')
write('references/tokens.md', `# GestionPro UI tokens

Generated from \`components.html\` (catalogue version ${version}) by \`scripts/build.mjs\`. ${Object.keys(light).length} tokens.

Components read these custom properties for every colour, font, radius, shadow and size. The dark column is applied
when an ancestor, normally \`<html>\`, carries \`data-theme="dark"\`. A token with no dark value is the same in both
themes. Never write a raw colour next to a \`gp-\` class: it will not follow the theme.

| Token | Light | Dark | Role |
|---|---|---|---|
${Object.keys(light).map((k) => `| \`${k}\` | ${cell(light[k])} | ${cell(dark[k])} | ${roles[k] || ''} |`).join('\n')}

## Knobs

These custom properties are not tokens. A part reads them from a \`style\` attribute on one element.

| Property | Use |
|---|---|
${Object.keys(knobs).sort().map((k) => `| \`${k}\` | ${KNOB_NOTE[k]} |`).join('\n')}
`)

// ---- counts quoted in hand-written files must match
const tokenCount = Object.keys(light).length
for (const rel of ['SKILL.md', 'README.md', '../README.md']) {
  const p = join(root, rel)
  if (!existsSync(p)) continue
  const doc = readFileSync(p, 'utf8')
  for (const m of doc.matchAll(/(\d+)[- ]parts?\b/g)) if (+m[1] !== parts.length) fail(`${rel} says "${m[0]}" but the catalogue has ${parts.length} parts`)
  for (const m of doc.matchAll(/(\d+) (?:design )?tokens\b/g)) if (+m[1] !== tokenCount) fail(`${rel} says "${m[0]}" but there are ${tokenCount} tokens`)
}

console.log(`built GestionPro UI ${version}: ${parts.length} parts, ${classes.length} classes, ${tokenCount} tokens, ${icons.length} icons`)
