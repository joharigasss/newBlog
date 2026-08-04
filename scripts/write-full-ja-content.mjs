#!/usr/bin/env node
/** Write full-length JA calendar + howto MDX (3000–15000 chars per file). */
import fs from 'node:fs';
import path from 'node:path';

const ROOT = path.resolve('src/content/ja');
const PUB = '2026-01-15';
const MOD = '2026-08-04';

function fm(d) {
  const o = { ...d };
  const lines = ['---'];
  for (const [k, v] of Object.entries(o)) {
    if (Array.isArray(v)) lines.push(`${k}: ${JSON.stringify(v)}`);
    else if (typeof v === 'boolean' || typeof v === 'number') lines.push(`${k}: ${v}`);
    else lines.push(`${k}: "${v}"`);
  }
  lines.push('---', '');
  return lines.join('\n');
}

function write(rel, text) {
  const p = path.join(ROOT, rel);
  fs.mkdirSync(path.dirname(p), { recursive: true });
  fs.writeFileSync(p, text, 'utf8');
  const body = text.replace(/^---[\s\S]*?---\n/, '');
  const ja = (body.match(/[\u3000-\u303f\u3040-\u309f\u30a0-\u30ff\u4e00-\u9faf]/g) || []).length;
  return { rel, ja };
}

const L = (s, n) => `[${n}](/yasai/${s}/)`;

function zone(c, m, w) {
  return `### 寒冷地\n\n${c}\n\n### 中間地（埼玉県など）\n\n${m}\n\n### 暖地\n\n${w}`;
}

function cal(meta, sections) {
  const { month, title, desc, sow, plant, harvest, intro } = meta;
  return fm({
    title, description: desc, datePublished: PUB, dateModified: MOD,
    month, sowCrops: sow, plantCrops: plant, harvestCrops: harvest, tags: [], pr: false,
  }) + intro + '\n\n' + sections.join('\n\n');
}

const stats = [];

// ========== CALENDAR 01–06 ==========
stats.push(write('calendar/01.md', cal(
  { month: 1, title: '1月の家庭菜園｜種まき・植え付け・収穫カレンダー', desc: '1月の家庭菜園。種まき・植え付け・収穫の目安を寒冷地・中間地・暖地別に解説。冬野菜の収穫と春に向けた準備。', sow: ['horenso', 'komatsuna', 'mizuna'], plant: [], harvest: ['daikon', 'hakusai', 'komatsuna', 'horenso', 'negi'],
    intro: '1月の家庭菜園は、**冬野菜の収穫**と**春に向けた準備**が中心です。埼玉県のような中間地では、大根・白菜・小松菜・ほうれん草・長ネギを順次収穫しながら、室内での夏野菜育苗の準備（培土・トレイ・種の選定）を進めます。露地の新規種まきは限られますが、ポリトンネルや不織布の下なら耐寒性の高い葉物を追加できます。'},
  [`## 今月まく種（寒冷地／中間地／暖地）\n\n${zone(
    '露地の直まきはほぼ行いません。室内でトマト・ナス・ピーマンの種まきは2月本番が多いですが、準備として培土をふるい、育苗トレイを消毒しておくと安心です。ポリトンネル内であれば、耐寒性の高い小松菜・水菜の試しまきが可能な地域があります。',
    'ポリトンネル・不織布の下で小松菜・水菜・ほうれん草の追加まきが可能です。埼玉では1月中旬以降、晴れた午前中にまき、発芽後は通風を心がけます。室内では2月に備え、' + L('tomato', 'トマト') + '・' + L('nasu', 'ナス') + '・' + L('piman', 'ピーマン') + 'の種を選定し、育苗ラックとLED補光の位置を決めておきましょう。[種と苗の選び方](/howto/seed-vs-seedling/)も参考にしてください。',
    '小松菜・水菜・ほうれん草の直まきが本格的に可能です。トマト・ナス・ピーマンは早めの室内種まきを開始できます。レタス・春キャベツの苗植えも、寒さが緩めば始められます。ただし急な寒波には[防寒対策](/howto/winter-prep/)を忘れずに。',
  )}\n\n**まき方のポイント**：種は1cmほどの深さ、土を軽く押さえてから不織布をかけます。発芽までは乾燥させすぎず、霧吹きで表面を湿らせます。`,
  `## 今月植える苗\n\n${zone(
    '露地への苗植えは基本的に行いません。玉ねぎのセット球も、土が凍結している間は待ちます。',
    '下旬にかけて' + L('tamanegi', '玉ねぎ') + 'のセット球植え付けを検討できます。深さ2cm、株間8〜10cm、行間20cmが目安です。ポリトンネル内であれば、レタスのポット苗も植え付け可能です。植え付け後はたっぷり水を与え、不織布で保温します。',
    'レタス・春キャベツ・玉ねぎセット球の植え付けが可能です。根を傷めないよう、暖かい午前中に作業し、直後に水やりを行います。',
  )}`,
  `## 今月収穫できる野菜\n\n1月が収穫適期の野菜が多い月です。\n\n- ${L('daikon', '大根')}：凍害前に残り株を計画的に収穫。葉も利用できます\n- ${L('hakusai', '白菜')}：外葉から必要分だけ摘み取り、芯を残すと長持ち\n- ${L('komatsuna', '小松菜')}・${L('horenso', 'ほうれん草')}：若い葉を順次摘み取り\n- ${L('negi', '長ネギ')}：土を少し掘り起こして白い部分を伸ばしながら収穫\n- ${L('ninjin', '人参')}：冬まきの試し掘り\n\n収穫は晴天の午前中が理想です。露は乾いてから摘み取ると、保存性が上がります。`,
  `## 今月の作業（追肥・防寒・防虫など）\n\n**防寒**：不織布・ポリトンネル・マルチで根元と葉を保護します。降雪地域ではトンネル上の雪下ろしも必要です。\n\n**水やり**：晴天続きの冬は土が乾きやすいため、午前中に根元までたっぷり与えます。凍結が予想される日は控えめに。\n\n**追肥**：冬場の葉物は控えめに。液肥は10日に1回、半量から開始します。[肥料の基本](/howto/fertilizer-basics/)を参照。\n\n**土作り**：収穫済み区画には堆肥を入れて寝かせ、春の[土作り](/howto/soil-preparation/)に備えます。\n\n**防虫**：ハウス内はカイガラムシの初期確認を。対策は[アブラムシ](/trouble/aphids/)を参照。農薬使用時は登録情報を必ず確認してください。\n\n**記録**：[栽培ログ](/log/)に収穫量と天候をメモしておくと、来年の計画に役立ちます。`,
  `## 地域別の注意点\n\n${zone(
    '積雪・凍結で露地作業は限られます。室内育苗と収穫・管理が中心。マルチの上に雪が載ると重くなるため、定期的に確認します。',
    '埼玉県のように霜はあるが積雪は少ない地域では、晴天の日に不織布を外して換気し、午前中に水やり・収穫を行います。2月に向けた種まき準備（培土・トレイ・ラベル）を進めましょう。',
    '寒さは緩み、種まきの幅が広がります。ただし急な寒波に備え、苗は段階的に外気に慣らします。',
  )}\n\n## 関連ガイド\n\n- [家庭菜園の始め方](/howto/getting-started/)\n- [プランター栽培](/howto/container-gardening/)\n- [年間カレンダー](/calendar/)\n- [冬越し準備](/howto/winter-prep/)`,
])));

// Due to script size, import remaining from module
import('./write-full-ja-content-part2.mjs').then((m) => {
  stats.push(...m.writePart2(write, cal, zone, L, fm, PUB, MOD));
  import('./write-full-ja-content-part3.mjs').then((m3) => {
    stats.push(...m3.writePart3(write, fm, zone, L, PUB, MOD));
    console.log(`\n=== DONE: ${stats.length} files ===`);
    stats.forEach((s) => console.log(`${s.rel}: ${s.ja} JA chars`));
    const short = stats.filter((s) => {
      if (s.rel.includes('getting-started')) return s.ja < 10000;
      if (s.rel.includes('calendar')) return s.ja < 3000;
      return s.ja < 4000;
    });
    if (short.length) {
      console.log('\nWARN below minimum:', short.map((s) => `${s.rel}(${s.ja})`).join(', '));
    }
  });
});
