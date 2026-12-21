# Project Progress & Handoff Log: NguyenKhangPortfolio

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
- **Primary Domain:** [https://nguyenkhang-portfolio.vercel.app](https://nguyenkhang-portfolio.vercel.app)
- **Deployment URL:** [https://frontend-tan-one-lw8i5bec9g.vercel.app](https://frontend-tan-one-lw8i5bec9g.vercel.app)
- **Vercel Dashboard Inspector:** [https://vercel.com/hutech-doan-hoi/frontend](https://vercel.com/hutech-doan-hoi/frontend)
