---
name: "NguyenKhangPortfolio Precision Bento Design System"
description: "Anodized Ceramic Precision design system pairing Carbon Titanium dark bento surfaces and Glacier Cyan accents with Anodized Silver light surfaces, Manrope geometric display headings, Be Vietnam Pro body copy, and tabular JetBrains Mono telemetry."
colors:
  dark:
    background: "#0e1116"
    surface: "#161b24"
    surfaceRecessed: "#121720"
    surfaceElevated: "#1b222e"
    headerBg: "rgba(14, 17, 22, 0.88)"
    foreground: "#f1f5f9"
    body: "#cbd5e1"
    muted: "#94a3b8"
    accent: "#38bdf8"
    accentInk: "#38bdf8"
    accentHover: "#7dd3fc"
    accentFg: "#08111e"
    accentTint: "rgba(56, 189, 248, 0.12)"
    border: "rgba(226, 232, 240, 0.12)"
    borderStrong: "rgba(226, 232, 240, 0.24)"
    cardHover: "#1b222e"
  light:
    background: "#f1f4f8"
    surface: "#ffffff"
    surfaceRecessed: "#f8fafc"
    surfaceElevated: "#eef2f6"
    headerBg: "rgba(241, 244, 248, 0.88)"
    foreground: "#0f172a"
    body: "#334155"
    muted: "#475569"
    accent: "#0369a1"
    accentInk: "#0369a1"
    accentHover: "#075985"
    accentFg: "#ffffff"
    accentTint: "rgba(3, 105, 161, 0.09)"
    border: "rgba(15, 23, 42, 0.11)"
    borderStrong: "rgba(15, 23, 42, 0.24)"
    cardHover: "#f5f8fb"
typography:
  displayFamily: "Manrope, Be Vietnam Pro, sans-serif"
  sansFamily: "Be Vietnam Pro, -apple-system, BlinkMacSystemFont, Segoe UI, Roboto, sans-serif"
  monoFamily: "JetBrains Mono, monospace"
  displayTracking: "-0.03em"
  bodyLineHeight: "1.6"
  minReadableSize: "12px"
  proseMaxMeasure: "56ch"
  heroScale: "clamp(2.25rem, 4vw, 3rem)"
rounded:
  chip: "6px"
  control: "8px"
  well: "10px"
  tile: "14px"
spacing:
  unit: "4px"
  headerHeight: "64px"
  containerMax: "1152px"
  bentoGap: "16px"
  tilePadding: "24px"
  sectionGap: "64px"
  controlMinHeight: "44px"
components:
  precisionHeader:
    height: "{spacing.headerHeight}"
    background: "{colors.dark.headerBg}"
    foreground: "{colors.dark.foreground}"
    borderBottom: "{colors.dark.border}"
    dotColor: "{colors.dark.accent}"
    controlRadius: "{rounded.control}"
    controlMinSize: "{spacing.controlMinHeight}"
  heroBentoTile:
    radius: "{rounded.tile}"
    surface: "{colors.dark.surface}"
    recessedSurface: "{colors.dark.surfaceRecessed}"
    border: "{colors.dark.border}"
    padding: "{spacing.tilePadding}"
    displayFont: "{typography.displayFamily}"
  projectBentoCard:
    radius: "{rounded.tile}"
    surface: "{colors.dark.surface}"
    actionWellSurface: "{colors.dark.surfaceRecessed}"
    border: "{colors.dark.border}"
    padding: "{spacing.tilePadding}"
    bodyMeasure: "{typography.proseMaxMeasure}"
  statusChip:
    radius: "{rounded.chip}"
    font: "{typography.monoFamily}"
    minSize: "{typography.minReadableSize}"
    liveText: "{colors.dark.accentInk}"
    liveFill: "{colors.dark.accentTint}"
    idleText: "{colors.dark.muted}"
    idleFill: "{colors.dark.surfaceElevated}"
  primaryButton:
    radius: "{rounded.control}"
    minHeight: "{spacing.controlMinHeight}"
    accentBg: "{colors.dark.accent}"
    accentFg: "{colors.dark.accentFg}"
    secondaryBg: "{colors.dark.surfaceElevated}"
    secondaryBorder: "{colors.dark.borderStrong}"
  inspectorSheet:
    headerBg: "{colors.dark.surfaceRecessed}"
    surface: "{colors.dark.surface}"
    wellSurface: "{colors.dark.surfaceElevated}"
    wellRadius: "{rounded.well}"
    border: "{colors.dark.borderStrong}"
    accentIcon: "{colors.dark.accentInk}"
---

# Visual Theme & Atmosphere

NguyenKhangPortfolio adopts **Anodized Ceramic Precision** (`Nhôm kính chính xác`) to present software engineering artifacts inside a calm, machined bento console. First-time visitors open into **Carbon Titanium Dark Mode** (`#0e1116` ground, `#161b24` satin slate tiles, `#121720` recessed panels, `#1b222e` elevated controls, `#38bdf8` glacier cyan highlight), rejecting pure `#000000` voids and neon glow clichés. Switching themes yields **Anodized Silver Light Mode** (`#f1f4f8` ground, `#ffffff` clean tiles, `#f8fafc` recessed panels, `#0369a1` sky-cobalt accent ink) tuned for daylight office readability.

# Color Palette & Roles

| Token | Dark Mode (Default) | Light Mode | Functional Role |
|---|---|---|---|
| `--background` | `#0e1116` | `#f1f4f8` | Primary machined ground |
| `--surface` | `#161b24` | `#ffffff` | Main hero, project, and skill bento tiles |
| `--surface-recessed` | `#121720` | `#f8fafc` | Overview sidebar, right action wells, sheet header/footer |
| `--surface-elevated` | `#1b222e` | `#eef2f6` | Tech pills, secondary action buttons, drawer metrics bar |
| `--header-bg` | `rgba(14, 17, 22, 0.88)` | `rgba(241, 244, 248, 0.88)` | Sticky `backdrop-blur-md` header backdrop |
| `--foreground` | `#f1f5f9` | `#0f172a` | Headings, project titles, high-contrast labels |
| `--body` | `#cbd5e1` | `#334155` | Readable multi-line technical prose |
| `--muted` | `#94a3b8` | `#475569` | Subtitles, metadata labels, idle chip copy |
| `--accent` | `#38bdf8` | `#0369a1` | Primary CTA fill, brand indicator dot, selection fill |
| `--accent-ink` | `#38bdf8` | `#0369a1` | Accessible (`>= 5.4:1`) role copy, live badges, category icons |
| `--accent-fg` | `#08111e` | `#ffffff` | Text on solid `--accent` buttons |
| `--accent-tint` | `rgba(56, 189, 248, 0.12)` | `rgba(3, 105, 161, 0.09)` | Soft fill behind live-deployment status chips |
| `--border` | `rgba(226, 232, 240, 0.12)` | `rgba(15, 23, 42, 0.11)` | Subtle 1px machined tile boundaries and hairline rules |
| `--border-strong` | `rgba(226, 232, 240, 0.24)` | `rgba(15, 23, 42, 0.24)` | Interactive secondary button frames and modal divider |

# Typography & Hierarchy

- **Display (`Manrope` — weights 600, 700, 800):** Crisp geometric headings (`-0.03em` tracking, `text-wrap: balance`) without uppercase distortion on hero identity (`Nguyễn Khang`, `text-4xl sm:text-5xl`), keeping section titles (`text-2xl sm:text-3xl`) clean and scannable.
- **Body (`Be Vietnam Pro` — weights 400, 500, 600, 700):** Full Vietnamese diacritic clarity at `14px–16px` (`line-height: 1.6`, `text-wrap: pretty`), capped at `max-w-[54ch]` inside project descriptions and `max-w-[56ch]` on hero/contact copy.
- **Telemetry (`JetBrains Mono` — weights 400, 500, 600):** Strictly paired with `font-variant-numeric: tabular-nums` (`12px` minimum visible floor) for `RW-01`–`RW-05`, `CW-01`–`CW-03`, counters `05` / `03`, stack pills, domain URL, and status chips.

# Layout, Rhythm & Spacing

- **Container & Rhythm:** Centered `max-w-6xl` (`1152px`) container with `px-4 sm:px-6 lg:px-8` horizontal gutters (`px-3` inside sticky mobile header so `nguyenkhang.is-a.dev` remains untruncated at `390px`) and `space-y-16 sm:space-y-20` vertical section cadence.
- **Opening Bento Spread (`#top`):** 12-column responsive bento (`gap-3.5 sm:gap-4`):
  - `lg:col-span-8`: Name, role, summary prose, `Gửi email` primary CTA, and `GitHub / khang1604` button.
  - `lg:col-span-4`: Recessed summary tile with hairline-divided `05` / `03` counts (flat architecture — zero nested bordered cards inside cards), copyable `nguyenkhang1642@gmail.com` button, and location readout.
  - `lg:col-span-7`: Interactive 5-row Real-World index (`RW-01`–`RW-05`) using responsive CSS grid (`grid-cols-[1fr_auto] sm:grid-cols-[52px_minmax(0,1fr)_auto]`) so project names get full width on mobile without wrapping mid-word.
  - `lg:col-span-5`: Interactive 3-row Coursework index (`CW-01`–`CW-03`) + anchor link to the Coursework section.
- **Detailed Sections:** Separate `ProjectBentoSection` lists for Real-World (`5`) and Coursework (`3`) rendered as `lg:grid-cols-[minmax(0,1fr)_240px]` split tiles, `2x2` `SkillsMatrix` tiles, and `md:grid-cols-[minmax(0,1fr)_340px]` `ContactBentoSection`.

# Surfaces, Borders & Elevation

- **Machined Surface Tiering:** Hierarchy comes strictly from surface luminance stepping (`--background` -> `--surface-recessed` -> `--surface` -> `--surface-elevated`) and `1px` crisp `--border` / `--border-strong` hairlines—zero diffuse drop shadows or neon outer glows.
- **Concentric Geometry:** `14px` outer bento tiles step cleanly inward to `10px` modal metrics bars, `8px` interactive controls and hover rows, and `6px` status/stack pills.
- **Flat-Aside Containment Rule:** Summary metric rows inside `aside` tiles divide via `border-y` and `border-l` hairline rules rather than wrapping child containers in nested bordered cards (`0` `nested-cards` findings).

# Component Rules

- **`PrecisionHeader`:** Translucent `h-16` bar (`backdrop-blur-md`), offscreen transform-only skip link, solid `--accent` indicator dot + `nguyenkhang.is-a.dev`, section links, `EN`/`VI` toggle, `Sun`/`Moon` theme switcher, and accessible mobile drawer (`44px` minimum mobile hit areas).
- **`HeroBentoGrid`:** 4-tile opening bento spread exposing hero identity, `05`/`03` counts, one-click `Sao chép email` (`aria-live="polite"`), and all 8 inspectable projects in the first desktop viewport.
- **`ProjectBentoSection`:** Horizontal split tile separating prose & tech stack (`minmax(0,1fr)`) from a recessed `240px` right action column (`Xem chi tiết`, `Mở liên kết`, `Tải bộ cài`, `Mã nguồn GitHub`, or locked `Mã nguồn riêng tư`).
- **`ProjectInspectorSheet`:** Slide-over `max-w-xl` drawer (`role="dialog" aria-modal="true"`, `overscroll-behavior: contain`, scroll lock, initial focus to close button, `Escape` & backdrop dismissal, focus restoration) highlighting metrics inside a `10px` elevated well.
- **`SkillsMatrix` & `ContactBentoSection`:** Balanced `2x2` bento grid with `--accent-ink` Lucide category icons and bottom split contact tile featuring direct `mailto:`, clipboard copy, and GitHub profile access.

# Motion & Interaction

- **Custom Easing Curves:** `--ease-out: cubic-bezier(0.23, 1, 0.32, 1)`, `--ease-in-out: cubic-bezier(0.77, 0, 0.175, 1)`, `--ease-drawer: cubic-bezier(0.32, 0.72, 0, 1)`.
- **GPU-Composited & Interruptible Transitions:**
  - Tactile press feedback (`.precision-press:active { transform: scale(0.97) }` over `140ms var(--ease-out)`).
  - Persistent interruptible `ProjectInspectorSheet` (`.dossier-sheet` toggled via `data-open` + `inert`, opening via `@starting-style` over `240ms var(--ease-drawer)` and exiting faster to `translateX(24px)` over `180ms var(--ease-out)`).
  - Overlapping `.copy-icon-layer` icon morph (`Copy` <-> `Check`) over `160ms var(--ease-out)` (`opacity` + `scale(0.85) -> scale(1)`).
  - Smooth CSS Grid height/opacity mobile drawer (`.precision-mobile-drawer` transitioning `grid-template-rows: 0fr <-> 1fr` over `200ms`/`160ms var(--ease-out)`, keeping closed links out of tab order via `tabindex="-1"`).
  - One-time first-load Hero Bento stagger (`.bento-enter-1`..`.bento-enter-4` sliding `8px` over `260ms var(--ease-out)` at `0 / 45 / 90 / 135ms` offsets) and hover-gated directional nudges (`3px` right / `2px, -2px` diagonal on child SVG arrows over `160ms var(--ease-out)` under `@media (hover: hover) and (pointer: fine)`).
- **Reduced Motion:** `@media (prefers-reduced-motion: reduce)` removes active scale transforms, disables smooth scroll jumping, strips spatial offsets from sheets, mobile menus, icon layers, arrow nudges, and Hero stagger, leaving subtle opacity confirmation intact.

# Named Rules

- **First-Visit Dark Carbon Titanium with Crisp Light Parity:** Open new visitors on Carbon Titanium (`#0e1116`), honor persisted `localStorage` preferences, and keep Light Anodized Silver (`#f1f4f8` / `#0369a1`) >= 5.4:1 contrast across every token.
- **No Nested Card Chrome:** Never nest bordered inner cards inside secondary `aside` tiles; separate sibling stats and contact groups with subtle hairline borders and spacing.
- **Minimum 12px Floor & Unclipped Mobile Rows:** Keep every legible glyph `>= 12px` (`text-xs`) and give narrow-screen ledger rows full-width title placement so multi-word and compound project titles never wrap mid-word.
- **Zero Parenthetical UI Copy:** Keep buttons, labels, badges, and section headings crisp and free of parenthetical explanations.
- **Zero Fake Artifacts:** Show real code repositories, live production deployments, and installer links without fabricated screenshots, metrics, or dummy contact forms.
