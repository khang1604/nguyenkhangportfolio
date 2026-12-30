# Project Progress & Handoff Log: NguyenKhangPortfolio

### Session Status [2026-12-30 16:48]
- **Active Feature:** Anodized Ceramic Precision Bento Redesign (`NguyenKhangPortfolio` — `nguyenkhang.is-a.dev`)
- **Completed:**
  - Conducted Round 1–3 interactive design exploration on `serve-question`; user selected **Nhôm kính chính xác (`Anodized Ceramic Precision`)** (`assigned`, sketch `.impeccable/mocks/decision/r4-assigned.html`, `seed:d25d952ae4d366d7`).
  - Updated surface brief contract (`.impeccable/surfaces/frontend-src-app-page-tsx.md`), replaced `Archivo` with `Manrope` in `layout.tsx`, switched first-visit theme default to Dark Mode Carbon Titanium (`#0e1116` / `#161b24` / `#38bdf8`) with Anodized Silver Light Mode (`#f1f4f8` / `#ffffff` / `#0369a1`) in `globals.css` and `ThemeContext.tsx`, and extended `translations.ts`.
  - Built 4 new Bento components (`PrecisionHeader.tsx`, `HeroBentoGrid.tsx`, `ProjectBentoSection.tsx`, `ContactBentoSection.tsx`), restyled `ProjectInspectorSheet.tsx`, `SkillsMatrix.tsx`, `page.tsx`, and `not-found.tsx`, and removed 4 obsolete Ticket Wallet component files.
  - Resolved `impeccable detect` `nested-cards` warning by flattening `HeroBentoGrid` overview tile dividers, and refined mobile CSS Grid rows so long project names fit cleanly at `390px`.
  - Verified `npm run typecheck`, `npm run lint` (`0` errors), `npm run build-check`, `impeccable detect --json` live & diff (`0` findings `[]`), visual renders (`desktop.png`, `mobile.png`), and interactive browser flows across Dark/Light, VI/EN, drawer `Escape`/`X`, email copy, `390x844` mobile, and `/khong-ton-tai` 404.
  - Regenerated `DESIGN.md`, `.impeccable/design.json` (v2), and `.interface-design/system.md`.
  - Added and browser-verified 5 CSS-only motion enhancements (`globals.css`, `ProjectInspectorSheet.tsx`, `PrecisionHeader.tsx`, `HeroBentoGrid.tsx`, `ProjectBentoSection.tsx`, `ContactBentoSection.tsx`): interruptible `data-open` sheet exit with `@starting-style` and `inert`, `Copy -> Check` icon layer morph, CSS Grid `0fr`/`1fr` mobile drawer collapse/expand with `tabindex="-1"` gating, one-time Hero Bento entrance stagger (`0/45/90/135ms`), and hover-gated directional arrow nudges, updating `DESIGN.md` and `.impeccable/design.json` to match.
- **Verification / Next Steps:**
  - User to preview locally (`cd frontend; npm run dev` -> `http://localhost:3000`).
  - Confirm commit & `.gitignore` preference for `.impeccable/` and `.interface-design/` before `git commit` + `git push`.

### Session Status [2026-12-30 16:30]
- **Active Feature:** Ticket Wallet Portfolio Redesign (`NguyenKhangPortfolio` — `nguyenkhang.is-a.dev`)
- **Completed:**
  - Defined `PRODUCT.md` and selected the **Jet-Age Airline Ticket Wallet** direction (`vernacular-ephemera-jet-age-ticket-wallet`, `seed:d25d952ae4d366d7`) aligned around recruiter/tech-lead evaluation.
  - Replaced legacy neon/parallax UI with 6 modular Ticket Wallet components in `frontend/src/components/portfolio/` (`WalletHeader.tsx`, `HeroWalletSpread.tsx`, `ProjectCouponSection.tsx`, `ProjectInspectorSheet.tsx`, `SkillsMatrix.tsx`, `ContactStubSection.tsx`) plus `layout.tsx`, `globals.css`, `page.tsx`, and `not-found.tsx`.
  - Preserved all 8 verified projects across Real-World (`RW-01`..`RW-05`) and Coursework (`CW-01`..`CW-03`), bilingual VI/EN copy (`translations.ts`), Light/Dark toggles (defaulting initial visitors to Light Stock White + Midnight Cabin dark surfaces), and direct honest contact (`nguyenkhang1642@gmail.com` copy + `mailto:` and GitHub `khang1604`).
  - Applied Stage D visual/a11y polish (`--accent-ink` `#b2181e`/`#f87171` for WCAG >= 4.5:1 contrast, `>= 12px` typography floor, `54ch–56ch` prose measure, transform-only skip link, untruncated `390px` mobile header domain).
  - Verified `npm run typecheck`, `npm run lint` (0 errors), `npm run build-check`, `impeccable detect --json` live & diff (0 findings `[]`), and inspected `1440x900` & `390x844` renders.
  - Documented the system in `DESIGN.md`, `.impeccable/design.json` (v2 sidecar), and `.interface-design/system.md`.
- **Verification / Next Steps:**
  - User to inspect live preview at `http://localhost:3000` (`cd frontend; npm run dev`) across Light/Dark and VI/EN modes.
  - Stage and commit verified changes alongside design docs (or confirm gitignore preference for `.impeccable/`) before pushing to deploy on Vercel.

### Session Status [2026-12-26 19:08]
- **Task:** Sync Custom Domain `nguyenkhang.is-a.dev` After SSL Provisioning | **State:** Completed (100%)
- **Tech Stack:** Next.js 15.5.28 App Router, React 19, TypeScript, Tailwind CSS v4
- **Target Location:** `C:\Project\NguyenKhangPortfolio`

#### Completed Deliverables:
1. **Metadata & UI Domain Alignment (`layout.tsx`, `page.tsx`, `projects.ts`):**
   - Configured `metadataBase`, `alternates.canonical`, and `openGraph` in `frontend/src/app/layout.tsx` pointing to `https://nguyenkhang.is-a.dev`.
   - Updated navbar brand label to `nguyenkhang.is-a.dev` in `frontend/src/app/page.tsx`.
   - Added `demoUrl: 'https://nguyenkhang.is-a.dev'` on the `NguyenKhangPortfolio` card in `frontend/src/data/projects.ts`.
2. **Verified Quality & Diagnostics:**
   - `npm run typecheck` passed with 0 errors.
   - `npm run lint` (`oxlint`) passed with 0 errors (9 pre-existing warnings).
   - `npm run build-check` (`tsc --noEmit && next build`) passed cleanly.

---

### Session Status [2026-12-21 17:50]
- **Task:** Update Portfolio Projects into Real-World and Coursework Subsections | **State:** Completed (100%)
- **Tech Stack:** Next.js 15.5.28 App Router, React 19, TypeScript, Tailwind CSS v4
- **Target Location:** `C:\Project\NguyenKhangPortfolio`

#### Completed Deliverables:
1. **Extracted & Structured Project Catalog (`frontend/src/data/projects.ts`):**
   - Split `PROJECTS` into `group: 'real-world'` (5 projects: `Cổng Thông Tin Đoàn - Hội HUTECH`, `PlayMusic Pro`, `MyCloud`, `Multi Agents`, `NguyenKhangPortfolio`) and `group: 'coursework'` (3 public coursework projects: `ECC-E2EE-Chat`, `TimeManager AI`, `VioWare — Smart Inventory Manager`).
   - Added bilingual `subtitle` (`LocalizedItem`) and optional `downloadUrl` field for installer releases (`PlayMusic Pro` v2.2.2 and `VioWare` v1.0.5).
2. **Updated Bilingual UI & Skills (`frontend/src/core/i18n/translations.ts`, `frontend/src/app/page.tsx`):**
   - Split `#projects` into two vertically stacked subsections (`Dự án thực tế / Real-World Projects` and `Đồ án môn học / Coursework Projects`).
   - Added `Download` action button on both project cards and detail modal alongside GitHub and live demo links.
   - Synced `#skills` tags with `Vite`, `Python`, `Neon`, `SQLite`, `Web Crypto / ECC`, `OR-Tools`, `XGBoost`, and `Vitest`.
3. **Verified Quality & Diagnostics:**
   - `npm run typecheck` passed with 0 errors.
   - `npm run lint` (`oxlint`) passed with 0 errors (9 pre-existing warnings).
   - `npm run build-check` (`tsc --noEmit && next build`) passed cleanly.

---

### Session Status [2026-11-03 13:18]
- **Task:** Rewrite Portfolio Texts Using User's Natural Writing Style (No Estimated Metrics or Buzzwords) | **State:** Completed (100%)
- **Tech Stack:** Next.js 15.5+ App Router, i18n Bilingual Translations
- **Target Location:** `C:\Project\NguyenKhangPortfolio`

#### Completed Deliverables:
1. **Aligned Writing Style with User's Project READMEs (`translations.ts`, `page.tsx`, `layout.tsx`):**
   - Removed all estimated numbers ("30.000 sinh viên", "< 1ms", "100/100", "99.9%", "0% tải").
   - Removed mechanical/promotional adjectives ("thực chiến", "tường minh", "chặt chẽ", "nghiêm ngặt", "toàn diện").
   - Adopted the clear, natural prose style used in `SmartInventoryManager/README.md` (`Chức năng chính`, `Công nghệ và tổ chức mã nguồn`).
2. **Verified Quality & Diagnostics:**
   - `npm run typecheck` passed with 0 errors.
   - `npm run lint` passed with 0 errors.

#### Live Production URLs:
- **Primary Domain:** [https://nguyenkhang.is-a.dev](https://nguyenkhang.is-a.dev)
- **Vercel Alias:** [https://nguyenkhang-portfolio.vercel.app](https://nguyenkhang-portfolio.vercel.app)
- **Deployment URL:** [https://frontend-tan-one-lw8i5bec9g.vercel.app](https://frontend-tan-one-lw8i5bec9g.vercel.app)
- **Vercel Dashboard Inspector:** [https://vercel.com/hutech-doan-hoi/frontend](https://vercel.com/hutech-doan-hoi/frontend)
