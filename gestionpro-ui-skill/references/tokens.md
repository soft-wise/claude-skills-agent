# GestionPro UI tokens

Generated from `components.html` (catalogue version 0.2) by `scripts/build.mjs`. 59 tokens.

Components read these custom properties for every colour, font, radius, shadow and size. The dark column is applied
when an ancestor, normally `<html>`, carries `data-theme="dark"`. A token with no dark value is the same in both
themes. Never write a raw colour next to a `gp-` class: it will not follow the theme.

| Token | Light | Dark | Role |
|---|---|---|---|
| `--gp-font-display` | `'Plus Jakarta Sans',system-ui,sans-serif` |  |  |
| `--gp-font-sans` | `'Inter',system-ui,-apple-system,'Segoe UI',sans-serif` |  |  |
| `--gp-font-num` | `'IBM Plex Mono',ui-monospace,'SF Mono',Menlo,monospace` |  |  |
| `--gp-s1` | `4px` |  |  |
| `--gp-s2` | `8px` |  |  |
| `--gp-s3` | `12px` |  |  |
| `--gp-s4` | `16px` |  |  |
| `--gp-s5` | `20px` |  |  |
| `--gp-s6` | `24px` |  |  |
| `--gp-s8` | `32px` |  |  |
| `--gp-s10` | `40px` |  |  |
| `--gp-s12` | `48px` |  |  |
| `--gp-r-xs` | `5px` |  |  |
| `--gp-r-ctl` | `8px` |  |  |
| `--gp-r-card` | `12px` |  |  |
| `--gp-r-over` | `16px` |  |  |
| `--gp-r-full` | `999px` |  |  |
| `--gp-h-ctl-sm` | `28px` |  |  |
| `--gp-h-ctl` | `36px` |  |  |
| `--gp-h-ctl-lg` | `44px` |  |  |
| `--gp-h-row` | `44px` |  |  |
| `--gp-brand` | `#0c6b58` | `#4cb89f` | The action on this screen |
| `--gp-brand-hover` | `#084c3f` | `#63c7af` |  |
| `--gp-brand-press` | `#06352c` | `#3aa78e` |  |
| `--gp-brand-soft` | `#e6f4f0` | `rgba(76,184,159,.16)` | Selected, current |
| `--gp-on-brand` | `#ffffff` | `#04221c` |  |
| `--gp-accent` | `#f5a623` | `#f5b84a` | The next step, ratings |
| `--gp-accent-soft` | `#fff4e0` | `rgba(245,166,35,.15)` | Next-step background |
| `--gp-accent-ink` | `#7a4a00` | `#f5c675` |  |
| `--gp-success` | `#2f7d32` | `#6fce7a` | Paid, delivered, done |
| `--gp-success-soft` | `#e7f4e8` | `rgba(111,206,122,.14)` |  |
| `--gp-warning` | `#8a5300` | `#f0b354` | Unpaid, pending |
| `--gp-warning-soft` | `#fff4e0` | `rgba(240,179,84,.14)` |  |
| `--gp-danger` | `#b42318` | `#f2776b` | Overdue, error, delete |
| `--gp-danger-soft` | `#fdecea` | `rgba(242,119,107,.15)` |  |
| `--gp-on-danger` | `#ffffff` | `#2a0a07` |  |
| `--gp-info` | `#1d5fa7` | `#73a9ea` | Validated, in progress |
| `--gp-info-soft` | `#e8f0fb` | `rgba(115,169,234,.15)` |  |
| `--gp-bg` | `#f5f9f8` | `#0a1614` | Page background |
| `--gp-surface` | `#ffffff` | `#101f1c` | Cards, inputs, panels |
| `--gp-surface-2` | `#f0f5f4` | `#162825` | Table heads, hover |
| `--gp-surface-3` | `#e3ecea` | `#1e3430` | Tracks, neutral pills |
| `--gp-text` | `#12262e` | `#eef5f3` | Primary text |
| `--gp-text-2` | `#43565e` | `#a9bbb7` | Labels, secondary |
| `--gp-text-3` | `#5f727a` | `#839793` | Hints, placeholders |
| `--gp-border` | `#e3ecea` | `#1e3430` |  |
| `--gp-border-strong` | `#c9d6d3` | `#2c4742` | Input borders |
| `--gp-ring` | `rgba(12,107,88,.32)` | `rgba(76,184,159,.5)` |  |
| `--gp-knob` | `#ffffff` | `#eef5f3` |  |
| `--gp-tip-bg` | `#12262e` | `#1e3430` |  |
| `--gp-tip-fg` | `#f5f9f8` | `#eef5f3` |  |
| `--gp-paper` | `#ffffff` |  |  |
| `--gp-paper-ink` | `#12262e` |  |  |
| `--gp-paper-line` | `#d9e2e0` |  |  |
| `--gp-hairline` | `rgba(18,38,46,.08)` | `rgba(255,255,255,.14)` |  |
| `--gp-shadow-1` | `0 1px 2px rgba(18,38,46,.06)` | `0 1px 2px rgba(0,0,0,.4)` |  |
| `--gp-shadow-2` | `0 6px 20px rgba(18,38,46,.10),0 2px 4px rgba(18,38,46,.05)` | `0 8px 22px rgba(0,0,0,.45)` |  |
| `--gp-shadow-3` | `0 24px 56px rgba(18,38,46,.22)` | `0 24px 60px rgba(0,0,0,.6)` |  |
| `--gp-overlay` | `rgba(6,53,44,.45)` | `rgba(0,0,0,.62)` |  |

## Knobs

These custom properties are not tokens. A part reads them from a `style` attribute on one element.

| Property | Use |
|---|---|
| `--c` | colour of one `.gp-swatches` button. Set it to a token. |
| `--cols` | number of columns of `.gp-cols` and `.gp-desc` (default 2). Forced to 2 below 1180px of window width and inside a narrow shell. |
| `--gp-stack-gap` | vertical gap of `.gp-page` and `.gp-stack` children (default 18px). |
| `--v` | value of `.gp-slider` (a percentage) and of `.gp-ring` (a number from 0 to 100). |
