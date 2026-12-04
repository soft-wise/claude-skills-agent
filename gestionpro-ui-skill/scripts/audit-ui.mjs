#!/usr/bin/env node
// Checks written UI against the GestionPro UI system.
//
//   node scripts/audit-ui.mjs src/                  a directory
//   node scripts/audit-ui.mjs src/pages/Invoice.vue  one file
//
// It reports five things a passing build does not catch:
//   unknown-class   a gp- class (or an is- state beside one) that is not in the stylesheet
//   unknown-token   a --gp- custom property that nothing defines, so var() falls through
//   unknown-icon    <use href="#i-..."> with no such symbol in the sprite or the audited files
//   native-control  <select> or a date, time, colour, checkbox, radio or range input
//   raw-colour      a hex or rgb()/hsl() colour written as the value of a colour property
//
// It reads text, not a syntax tree, so it misses on purpose rather than guess:
//   - colours held in a script constant, passed to canvas, or on their own line inside a
//     multi-line gradient or shadow; named colours; colours in files with no gp- usage
//   - is- states applied from script or a class binding, and an is- class with no gp- class beside it
//     (only class="..." is read)
//   - native controls created from script across several lines
//   - whether a .gp-scope ancestor is present, behaviour, accessibility, the orientation rules
//
// Exit code is 1 when anything is found, 2 on a usage error or when no file was audited.
// No dependencies.

import { readFileSync, readdirSync, lstatSync, existsSync } from 'node:fs'
import { dirname, extname, join, relative } from 'node:path'
import { fileURLToPath } from 'node:url'

const here = dirname(fileURLToPath(import.meta.url))
const data = JSON.parse(readFileSync(join(here, '../data/classes.json'), 'utf8'))
const classes = new Set(data.classes)
const knownProps = new Set([...data.customProperties, ...data.knobs])
const knownIcons = new Set(data.icons)

const EXT = new Set(['.html', '.htm', '.vue', '.jsx', '.tsx', '.js', '.ts', '.mjs', '.cjs', '.mts', '.cts', '.svelte',
  '.astro', '.css', '.scss', '.sass', '.less', '.php', '.jinja', '.j2', '.twig', '.erb'])
const SKIP_DIR = new Set(['node_modules', '.git', 'dist', 'build', '.next', '.nuxt', 'coverage'])

const usage = (msg) => { console.error(msg); process.exit(2) }
const targets = process.argv.slice(2)
if (!targets.length) usage('usage: node scripts/audit-ui.mjs <file-or-directory> [...]')

const files = []
const walk = (p, top) => {
  if (!existsSync(p)) usage('not found: ' + p)
  const st = lstatSync(p)
  if (st.isSymbolicLink()) return // never follow links: a link to a parent would loop
  if (st.isDirectory()) {
    for (const name of readdirSync(p).sort()) if (!SKIP_DIR.has(name)) walk(join(p, name), false)
  } else if (EXT.has(extname(p).toLowerCase())) files.push(p)
  else if (top) usage(`not audited: ${p} (extension ${extname(p) || 'none'} is not one of ${[...EXT].join(' ')})`)
}
targets.forEach((t) => walk(t, true))
if (!files.length) usage('no auditable file found in: ' + targets.join(', '))

// Block comments are blanked, keeping every line break, so prose about "<select>" or "#fff" is not audited.
// The lookbehinds keep "image/*", "*/*", a glob such as './src/*.html' and a regex such as /[/*]+$/ from
// opening a comment that would swallow real code.
const BLOCK_COMMENT = /(?<!["'`])<!--[\s\S]*?-->|(?<![\w"'`*/[.])\/\*[\s\S]*?\*\//g
const sources = files.map((f) => ({ file: f, text: readFileSync(f, 'utf8').replace(BLOCK_COMMENT, (c) => c.replace(/[^\n]/g, ' ')) }))

// A project may add tokens, icons and state classes of its own. One defined anywhere in the audited files is known.
const projectStates = new Set()
for (const { text } of sources) {
  for (const m of text.matchAll(/(?:(?<=[{,(\[]\s*["'`])(--gp-[A-Za-z0-9_-]+)["'`]|(--gp-[A-Za-z0-9_-]+))\s*:/g)) knownProps.add(m[1] || m[2])
  for (const m of text.matchAll(/\bid\s*=\s*["'](i-[\w-]+)["']/g)) knownIcons.add(m[1])
  for (const m of text.matchAll(/\.(is-[\w-]+)/g)) projectStates.add(m[1])
}

const findings = { 'unknown-class': [], 'unknown-token': [], 'unknown-icon': [], 'native-control': [], 'raw-colour': [] }
const add = (kind, file, line, msg) => findings[kind].push(`  ${relative(process.cwd(), file)}:${line}  ${msg}`)
const lineAt = (text, index) => text.slice(0, index).split('\n').length
const startsSome = (set, prefix) => { for (const k of set) if (k.startsWith(prefix)) return true; return false }
const inLineComment = (before) => /(?:^|[\s;{}])\/\//.test(before) // not the // of a URL

// A gp- word in one of these places is an id, a file, a package or a registered name, not a class.
const NOT_A_CLASS = /(?:\bid|\bfor|\bname|\bkey|\bref|\bslot|\bsrc|\bhref|\bto|\bis|data-[\w-]+|aria-(?:controls|labelledby|describedby|owns|activedescendant))\s*[:=]\s*\{?["'`]+[^"'`]*$|(?:getElementById|getElementsByName|getByTestId|require|import|from|customElements\.define|\.component|setItem|getItem|removeItem)\s*\(?\s*["'`]$|\bcomponents\s*:\s*\{[^}]*$|\bv-slot:$/
// Directly after one of these, a bare gp- word names a keyframe, a layer, a container or a grid area.
const NAMED_THING = /(?:@keyframes|@layer|@container)\s+[\w\s,-]*$|(?:animation(?:-name)?|container(?:-name)?|grid-area|grid-template-areas)\s*:\s*[^;{}"'<>]*$/
const FILE_EXT = /^\.(?:css|scss|sass|less|js|mjs|cjs|ts|tsx|jsx|vue|html|svg|png|jpg|webp|json|md)(?=["'`)\s?#,;]|$)/
const HEX = '#(?:[0-9a-fA-F]{8}|[0-9a-fA-F]{6}|[0-9a-fA-F]{3,4})(?![\\w-])'
// A hex is a colour only where a colour can be a value: after a colour-bearing property or attribute,
// or as the value of a Sass variable.
const COLOUR_DECL = new RegExp(`(?<![\\w-])(?:[a-zA-Z-]*[cC]olors?|background(?:-image)?|border(?:-[a-z-]+)?|outline|fill|stroke|[a-zA-Z-]*[sS]hadow|--[\\w-]+)\\s*[:=]\\s*\\{?[^;{}<>=:]*?(${HEX})|\\$[\\w-]+\\s*:\\s*(${HEX})`, 'g')
const COLOUR_ARBITRARY = new RegExp(`-\\[(${HEX})\\]`, 'g')
const COLOUR_FN = /(?<![\w-])(?:rgba?|hsla?|hwb|oklch|oklab|lch)\((?!from\b)[^)]*\)/gi
const NATIVE_TYPES = 'date|datetime-local|time|month|week|color|checkbox|radio|range'

// Levenshtein distance, used only for the "did you mean" hint on a state class
const distance = (a, b) => {
  let row = Array.from({ length: b.length + 1 }, (_, i) => i)
  for (let i = 1; i <= a.length; i++) {
    const next = [i]
    for (let j = 1; j <= b.length; j++) next[j] = Math.min(row[j] + 1, next[j - 1] + 1, row[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1))
    row = next
  }
  return row[b.length]
}
const stateClasses = [...classes].filter((c) => c.startsWith('is-'))

for (const { file, text } of sources) {
  const usesSystem = /(?<![\w-])gp-[a-z]|--gp-/.test(text)

  for (const m of text.matchAll(/(?<![\w/$<#@-])gp-[A-Za-z0-9_-]+/g)) {
    const name = m[0]
    const lineStart = text.lastIndexOf('\n', m.index) + 1
    const before = text.slice(lineStart, m.index)
    const after = text.slice(m.index + name.length, m.index + name.length + 8)
    if (FILE_EXT.test(after) || after.startsWith('/') || after.startsWith('#') || NOT_A_CLASS.test(before)) continue
    if (name.endsWith('-') || name.endsWith('_')) { // gp-btn--${variant}: fine when a real class starts with it
      if (!startsSome(classes, name)) add('unknown-class', file, lineAt(text, m.index), `no class starts with ${name}`)
      continue
    }
    if (classes.has(name)) continue
    if (NAMED_THING.test(before)) continue
    add('unknown-class', file, lineAt(text, m.index), `${name} is not a class in the stylesheet`)
  }
  // An is- class in a class attribute beside a gp- class must be a state of the system or one the project defines.
  // An is- class on its own is left alone: other systems use the same prefix.
  for (const m of text.matchAll(/\bclass(?:Name)?\s*=\s*["']([^"']*)["']/g)) {
    if (!/(?<![\w-])gp-/.test(m[1])) continue
    for (const c of m[1].split(/\s+/)) {
      if (!/^is-[\w-]+$/.test(c) || classes.has(c) || projectStates.has(c)) continue
      const near = stateClasses.find((k) => distance(c, k) <= 2)
      add('unknown-class', file, lineAt(text, m.index), `${c} is not a state class of the system${near ? ` (did you mean ${near}?)` : ''}`)
    }
  }

  for (const m of text.matchAll(/--gp-[A-Za-z0-9_-]+/g)) {
    const rest = text.slice(m.index + m[0].length, m.index + m[0].length + 6)
    const prefix = m[0].endsWith('-') || rest.startsWith('${') || /^["'`]\s*\+/.test(rest)
    if (prefix ? !startsSome(knownProps, m[0]) : !knownProps.has(m[0])) add('unknown-token', file, lineAt(text, m.index), `${m[0]} is not a token`)
  }

  for (const m of text.matchAll(/<use\b[^>]*?href\s*=\s*["']#(i-[\w-]+)["']/g)) {
    if (!knownIcons.has(m[1])) add('unknown-icon', file, lineAt(text, m.index), `#${m[1]} is not in the sprite: copy the symbol from components.html or define it`)
  }

  const beforeOnLine = (index) => text.slice(text.lastIndexOf('\n', index) + 1, index)
  for (const m of text.matchAll(/<(?:select|SELECT)(?=[\s/>])/g)) {
    if (!inLineComment(beforeOnLine(m.index))) add('native-control', file, lineAt(text, m.index), '<select>: use the listbox in #fld-select')
  }
  for (const m of text.matchAll(new RegExp(`<input\\b[^>]*?[\\s:]type\\s*=\\s*[{"'\`\\s]*(${NATIVE_TYPES})(?![\\w-])`, 'gis'))) {
    // <Input> is a component of the project; only the HTML element is native
    if (!/^<(?:input|INPUT)/.test(m[0]) || inLineComment(beforeOnLine(m.index))) continue
    add('native-control', file, lineAt(text, m.index), `<input type="${m[1].toLowerCase()}">: use the custom control`)
  }
  // the same controls created from script on one line: createElement("select"), h("input", { type: "range" })
  text.split('\n').forEach((line, i) => {
    if (/(?:createElement|\bh)\(\s*["'`](?:select|SELECT)["'`]/.test(line)) add('native-control', file, i + 1, 'a <select> created from script: use the listbox in #fld-select')
    const t = /(?:createElement|\bh)\(\s*["'`]input["'`]/.test(line) && line.match(new RegExp(`\\btype\\s*[:=]\\s*["'\`](${NATIVE_TYPES})["'\`]`))
    if (t) add('native-control', file, i + 1, `an <input type="${t[1]}"> created from script: use the custom control`)
  })

  if (usesSystem) {
    text.split('\n').forEach((raw, i) => {
      const line = raw.replace(/--gp-[\w-]+\s*:[^;}"']*/g, '') // a token definition is where raw values belong
      const seen = new Set()
      const flag = (value) => { if (!seen.has(value)) { seen.add(value); add('raw-colour', file, i + 1, `${value} does not follow the theme; use a --gp- token`) } }
      for (const m of line.matchAll(COLOUR_DECL)) {
        const value = m[1] || m[2]
        const lead = m[0].slice(0, m[0].length - value.length)
        if (/url\([^)]*$/.test(lead) || /var\(--gp-[\w-]+\s*,\s*$/.test(lead)) continue // a fragment reference, or the fallback of a token
        flag(value)
      }
      for (const m of line.matchAll(COLOUR_ARBITRARY)) flag(m[1])
      for (const m of line.matchAll(COLOUR_FN)) flag(m[0])
    })
  }
}

const total = Object.values(findings).reduce((n, list) => n + list.length, 0)
console.log(`audited ${files.length} file(s) against ${classes.size} classes, ${knownProps.size} custom properties and ${knownIcons.size} icons (GestionPro UI ${data.version})`)
for (const [kind, list] of Object.entries(findings)) {
  if (list.length) console.log(`\n${kind} (${list.length}):\n${list.join('\n')}`)
}
if (!total) console.log('no findings')
process.exit(total ? 1 : 0)
