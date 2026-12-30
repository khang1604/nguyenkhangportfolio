# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users
Primary audience: technical recruiters and tech leads evaluating software engineering ability during hiring or interview screening, typically reviewing multiple candidate portfolios and GitHub repositories under tight time constraints.

## Product Purpose
Present Nguyễn Khang's completed software work cleanly at `https://nguyenkhang.is-a.dev` so technical evaluators can verify real shipped applications, inspect public GitHub source code and live demos or desktop installers, and reach out directly for interview opportunities.

## Positioning
Demonstrates breadth and shipping discipline across web applications, cross-platform desktop software, CLI tooling, applied cryptography, and AI systems—organized transparently into Real-World Projects (production and daily-use tools) versus Coursework Projects (public university projects), with strictly factual descriptions and zero fabricated metrics or promotional fluff.

## Operating Context
Accessed from desktop and mobile browsers in both bright office lighting and dark evening environments. Visitors jump between the portfolio, live Vercel deployments, GitHub repositories, GitHub Releases installers, and direct email contact.

## Capabilities and Constraints
- Existing Next.js 15.5.28 App Router, React 19, TypeScript, Tailwind CSS v4 codebase inside `frontend/` (deployed on Vercel with `frontend/` as Root Directory).
- Must preserve 100% of the 8 existing projects and their two-group split:
  - Real-World Projects (5): Cổng Thông Tin Đoàn - Hội HUTECH, PlayMusic Pro v2.2.2, MyCloud, Multi Agents, NguyenKhangPortfolio.
  - Coursework Projects (3): ECC-E2EE-Chat, TimeManager AI, VioWare — Smart Inventory Manager.
- Must preserve bilingual Vietnamese / English switching (`vi` / `en`) and Light / Dark theme switching.
- Replace the simulated client-side contact form with direct, honest contact access: public email `nguyenkhang1642@gmail.com` with quick copy-to-clipboard action and `mailto:` link, plus GitHub `https://github.com/khang1604`.
- UI copy invariant: never use parenthetical explanatory text in UI labels, buttons, headings, badges, or placeholders; maintain natural, factual prose without invented metrics or marketing buzzwords.
- No portrait photography, project screenshots, or downloadable CV file are provided in this iteration (undecided / deferred).
- Do not install unauthorized npm packages without explicit user permission; strictly use `npm`.

## Brand Commitments
- Name: Nguyễn Khang (`nguyenkhang.is-a.dev`, GitHub `@khang1604`).
- Voice: Direct, factual, developer-to-developer prose in both Vietnamese and English.
- Clean, uncluttered, distraction-free experience focused on verifiable work.

## Evidence on Hand
- Structured bilingual project dataset in `frontend/src/data/projects.ts` (8 verified projects with live demo URLs, GitHub repositories, and GitHub Releases download links).
- Translations dictionary in `frontend/src/core/i18n/translations.ts`.
- Live production deployments verified on `doanhoihutech.vn`, `playmusic-ten-beryl.vercel.app`, `mycloud-teal-rho.vercel.app`, `ecc-rose.vercel.app`, `timemanagerai.vercel.app`, and `nguyenkhang.is-a.dev`.
- No portrait photo, project screenshots, testimonials, or CV PDF on hand—do not fabricate any.

## Product Principles
- Proof over claims: link directly to live apps, installers, and source repositories instead of relying on self-reported metrics.
- Honest separation: keep production/real-world work clearly distinguished from academic coursework.
- Zero friction for evaluators: make project inspection, links, and direct email contact reachable within seconds on desktop and mobile.
- Bilingual and theme parity: Vietnamese and English copy, as well as Light and Dark modes, must receive equal readability and care.

## Accessibility & Inclusion
- WCAG 2.1 AA minimum text contrast (4.5:1 body, 3:1 large text) in both Light and Dark themes.
- Full keyboard navigation, visible focus rings, `aria-label` on icon-only controls, minimum 44x44px touch targets where practical, and `prefers-reduced-motion` support.
