/** Site-wide configuration. Toggle flags here before deploy. */

export const SITE = {
  name: 'Gardening For All',
  nameJa: 'Gardening For All',
  tagline: '家庭菜園の手引き',
  description:
    '家庭菜園・プランター栽培の実践ガイド。寒冷地・中間地・暖地別に種まきから収穫まで詳しく解説します。',
  url: 'https://gardeningforall.netlify.app',
  locale: 'ja_JP',
  defaultLang: 'ja' as const,
  twitter: '',
  contactEmail: 'Joharigasss@gmail.com',
} as const;

/** Feature flags */
export const FLAGS = {
  /** Policy acceptance banner (cookie). */
  CONSENT_BANNER_ENABLED: true,
  ANALYTICS_ENABLED: false,
} as const;

export const AUTHOR = {
  name: '村瀬雅宣',
  nameEn: 'Masanobu Murase',
  url: '/about/',
  yearsExperience: 5,
  region: '岐阜県',
  climateZone: '中間地' as const,
  setup: '庭の菜園 約15㎡ ＋ プランター10鉢（ベランダ・軒下含む）',
  sunlight: '南〜南東向き・日照時間 おおむね1日6〜8時間（冬季は短め）',
  soil: '粘質寄り畑土に堆肥・腐葉土を毎年すき込み、排水を高畝で調整',
  knowsAbout: [
    '家庭菜園',
    'プランター栽培',
    '土作り',
    'トマト栽培',
    '葉物野菜',
    '連作障害',
  ],
} as const;

/** English-localized slugs and their JA counterparts for hreflang. */
export const EN_EQUIVALENTS: Record<string, string> = {
  '/en/': '/',
  '/en/howto/getting-started/': '/howto/getting-started/',
  '/en/yasai/tomato/': '/yasai/tomato/',
  '/en/yasai/daikon/': '/yasai/daikon/',
  '/en/yasai/komatsuna/': '/yasai/komatsuna/',
  '/en/yasai/negi/': '/yasai/negi/',
  '/en/howto/container-gardening/': '/howto/container-gardening/',
  '/en/howto/soil-preparation/': '/howto/soil-preparation/',
  '/en/howto/crop-rotation/': '/howto/crop-rotation/',
};

/** Reverse map: JA path → EN path (only where EN exists). */
export const JA_TO_EN: Record<string, string> = Object.fromEntries(
  Object.entries(EN_EQUIVALENTS).map(([en, ja]) => [ja, en]),
);

export function absoluteUrl(path: string): string {
  const p = path.startsWith('/') ? path : `/${path}`;
  return `${SITE.url}${p.endsWith('/') || p.includes('.') ? p : `${p}/`}`;
}
