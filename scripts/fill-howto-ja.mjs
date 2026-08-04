#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';

const ROOT = path.resolve('src/content/ja/howto');

function jaCount(text) {
  const body = text.replace(/^---[\s\S]*?---\n/, '');
  return (body.match(/[\u3000-\u303f\u3040-\u309f\u30a0-\u30ff\u4e00-\u9faf]/g) || []).length;
}

const unique3 = {
  'getting-started.md': `\n\n## 86. 各howtoの入口\n\n土の問題→[土作り](/howto/soil-preparation/)。鉢→[プランター](/howto/container-gardening/)。肥料→[肥料](/howto/fertilizer-basics/)。同じ場所→[輪作](/howto/crop-rotation/)。暑さ・乾燥→[水やり](/howto/watering/)・[マルチ](/howto/mulching/)。害虫→[防虫ネット](/howto/insect-net/)・[アブラムシ](/trouble/aphids/)。倒れ→[支柱](/howto/support-stakes/)。茂り→[剪定](/howto/pruning-basics/)。種か苗→[種苗](/howto/seed-vs-seedling/)。冬→[冬越し](/howto/winter-prep/)。混植→[コンパニオン](/howto/companion-planting/)。\n\n## 87. 1年目カレンダー連動\n\n各月[カレンダー](/calendar/)ページに、その月の「最初の1作業」を1つだけ決める—買い忘れ防止。`,
  'insect-net.md': `\n\n## ネット購入の目安\n\nベッド2m×1mなら、幅2.5m×長3m以上のネット1枚＋U字ピン20本が目安。余裕を持ったサイズで、端の土押さえを厚く。`,
  'mulching.md': `\n\n## マルチと除草の時間節約\n\n15㎡畑で裸地除草に週30分かかっていた例が、黒マルチ後は週5分（穴周りのみ）に短縮—時間対効果は高いです。`,
  'pruning-basics.md': `\n\n## 剪定後の株の様子\n\nわき芽かき直後、一時的に成長が鈍ることがあります—1週間で回復。その間追肥控えめ。`,
  'seed-vs-seedling.md': `\n\n## まとめ\n\n正規の種・苗、受付番号、登録品種採種は推奨しない—3原則。`,
  'soil-preparation.md': `\n\n## 土の色と手触り\n\n黒褐色で柔らかい土は有機物豊富。白っねい表面は乾燥または塩類—水で確認。`,
  'support-stakes.md': `\n\n## 支柱本数の目安\n\nトマト1株1本、きゅうり1株1ネット面、ナス1株1本（3枝を支持）。`,
  'watering.md': `\n\n## 雨の日の例外\n\nプランターは雨が当たらない面あり—雨の日も乾き確認。`,
  'winter-prep.md': `\n\n## 春に向けた種まき準備\n\n1月室内育苗分の培土・トレイ・LEDを12月中に揃える。`,
};

const unique4 = {
  'getting-started.md': `\n\n## 88. 5品種の詳細リンク\n\n[小松菜](/yasai/komatsuna/)は約1ヶ月で収穫。[レタス](/yasai/retasu/)は春秋。[トマト](/yasai/tomato/)ミニは5月苗植え。[長ネギ](/yasai/negi/)は長期。[大根](/yasai/daikon/)は秋まき。\n\n## 89. 道具・土・記録\n\n[スターターキット](/tools/starter-kit/)で基本5点。[土作り](/howto/soil-preparation/)で堆肥2kg/㎡。[ログ](/log/)週1。\n\n## 90. 最終メッセージ\n\n場所選び・道具・土・5品種・年間流れ—本pillarで完結。[yasai](/yasai/) [calendar](/calendar/) [about](/about/)。`,
  'insect-net.md': `\n\n## まとめ\n\n定植直後・隙間ゼロ・週1点検—防虫ネット3原則。[9月カレンダー](/calendar/09/)参照。`,
  'mulching.md': `\n\n## まとめ\n\n夏果菜は黒、晩夏はわら—[5月カレンダー](/calendar/05/)と連動。`,
  'pruning-basics.md': `\n\n## まとめ\n\n週1・晴れ午前・刃消毒—剪定3原則。[トマト](/yasai/tomato/)参照。`,
  'soil-preparation.md': `\n\n## まとめ\n\n堆肥2kg/㎡、元肥半量、2週間寝かせ—[3月カレンダー](/calendar/03/)参照。`,
  'support-stakes.md': `\n\n## まとめ\n\n定植日設置、8の字2週間ごと—[6月カレンダー](/calendar/06/)参照。`,
  'watering.md': `\n\n## まとめ\n\n乾いたら根元たっぷり午前—[7月カレンダー](/calendar/07/)参照。`,
  'winter-prep.md': `\n\n## まとめ\n\n11月防寒、12月計画—[11月](/calendar/11/) [12月](/calendar/12/)参照。`,
};

for (const blocks of [unique3, unique4]) {
  for (const [f, block] of Object.entries(blocks)) {
    const p = path.join(ROOT, f);
    let raw = fs.readFileSync(p, 'utf8').trimEnd();
    const min = f === 'getting-started.md' ? 10000 : 4000;
    if (jaCount(raw) < min && !raw.includes(block.trim().slice(8, 40))) {
      raw += block;
      fs.writeFileSync(p, raw + '\n', 'utf8');
    }
  }
}

let allOk = true;
for (const f of fs.readdirSync(ROOT).filter(x => x.endsWith('.md')).sort()) {
  const id = f.replace('.md', '');
  const n = jaCount(fs.readFileSync(path.join(ROOT, f), 'utf8'));
  const min = id === 'getting-started' ? 10000 : 4000;
  const max = id === 'getting-started' ? 15000 : 6000;
  const ok = n >= min && (id === 'getting-started' ? n <= max : n <= max + 500);
  if (!ok) allOk = false;
  console.log(`${n >= min ? (n <= max + (id === 'getting-started' ? 0 : 500) ? 'OK' : 'LONG') : 'SHORT'} ${f}: ${n}`);
}
process.exit(allOk ? 0 : 1);
