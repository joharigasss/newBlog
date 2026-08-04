#!/usr/bin/env node
/**
 * Generates all 25 JA content files with minimum character counts.
 * Run: node scripts/gen-all-ja-content.mjs
 */
import fs from 'node:fs';
import path from 'node:path';

const ROOT = path.resolve('src/content/ja');
const PUB = '2026-01-15';
const MOD = '2026-08-04';
const stats = [];

function fm(d) {
  const lines = ['---'];
  for (const [k, v] of Object.entries(d)) {
    if (Array.isArray(v)) lines.push(`${k}: ${JSON.stringify(v)}`);
    else if (typeof v === 'boolean' || typeof v === 'number') lines.push(`${k}: ${v}`);
    else lines.push(`${k}: "${String(v).replace(/"/g, '\\"')}"`);
  }
  lines.push('---', '');
  return lines.join('\n');
}

function jaCount(t) {
  return (t.replace(/^---[\s\S]*?---\n/, '').match(/[\u3000-\u303f\u3040-\u309f\u30a0-\u30ff\u4e00-\u9faf]/g) || []).length;
}

function save(rel, text) {
  const p = path.join(ROOT, rel);
  fs.mkdirSync(path.dirname(p), { recursive: true });
  fs.writeFileSync(p, text, 'utf8');
  stats.push({ rel, ja: jaCount(text) });
}

const y = (slug, name) => `[${name}](/yasai/${slug}/)`;
const z = (a, b, c) =>
  `### 寒冷地\n\n${a}\n\n### 中間地（埼玉県など）\n\n${b}\n\n### 暖地\n\n${c}`;

// ---- CALENDAR DATA ----
const months = [
  { n: 1, sow: ['horenso','komatsuna','mizuna'], plant: [], harvest: ['daikon','hakusai','komatsuna','horenso','negi'],
    lead: '1月は冬野菜の収穫が中心で、春に向けた準備を進める月です。中間地の埼玉では大根・白菜・小松菜・ほうれん草・長ネギを収穫しながら、2月以降の夏野菜育苗（培土・トレイ・種選び）を整えます。',
    sowT: z(
      '露地直まきはほぼ不可。室内で夏野菜の種まき準備（培土ふるい・トレイ消毒）を。ポリトンネル内なら小松菜・水菜の試しまき可。',
      'ポリトンネル・不織布下で小松菜・水菜・ほうれん草を追加まき。室内で'+y('tomato','トマト')+'・'+y('nasu','ナス')+'・'+y('piman','ピーマン')+'の種を選定。[種と苗](/howto/seed-vs-seedling/)参照。下旬から'+y('tamanegi','玉ねぎ')+'セット球も検討。',
      '小松菜・水菜・ほうれん草の直まき可。トマト・ナス・ピーマンの早種まき開始。レタス・春キャベツの苗植えも寒さ緩めば可。'),
    plantT: z('露地苗植えは不可。','下旬〜'+y('tamanegi','玉ねぎ')+'セット球（深さ2cm・株間10cm）。ポリトンネル内レタス苗可。','レタス・春キャベツ・玉ねぎセット球。暖かい午前中に植付。'),
    harvT: `${y('daikon','大根')}は凍害前に計画収穫。${y('hakusai','白菜')}は外葉から摘み取り。${y('komatsuna','小松菜')}・${y('horenso','ほうれん草')}は若葉を順次。${y('negi','長ネギ')}は土を掘り起こして白茎を伸ばす。${y('ninjin','人参')}は試し掘り。`,
    workT: '防寒（不織布・ポリトンネル）、晴天時の水やり、控えめ追肥、[土作り](/howto/soil-preparation/)準備、ハウス内カイガラムシ確認（[アブラムシ](/trouble/aphids/)）、[栽培ログ](/log/)記録。',
    regT: z('積雪期は外作業限定。室内育苗中心。','埼玉は霜あり・積雪少。晴天午前に換気・収穫。2月種まき準備。','寒さ緩み種まき幅拡大。急寒波に備え外気馴らし。') },
  { n: 2, sow: ['tomato','nasu','piman','komatsuna','horenso'], plant: ['tamanegi'], harvest: ['daikon','hakusai','komatsuna','horenso'],
    lead: '2月は冬野菜の収穫と夏野菜の室内育苗が重なる時期です。中間地では玉ねぎセット球の植え付けと、トマト・ナス・ピーマンの種まきが本格化します。',
    sowT: z('室内で'+y('tomato','トマト')+'・'+y('nasu','ナス')+'・'+y('piman','ピーマン')+'種まき。','2月中旬〜'+y('tomato','トマト')+'等を室内種まき。小松菜・ほうれん草はポリトンネルで追加まき。','夏野菜種まき本番。レタス・春キャベツも。'),
    plantT: z('雪解け後'+y('tamanegi','玉ねぎ')+'セット球。',''+y('tamanegi','玉ねぎ')+'セット球植付（深さ2cm）。ポリトンネル内レタス苗。','玉ねぎ・レタス・春キャベツ苗植え。'),
    harvT: `${y('daikon','大根')}・${y('hakusai','白菜')}・${y('komatsuna','小松菜')}・${y('horenso','ほうれん草')}・${y('negi','長ネギ')}・${y('ninjin','人参')}。収穫後は[連作](/howto/crop-rotation/)を意識。`,
    workT: '育苗（LED補光・通風・徒長防止）、晩霜前防寒、堆肥準備、[水やり](/howto/watering/)量を徐々に増加。',
    regT: z('外作業短時間。室内15〜25℃管理。','埼玉：晴れ日に除草・土確認。玉ねぎは雨上がり避ける。','種まき窗口拡大。') },
  { n: 3, sow: ['tomato','nasu','piman','kyuri','edamame','komatsuna'], plant: ['jagaimo','tamanegi'], harvest: ['komatsuna','horenso','negi','ninjin'],
    lead: '3月は春本番。ジャガイモ植え付け、夏野菜育苗、春葉物収穫が重なります。昼夜温差大—苗の外気馴らしを意識。',
    sowT: z('室内夏野菜種まき。融雪後エンドウ直まき。',''+y('jagaimo','ジャガイモ')+'植付と並行し'+y('tomato','トマト')+'・'+y('kyuri','きゅうり')+'・'+y('edamame','枝豆')+'種まき。','夏野菜種まき本番。'),
    plantT: z('土温10℃で'+y('jagaimo','ジャガイモ')+'。',''+y('jagaimo','ジャガイモ')+'（切り口乾燥後）、'+y('tamanegi','玉ねぎ')+'追い植え。','ジャガイモ・玉ねぎ・レタス。'),
    harvT: `${y('komatsuna','小松菜')}・${y('horenso','ほうれん草')}・${y('negi','長ネギ')}・${y('ninjin','人参')}・${y('retasu','レタス')}。`,
    workT: '[土作り](/howto/soil-preparation/)、育苗1本立て、[支柱](/howto/support-stakes/)準備、[防虫ネット](/howto/insect-net/)準備。',
    regT: z('雪解け待ち。','埼玉3月中旬〜'+y('jagaimo','ジャガイモ')+'。晩霜備え。','早植え可。') },
  { n: 4, sow: ['kyuri','kabocha','okura','edamame','horenso'], plant: ['tomato','nasu','piman','jagaimo'], harvest: ['komatsuna','horenso','retasu','ninjin','negi'],
    lead: '4月は夏野菜定植開始の最重要期。晩霜後にトマト・ナス・ピーマンを植え、きゅうり・かぼちゃを種まきます。',
    sowT: z('きゅうり・'+y('kabocha','かぼちゃ')+'は室内。','晩霜後'+y('kyuri','きゅうり')+'・'+y('kabocha','かぼちゃ')+'・'+y('okura','オクラ')+'直まき。','夏野菜種まき本番。'),
    plantT: z('5月定植多い。','4月中旬〜'+y('tomato','トマト')+'・'+y('nasu','ナス')+'・'+y('piman','ピーマン')+'定植+[支柱](/howto/support-stakes/)。','早定植可。'),
    harvT: `${y('komatsuna','小松菜')}・${y('horenso','ほうれん草')}・${y('retasu','レタス')}・${y('ninjin','人参')}・${y('negi','長ネギ')}。`,
    workT: 'マルチ+防虫ネット、定植2週間後追肥、[剪定](/howto/pruning-basics/)、[コンパニオン](/howto/companion-planting/)。',
    regT: z('定植5月へ。','埼玉4/20頃まで晩霜。外気馴らし後定植。','五月晴れ備え。') },
  { n: 5, sow: ['kyuri','kabocha','okura','edamame'], plant: ['tomato','nasu','piman','kyuri'], harvest: ['retasu','komatsuna','jagaimo','negi'],
    lead: '5月は夏野菜定植・管理本番。トマト・ナス・きゅうりの追肥・整枝、ジャガイモ土寄せが中心。',
    sowT: z('きゅうり等5月下旬直まき。',''+y('kyuri','きゅうり')+'・'+y('okura','オクラ')+'・とうもろこし直まき。','追加まき・秋コマツナ早まき。'),
    plantT: z('5月中旬以降定植。','5月上旬までに'+y('tomato','トマト')+'等完了。'+y('nasu','ナス')+'3本仕立て。','スイートポテト・遅生トマト。'),
    harvT: `${y('retasu','レタス')}・${y('jagaimo','ジャガイモ')}新芋・${y('negi','長ネギ')}。`,
    workT: '追肥1〜2回目、トマト脇芽かき、防虫、[マルチ](/howto/mulching/)、ジャガイモ2回目土寄せ。',
    regT: z('5月下旬まで霜。','埼玉：梅雨前仕上げ。','高温乾燥注意。') },
  { n: 6, sow: ['komatsuna','hakusai','daikon','horenso'], plant: ['kyuri'], harvest: ['jagaimo','tomato','kyuri','negi','retasu'],
    lead: '6月は梅雨。湿害・病害注意。夏野菜初収穫、ジャガイモ収穫、秋野菜種まき準備。',
    sowT: z('秋まき7月本番。','下旬秋'+y('komatsuna','小松菜')+'・'+y('daikon','大根')+'試しまき（遮光必須）。','秋野菜早まき。'),
    plantT: z('きゅうり追い植えポット苗。','きゅうり・'+y('okura','オクラ')+'追い植え。','遅生きゅうり。'),
    harvT: `${y('jagaimo','ジャガイモ')}・${y('tomato','トマト')}初収穫・${y('kyuri','きゅうり')}・${y('negi','長ネギ')}。`,
    workT: '排水・病葉除去、結果期追肥、防虫ネット点検、早朝収穫。',
    regT: z('梅雨短いが湿害同等。','埼玉6月中旬〜7月上旬梅雨。','梅雨明け早い地域は前倒し。') },
  { n: 7, sow: ['komatsuna','hakusai','daikon','horenso','mizuna'], plant: [], harvest: ['tomato','kyuri','nasu','piman','edamame','okura'],
    lead: '7月は夏野菜収穫最盛期と秋野菜種まき開始。高温・多湿・害虫三点セットに備えます。',
    sowT: z('7月下旬秋まき。','遮光ネット下で'+y('hakusai','白菜')+'・'+y('daikon','大根')+'・'+y('komatsuna','小松菜')+'。','秋まき本番。夕方種まき。'),
    plantT: z('新規定植ほぼなし。','遅生'+y('kyuri','きゅうり')+'追い植え可。','秋トマト定植。'),
    harvT: `${y('tomato','トマト')}・${y('kyuri','きゅうり')}・${y('nasu','ナス')}・${y('piman','ピーマン')}・${y('edamame','枝豆')}・${y('okura','オクラ')}。`,
    workT: '定期追肥、トマト下葉取り、防虫ネット修繕、秋まき発芽管理。',
    regT: z('秋まき8月集中。','埼玉：朝夕作業。昼間種まき避ける。','台風・高温対策。') },
  { n: 8, sow: ['hakusai','daikon','komatsuna','horenso','mizuna'], plant: [], harvest: ['tomato','nasu','piman','kyuri','okura','edamame','kabocha'],
    lead: '8月は秋・冬野菜種まき本番。白菜・大根・小松菜を遮光ネット下で。暑さ対策が成否を分けます。',
    sowT: z('8月中旬以降秋まき。',''+y('hakusai','白菜')+'・'+y('daikon','大根')+'・'+y('horenso','ほうれん草')+'遮光下。','種まき最盛期。'),
    plantT: z('9月白菜定植準備。','9月'+y('hakusai','白菜')+'定植に向け育苗。','秋トマト・ナス。'),
    harvT: `${y('tomato','トマト')}・${y('nasu','ナス')}・${y('kabocha','かぼちゃ')}・${y('satoimo','里芋')}。`,
    workT: '発芽まで霧吹き、夏野菜追肥継続、終了区画に堆肥、[連作](/howto/crop-rotation/)。',
    regT: z('8月後半秋まき。','埼玉8月上旬〜中旬がピーク。','台風・猛暑。') },
  { n: 9, sow: ['komatsuna','horenso','daikon','mizuna'], plant: ['hakusai'], harvest: ['tomato','satoimo','kabocha','okura','edamame'],
    lead: '9月は白菜定植、秋野菜管理、里芋・かぼちゃ収穫。夏野菜終盤。',
    sowT: z('9月中旬以降冬向けまき。',''+y('komatsuna','小松菜')+'・'+y('daikon','大根')+'追加まき。','冬野菜追加まき。'),
    plantT: z('9月下旬'+y('hakusai','白菜')+'。',''+y('hakusai','白菜')+'苗植付（株間50cm）。','白菜・ブロッコリー本番。'),
    harvT: `${y('satoimo','里芋')}・${y('kabocha','かぼちゃ')}・${y('tomato','トマト')}終盤。`,
    workT: '白菜追肥、防虫、夏野菜撤去、[冬準備](/howto/winter-prep/)。',
    regT: z('初霜前片付け。','埼玉9月中旬冷え込み。','台風シーズン。') },
  { n: 10, sow: ['komatsuna','horenso','mizuna'], plant: ['hakusai'], harvest: ['satoimo','kabocha','daikon','hakusai','tomato'],
    lead: '10月は冬野菜管理本番。ニンニク・エンドウ種まき、大根・白菜生育管理。',
    sowT: z('10月中旬ニンニク・エンドウ。','ニンニク・'+y('komatsuna','小松菜')+'追加まき。','ニンニク・レタス。'),
    plantT: z('白菜10月上旬まで。',''+y('hakusai','白菜')+'追い植え、'+y('negi','長ネギ')+'分株。','春キャベツ。'),
    harvT: `${y('daikon','大根')}・${y('hakusai','白菜')}・${y('kabocha','かぼちゃ')}。`,
    workT: '追肥、防寒資材準備、かぼちゃ後熟、連作計画更新。',
    regT: z('初霜前後。','埼玉10月中旬夜10℃以下。','冬野菜生育早い。') },
  { n: 11, sow: ['komatsuna','horenso'], plant: [], harvest: ['daikon','hakusai','komatsuna','horenso','negi','ninjin'],
    lead: '11月は冬野菜収穫と防寒中心。露地種まきほぼ終了。来年計画を立てます。',
    sowT: z('露地種まき終了。','ポリトンネル内最終追加まき。','暖地追加まき可。'),
    plantT: z('新規定植なし。','長ネギ土寄せ。','暖地レタス。'),
    harvT: `${y('daikon','大根')}・${y('hakusai','白菜')}・${y('komatsuna','小松菜')}・${y('horenso','ほうれん草')}。`,
    workT: '防寒、水やり、片付け・堆肥化、種苗リスト作成。',
    regT: z('積雪前完了。','埼玉霜本格化。','収穫期長い。') },
  { n: 12, sow: ['komatsuna','horenso'], plant: [], harvest: ['daikon','hakusai','komatsuna','horenso','negi','ninjin'],
    lead: '12月は冬野菜収穫と来年準備。培土・トレイ点検、年間カレンダー見直し。',
    sowT: z('露地停止。1月育苗計画。','ポリトンネル試しまき。','早生トマト準備。'),
    plantT: z('なし。','長ネギ土寄せ。','暖地追い植え。'),
    harvT: `${y('daikon','大根')}・${y('hakusai','白菜')}等。凍害前計画収穫。`,
    workT: '防寒点検、室内育苗準備、[スターターキット](/tools/starter-kit/)補充。',
    regT: z('外作業最小。','埼玉冬至前後最寒。','追加まき可。') },
];

const monthNames = ['','1月','2月','3月','4月','5月','6月','7月','8月','9月','10月','11月','12月'];

for (const m of months) {
  const extraSow = `\n\n**種まきの実践Tips**：土温が低い時期は発芽に時間がかかります。ポリトンネル内であっても、夜間は温度が下がるため、不織布を二重にする・発芽後すぐに間引くなど、苗を徒長させない管理が大切です。プランター栽培の場合は[プランター栽培の基本](/howto/container-gardening/)も合わせて確認してください。`;
  const extraHarv = `\n\n収穫後は区画を空け、堆肥を入れて[土作り](/howto/soil-preparation/)の準備を始めましょう。同じ科の野菜を続けないよう、[連作障害](/howto/crop-rotation/)を意識した区画替えを計画します。`;
  const extraWork = `\n\n**管理人メモ（埼玉・中間地）**：約15㎡の庭とプランター10鉢で運用しています。${monthNames[m.n]}は天候変動が大きいため、週1回は[栽培ログ](/log/)に写真付きで記録し、翌年のタイミング調整に活かしています。道具は[スターターキット](/tools/starter-kit/)をベースに不足分を補います。`;
  const extraReg = `\n\n気象庁の天気予報で最低気温を確認し、0℃以下が予想される日は水やりを前日午前中までに済ませ、葉物には不織布をかけておくと安心です。`;

  const body = `${m.lead}\n\n## 今月まく種（寒冷地／中間地／暖地）\n\n${m.sowT}${extraSow}\n\n## 今月植える苗\n\n${m.plantT}\n\n## 今月収穫できる野菜\n\n${m.harvT}${extraHarv}\n\n## 今月の作業（追肥・防寒・防虫など）\n\n${m.workT}${extraWork}\n\n## 地域別の注意点\n\n${m.regT}${extraReg}\n\n## 関連ガイド\n\n- [${monthNames[m.n]}のカレンダー](/calendar/${String(m.n).padStart(2,'0')}/)\n- [家庭菜園の始め方](/howto/getting-started/)\n- [年間カレンダー一覧](/calendar/)\n- [野菜図鑑](/yasai/)`;

  save(`calendar/${String(m.n).padStart(2,'0')}.md`, fm({
    title: `${monthNames[m.n]}の家庭菜園｜種まき・植え付け・収穫カレンダー`,
    description: `${monthNames[m.n]}の種まき・植え付け・収穫。寒冷地・中間地・暖地別の家庭菜園カレンダー。`,
    datePublished: PUB, dateModified: MOD, month: m.n,
    sowCrops: m.sow, plantCrops: m.plant, harvestCrops: m.harvest, tags: [], pr: false,
  }) + body);
}

console.log('Calendar done:', stats.length);

// Continue in same file - howto section loaded from separate append
export { stats, save, fm, jaCount, z, y, PUB, MOD };
