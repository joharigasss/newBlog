# Gardening For All

家庭菜園ガイドサイト（日本語が本体、英語は一部）。静的生成（Astro）・Git 管理コンテンツ。

本番想定 URL: https://gardeningforall.netlify.app/

## セットアップ

```bash
npm install
npm run dev
```

本番ビルド:

```bash
npm run build
npm run preview
```

ビルド前に `scripts/strip-exif.mjs` が画像の GPS EXIF を除去します（スキップ不可）。

## 技術スタック

- Astro 7（`output: static`）
- MDX / Content Collections（`src/content/ja/`・`src/content/en/`）
- Tailwind CSS v4（`@tailwindcss/vite`）
- Sharp（画像・OG・EXIF 除去）

## 野菜ガイドの追加

1. `src/content/ja/yasai/{slug}.md` を作成（既存の `tomato.md` をコピー）
2. frontmatter 必須: `title`, `description`, `cropName`, `difficulty`, `spaceNeeded`, `planterOk`, `sow` / `plant` / `harvest`（各 `cold`/`mid`/`warm`）, `howtoLinks`, `troubleLinks`, `calendarMonths`, `faq`
3. 本文は指定の H2 構成に従う（土作り〜まとめ）
4. `npm run build` で `/yasai/{slug}/` が生成されることを確認

英語版を出す場合は `src/content/en/yasai/{slug}.md` を追加し、`src/lib/site.ts` の `EN_EQUIVALENTS` / `JA_TO_EN` にパスを登録する。

## 栽培記録の追加

1. `src/content/ja/log/{yyyy}/{mm}/{slug}.md` を作成
2. frontmatter: `title`, `description`, `datePublished`, `crop`（野菜 slug）, `weather`, `placeholder`（オーナーメモ未記入なら `true`）
3. **捏造しない。** OWNER_NOTES か実写真がある内容だけ書く
4. 対応する `src/content/ja/yasai/{crop}.md` の `logEntries` に `"yyyy/mm/slug"` を追加

## 広告枠の有効化

`src/lib/site.ts` のフラグ:

```ts
export const FLAGS = {
  AD_SLOTS_ENABLED: true,      // 記事内の固定高広告枠
  CONSENT_BANNER_ENABLED: true,
  ANALYTICS_ENABLED: true,
};
```

広告枠は `min-height` 固定のため、有効化してもレイアウトシフトが出ない設計です。配信タグは各 `AdSlot` プレースホルダへ後付けしてください。

## デプロイ

### Netlify

- ビルドコマンド: `npm run build`
- 公開ディレクトリ: `dist`
- `public/_headers` と `public/robots.txt` を同梱済み
- Node 22 以上

### Vercel

- `vercel.json` あり
- Framework Preset: Astro、Output: `dist`

### Cloudflare Pages

- Build: `npm run build`
- Output: `dist`

## 便利スクリプト

| コマンド | 内容 |
|---------|------|
| `npm run strip-exif` | GPS EXIF 除去 |
| `npm run check-health` | 健康強調表現の grep レポート |
| `npm run content-stats` | 文字数集計（任意） |

## ドキュメント

- `NOTES.md` — プレースホルダ、仮定、異議、受け入れ結果
- `content-plan.csv` — URL・キーワード・文字数・PR フラグ
