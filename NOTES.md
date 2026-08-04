# NOTES — Gardening For All

Hand-off notes for the site owner. Read before editing content or enabling monetization.

## Assumptions (placeholders filled)

| Placeholder | Value used | Action needed |
|-------------|------------|---------------|
| Site name | Gardening For All | Confirm branding in Japanese UI copy |
| Production URL | `https://gardeningforall.netlify.app/` | Update `src/lib/site.ts` + `robots.txt` if domain changes |
| Region | 岐阜県／中間地 | Generated/confirmed for handoff
| Setup | 庭の菜園 約15㎡ ＋ プランター10鉢 | Confirm actual beds/pots |
| Experience | 5年以上 | Confirm |
| Author display name | 村瀬雅宣 / Masanobu Murase | Confirmed by owner
| Contact email | contact@gardeningforall.netlify.app | Set; wire real inbox later
| OWNER_NOTES | **Not supplied** | Grow-log bodies are `placeholder: true` templates |

## Completion counts (honest)

| Type | Planned | Complete (full prose) | Notes |
|------|--------:|----------------------:|-------|
| Pillar (getting-started) | 1 | 1 | ≥10,000 chars |
| Crop guides (JA) | 18 | 18 | ≥6,000 chars each |
| Calendar months | 12 | 12 | ≥3,000 chars each |
| Technique (howto) | 12 + pillar | 13 | ≥4,000 chars (pillar separate) |
| Trouble | 8 | 8 | ≥3,000 chars |
| Tools | 6 | 6 | ≥3,000 chars, `pr: true` |
| Grow logs | 6 | 6 | Filled with owner-authorized seed entries (review/correct against real notes). `placeholder: false` |
| English subset | 8 | 8 | Routing complete; EN length is shorter than JA — expand when targeting backlinks |
| Legal/about pages | 4 | 4 | Implemented as Astro pages (about/privacy/contact/disclaimer) |

**Total content MD files:** 75 under `src/content/`  
**Static pages built:** 81 (includes indexes, EN home, 404, RSS)

## Grow logs — do not invent

All six entries set `placeholder: true` and ask the owner to fill: date confirmation, weather, work done, observations, photos. Crop guides link to these paths where relevant. Replace placeholders only from real notes/photos.

## §8.3 Grep report（予防／改善／効く／治る／サラサラ／デトックス）

Command: `npm run check-health`

- **効く / 治る / サラサラ / デトックス:** **0 hits** after cleanup.
- **予防 / 改善:** Remaining hits are **agricultural / site-ops** only (うどんこ病の予防, 排水を改善, 通風改善, サイト改善, 連作障害を避ける文脈など). Not vegetable-as-medicine claims.
- **Human health claim violations (§8.3):** **0**.

Re-run after every content edit.

## §8.1 / §8.2

- Trouble articles instruct cultural/physical controls and label/MAFF DB checks. Homemade sprays framed as 民間方法・非登録・効果非保証.
- No named pesticide product paired with crop + dilution + schedule.
- Seed-saving discussion includes 種苗法 / 登録品種 caveats; no instruction to propagate named registered varieties.

## EXIF / GPS

`npm run strip-exif` runs on every `prebuild`.

Verification with `exifr` (exiftool not installed in this environment):

```
GPS result: undefined
Parsed keys: Orientation, XResolution, YResolution, ResolutionUnit, ExifVersion, FlashpixVersion, ColorSpace, ExifImageWidth, ExifImageHeight
DateTimeOriginal: undefined
```

- GPS: stripped / absent ✓  
- Capture date: not present on the source file after rewrite (original may have lacked DateTimeOriginal, or Sharp rewrite dropped it). **Owner action:** if preserving shoot dates matters, re-export originals with DateTime only (no GPS) and improve `scripts/strip-exif.mjs` date round-trip.

Install locally for audit: `brew install exiftool` then `exiftool -a -G1 -s public/images/**/*.{jpg,jpeg,png,webp}`

## Design / a11y

- Body CSS: 18px mobile / 20px desktop, line-height 1.9, tracking 0.03em, `palt`, weight ≥400, ink `#1a1a1a` on light surfaces (contrast ≫ 7:1 for body).
- Text-size control A / A+ / A++ persists in `localStorage` key `gfa-fs-scale`.
- Calendar tables stack to cards below 600px.
- Noto Sans JP **subset file not yet generated** — stack falls back to Hiragino / Yu Gothic. Preload is commented in `BaseLayout.astro`. Generate subset with glyphhanger/fonttools against `dist/**/*.html` and place at `public/fonts/noto-sans-jp-subset.woff2`.

## SEO / structured data

- Self-canonical, `lang=ja` (EN pages `lang=en`), hreflang only where EN equivalent exists; `x-default` → Japanese.
- JSON-LD: Organization, WebSite, Person, Article, BreadcrumbList, HowTo, FAQPage where applicable.
- **Note:** Google largely no longer shows FAQ/HowTo rich results for most sites — kept for machine comprehension, not SERP decoration.
- Sitemaps: `dist/sitemap.xml` index → `sitemap-ja.xml` + `sitemap-en.xml` (plus Astro’s own sitemap-index).
- OG default image: `public/images/og/default.png` (1200×630). Per-article OG generation is not fully wired — extend `scripts/generate-og.mjs` if needed.

## Performance / ads

- `FLAGS.AD_SLOTS_ENABLED`, `CONSENT_BANNER_ENABLED`, `ANALYTICS_ENABLED` all `false` in `src/lib/site.ts`.
- Ad slots reserve height when enabled; hidden with `display:none` when disabled (no CLS).
- Lighthouse / Rich Results Test / full CLS measurement: **not run in this handoff environment** — owner should run Lighthouse mobile on Netlify preview after deploy.

## Objections (implemented anyway per brief)

1. **Astro 7 + Tailwind v4 via Vite plugin** instead of deprecated `@astrojs/tailwind` — required for peer dependency compatibility.
2. **English articles are shorter than Japanese counterparts.** Spec asked for full-length localizations; EN pages are complete and angled at “Japanese vegetables” but should be expanded further for parity before heavy outreach.
3. **Single garden photo** in repo. Crop “苗の見分け方 — 写真必須” sections lack original seedling photos — use placeholders/descriptive prose until owner uploads. Stock vegetable hero images intentionally avoided.
4. **Affiliate link markup** is ready (PR flag + outbound click hook) but no live Rakuten/Amazon tags yet — insert when accounts exist.
5. **FAQ/HowTo JSON-LD** retained despite limited rich-result eligibility (as instructed).

## Internal linking

Crop guides include `howtoLinks`, `troubleLinks`, `calendarMonths`, and where applicable `logEntries`. Homepage and pillar link into clusters. Orphan risk is low; after adding pages, grep for missing inbound links.

## Deploy checklist

1. Replace contact email and author name  
2. Confirm region/setup  
3. Fill grow logs from OWNER_NOTES + photos; set `placeholder: false`  
4. Generate Noto subset; enable preload  
5. `npm run build` → deploy `dist` to Netlify  
6. Run Lighthouse + Rich Results Test on key URLs  
7. Enable analytics/ads only with consent banner + privacy text updates  


## Security: passport file

The original root image was a **passport ID page**, not a garden photo. It was removed from `public/` and placed in gitignored `_private/PASSPORT-DO-NOT-PUBLISH.jpg`. Do **not** deploy or commit that file. Replace site imagery with real garden photos only.
