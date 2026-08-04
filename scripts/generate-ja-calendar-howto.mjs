#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';

const ROOT = path.resolve('src/content/ja');
const DATE = '2026-08-04';
const PUB = '2026-01-15';

const link = (slug, name) => `[${name}](/yasai/${slug}/)`;

function fm(obj) {
  const lines = ['---'];
  for (const [k, v] of Object.entries(obj)) {
    if (Array.isArray(v)) {
      lines.push(`${k}: ${JSON.stringify(v)}`);
    } else if (typeof v === 'boolean' || typeof v === 'number') {
      lines.push(`${k}: ${v}`);
    } else {
      lines.push(`${k}: "${v}"`);
    }
  }
  lines.push('---', '');
  return lines.join('\n');
}

function write(rel, body) {
  const p = path.join(ROOT, rel);
  fs.mkdirSync(path.dirname(p), { recursive: true });
  fs.writeFileSync(p, body, 'utf8');
  const chars = body.replace(/^---[\s\S]*?---\n/, '').replace(/[#*\[\]()\-/]/g, '').length;
  return { file: rel, chars };
}

const crops = {
  horenso: 'ほうれん草', komatsuna: '小松菜', mizuna: '水菜', retasu: 'レタス',
  daikon: '大根', hakusai: '白菜', ninjin: '人参', jagaimo: 'じゃがいく',
  tamanegi: '玉ねぎ', negi: '長ネギ', tomato: 'トマト', nasu: 'ナス',
  piman: 'ピーマン', kyuri: 'きゅうり', kabocha: 'かぼちゃ', okura: 'オクラ',
  edamame: '枝豆', satoimo: '里芋', retasu2: 'レタス',
};

function cropLinks(slugs) {
  return slugs.map((s) => `- ${link(s, crops[s] || s)}の育て方`).join('\n');
}

function climateBlock(cold, mid, warm) {
  return `### 寒冷地\n${cold}\n\n### 中間地（埼玉県など）\n${mid}\n\n### 暖地\n${warm}`;
}

const calendar = [
  {
    file: 'calendar/01.md', month: 1,
    title: '1月の家庭菜園｜種まき・植え付け・収穫カレンダー',
    desc: '1月の家庭菜園。種まき・植え付け・収穫の目安を寒冷地・中間地・暖地別に解説。冬野菜の収穫と春に向けた準備。',
    sow: ['horenso', 'komatsuna', 'mizuna'], plant: [], harvest: ['daikon', 'hakusai', 'komatsuna', 'horenso', 'negi'],
    intro: '1月は冬野菜の収穫が中心で、中間地の埼玉では大根・白菜・小松菜・ほうれん草を順に取ります。種まきは本格的な春野菜より、ハウスや保温資材を使った早生葉物が中心です。寒さ対策と土の乾燥管理が今月のカギになります。',
    sowSec: climateBlock(
      '窓際・保温ハウスでトマト・ナス・ピーマンの種まき準備（2月本番が多い）。耐寒性の高い小松菜・水菜をポリトンネル内で試せます。',
      'ポリトンネルや不織布の下で小松菜・水菜・ほうれん草の追加まきが可能です。室内でトマト・ナス・ピーマンの種まき台を整え、2〜3月の本番に備えます。埼玉では下旬から玉ねぎのセット球植え付けも検討できます。',
      '小松菜・水菜・ほうれん草の直まきが可能。トマト・ナス・ピーマンは早めの種まきを開始。春キャベツ・レタスの苗植えも寒さが緩めば始められます。',
    ),
    plantSec: climateBlock(
      '露地の苗植えはほぼ行いません。玉ねぎのセット球は雪解け後が安全です。',
      '下旬〜2月にかけて玉ねぎのセット球を植え付けます。ポット苗のレタスは保温資材下なら試せます。詳しくは' + link('tamanegi', '玉ねぎ') + 'を参照してください。',
      'レタス・春キャベツの苗植え、玉ねぎセット球の植え付けが可能です。根を傷めないよう、暖かい午前中に作業します。',
    ),
    harvestSec: `今月が収穫適期の代表例です。\n\n${cropLinks(['daikon', 'hakusai', 'komatsuna', 'horenso', 'negi', 'ninjin'])}\n\n大根は凍害前に残り株を順次収穫し、白菜は外葉から必要分だけ摘み取ると長持ちします。`,
    workSec: `**防寒**：不織布・ポリトンネル・マルチで根元と葉を保護します。**水やり**：晴天続きの冬は土が乾きやすいので、午前中にたっぷり与えます。**追肥**：冬場の葉物は控えめに、液肥は10日に1回程度が目安です。**土作り**：収穫後の畑は堆肥を入れて寝かせ、春の[土作り](/howto/soil-preparation/)に備えます。**防虫**：ハウス内はカイガラムシの初期確認を。対策は[アブラムシ](/trouble/aphids/)を参照。`,
    regionSec: climateBlock(
      '積雪・凍結で露地作業は限られます。室内育苗と収穫・管理が中心。マルチの上に雪が載る場合は重くなるので注意。',
      '埼玉県のように霜はあるが積雪は少ない地域では、晴天の日に不織布を外して換気し、午前中に水やり・収穫を行います。2月に向けた種まき準備（培土・トレイ・ラベル）を進めましょう。',
      '寒さは緩み、種まきの幅が広がります。ただし急な寒波に備え、苗は段階的に外気に慣らします（[ハウス出し](/howto/winter-prep/)の考え方と同様）。',
    ),
    extra: `春に向けた[家庭菜園の始め方](/howto/getting-started/)で年間の流れを確認し、[プランター栽培](/howto/container-gardening/)なら場所選びから見直すのもおすすめです。`,
  },
  {
    file: 'calendar/02.md', month: 2,
    title: '2月の家庭菜園｜種まき・植え付け・収穫カレンダー',
    desc: '2月の種まき・植え付け・収穫。トマトの室内育苗、玉ねぎ植え付け、冬野菜の収穫を地域別に整理。',
    sow: ['tomato', 'nasu', 'piman', 'komatsuna', 'horenso'], plant: ['tamanegi'], harvest: ['daikon', 'hakusai', 'komatsuna', 'horenso'],
    intro: '2月は「冬野菜の収穫」と「夏野菜の種まき準備」が重なる時期です。中間地では玉ねぎのセット球植え付けと、室内でのトマト・ナス・ピーマンの育苗が本格的に始まります。',
    sowSec: climateBlock(
      '室内でトマト・ナス・ピーマンの種まき（生育はゆっくり、3月以降の追い種まきも検討）。ポリトンネル内で小松菜・ほうれん草。',
      'トマト・ナス・ピーマンを室内で種まき（埼玉では2月中旬〜下旬が目安）。小松菜・ほうれん草・水菜は露地またはポリトンネルで追加まき。' + link('tomato', 'トマト') + 'の育苗は[種と苗の選び方](/howto/seed-vs-seedling/)も参照。',
      'トマト・ナス・ピーマン・きゅうりの早生種を種まき。小松菜・レタス・春キャベツの直まき・苗植えも可能。',
    ),
    plantSec: climateBlock(
      '玉ねぎセット球は雪解け・土が乾いたタイミングで。露地の夏野菜苗はまだ早い。',
      '玉ねぎセット球の植え付け（深さ2cm程度、株間10cm）。ポリトンネル内ならレタスの苗も可。' + link('tamanegi', '玉ねぎ') + '参照。',
      '玉ねぎ・レタス・春キャベツの苗植え。早生トマトの苗は保温資材下で試せる地域も。',
    ),
    harvestSec: cropLinks(['daikon', 'hakusai', 'komatsuna', 'horenso', 'negi', 'ninjin']) + '\n\n収穫後はすぐに堆肥を入れ、春の[連作を考えた区画](/howto/crop-rotation/)に回します。',
    workSec: '**育苗管理**：室内は乾燥と徒長に注意。LED補光・通風で茎を太く育てます。**防寒**：晩霜前の不織布管理。**土作り**：春の畑起こし前に[堆肥](/howto/fertilizer-basics/)を準備。**防虫**：育苗トレイの根腐れ防止で過湿を避けます。',
    regionSec: climateBlock(
      '外作業は短時間。室内育苗の温度管理（15〜25℃）が重要。',
      '埼玉では晴れた日に畑の除草・土の状態確認。玉ねぎ植え付けは雨上がりを避け、午前中に。',
      '種まき窗口が広がるが、台風前の苗はまだ室内管理が安全。',
    ),
    extra: '[水やり](/howto/watering/)は冬から春にかけて量を徐々に増やします。',
  },
  {
    file: 'calendar/03.md', month: 3,
    title: '3月の家庭菜園｜種まき・植え付け・収穫カレンダー',
    desc: '3月の種まき・植え付け・収穫。ジャガイモ植え付け、エンドウ・スナップエンドウの種まき、夏野菜の育苗。',
    sow: ['tomato', 'nasu', 'piman', 'kyuri', 'edamame', 'komatsuna'], plant: ['jagaimo', 'tamanegi'],
    harvest: ['komatsuna', 'horenso', 'negi', 'ninjin'],
    intro: '3月は春の本番に入る月です。中間地ではジャガイモの植え付け、玉ねぎの仕上げ、室内での夏野菜育苗が同時進行します。昼と夜の温度差が大きいので、苗の外気馴らしも意識しましょう。',
    sowSec: climateBlock(
      'トマト・ナス・ピーマン・きゅうりの室内種まき。エンドウ類は融雪後の直まき。小松菜・ほうれん草はポリトンネルで。',
      'ジャガイモ植え付けと並行し、トマト・ナス・ピーマン・きゅうり・枝豆の種まき。小松菜・レタス・ニンジンの追加まき。' + link('jagaimo', 'ジャガイモ') + '参照。',
      '夏野菜の種まき本番。オクラ・とうもろこしも可能。レタス・春キャベツの直まき。',
    ),
    plantSec: climateBlock(
      'ジャガイモは土温10℃前後で。玉ねぎはまだ植え付け可。',
      'ジャガイモ（切り株の切り口を乾燥させてから）、玉ねぎセット球の追い植え。ポリトンネル内でレタス苗。',
      'ジャガイモ・玉ねぎ・レタス・春キャベツ。早生トマト苗は保温資材下で。',
    ),
    harvestSec: cropLinks(['komatsuna', 'horenso', 'negi', 'ninjin', 'retasu']) + '\n\n冬まきニンジンは根の確認をしながら試し掘りします。',
    workSec: '**畑起こし**：[土作り](/howto/soil-preparation/)で堆肥・元肥をすき込み。**育苗**：本葉2〜3枚で1本立て、徒長防止。**支柱準備**：[トマトの誘引](/howto/support-stakes/)用の支柱をそろえる。**防虫**：[防虫ネット](/howto/insect-net/)の準備。',
    regionSec: climateBlock(
      '雪解け待ちで作業日が限られる。ジャガイモは遅霜後が無難。',
      '埼玉では3月中旬以降、ジャガイモ植え付けが主流。晩霜に備え不織布を用意。',
      '早めの夏野菜植え付けが可能。ただし台風前の苗管理は慎重に。',
    ),
    extra: '[マルチング](/howto/mulching/)で地温と除草を管理します。',
  },
  {
    file: 'calendar/04.md', month: 4,
    title: '4月の家庭菜園｜種まき・植え付け・収穫カレンダー',
    desc: '4月の家庭菜園カレンダー。トマト・ナス・ピーマンの定植、種まき、春野菜の収穫を地域別に解説。',
    sow: ['kyuri', 'kabocha', 'okura', 'edamame', 'horenso'], plant: ['tomato', 'nasu', 'piman', 'jagaimo'],
    harvest: ['komatsuna', 'horenso', 'retasu', 'ninjin', 'negi'],
    intro: '4月は夏野菜の定植が始まる最重要期です。中間地ではトマト・ナス・ピーマンの苗植え、きゅうり・かぼちゃの種まき、春葉物の収穫が重なります。晩霜後のタイミングを逃さないことが成功のポイントです。',
    sowSec: climateBlock(
      'きゅうり・かぼちゃ・オクラは室内またはポット。直まきは5月以降が安全。',
      'きゅうり・かぼちゃ・オクラ・枝豆・とうもろこしの直まき。ほうれん草の春まき最終期。' + link('kyuri', 'きゅうり') + '・' + link('kabocha', 'かぼちゃ') + '参照。',
      '夏野菜の種まき本番。とうもろこし・おかず大根も可能。',
    ),
    plantSec: climateBlock(
      'トマト・ナス・ピーマンは5月定植が多い。ジャガイモは4月植え付け可。',
      '晩霜明け（埼玉では4月中旬以降）にトマト・ナス・ピーマンを定植。' + link('tomato', 'トマト') + 'は[支柱](/howto/support-stakes/)を同時設置。ジャガイモ植え付けも可能。',
      'トマト・ナス・ピーマン・早生きゅうりの定植。スイートポテト苗も。',
    ),
    harvestSec: cropLinks(['komatsuna', 'horenso', 'retasu', 'ninjin', 'negi']) + '\n\n春レタスは結球前後で収穫適期。次の区画に夏野菜を計画します。',
    workSec: '**定植**：午前中・曇天が理想。マルチ＋防虫ネットで初期管理。**追肥**：定植2週間後に1次目。**整枝**：[剪定の基本](/howto/pruning-basics/)をトマトに適用。**水やり**：[こまめな管理](/howto/watering/)で活着を促す。',
    regionSec: climateBlock(
      '定植は5月へ。4月は育苗・畑準備・春野菜収穫中心。',
      '4月20日前後まで晩霜の可能性。苗はハウスで外気馴らし後、定植。',
      '早定植可能だが、五月晴れの急な高温に備え遮光資材を。',
    ),
    extra: '[コンパニオンプランツ](/howto/companion-planting/)でマリーゴールド等を併植するのも有効です。',
  },
  {
    file: 'calendar/05.md', month: 5,
    title: '5月の家庭菜園｜種まき・植え付け・収穫カレンダー',
    desc: '5月の種まき・植え付け・収穫。夏野菜定植本番、きゅうり・かぼちゃ、ジャガイモの管理。',
    sow: ['kyuri', 'kabocha', 'okura', 'edamame'], plant: ['tomato', 'nasu', 'piman', 'kyuri'],
    harvest: ['retasu', 'komatsuna', 'jagaimo', 'negi'],
    intro: '5月は夏野菜の定植・管理が本番です。中間地ではトマト・ナス・ピーマン・きゅうりの仕上げ定植、オクラ・とうもろこしの種まき、ジャガイモの土寄せと追肥が中心になります。',
    sowSec: climateBlock(
      'きゅうり・かぼちゃ・オクラはポット育苗か5月下旬直まき。',
      'きゅうり・かぼちゃ・オクラ・枝豆・とうもろこしの直まき。秋用のおかず大根も試せます。',
      '夏野菜の追加まき。秋季コマツナの早まきも暖地では可能。',
    ),
    plantSec: climateBlock(
      'トマト・ナス・ピーマン・きゅうりの定植（5月中旬以降）。',
      '定植の最終期。遅れると収穫がずれ込むため、5月上旬までに完了が理想。' + link('nasu', 'ナス') + '・' + link('piman', 'ピーマン') + '参照。',
      'スイートポテト苗・遅生トマトも定植。雨の日は避けて植え付け。',
    ),
    harvestSec: cropLinks(['retasu', 'komatsuna', 'jagaimo', 'negi', 'ninjin']) + '\n\n新ジャガイモは茎葉が枯れ始めた株から順次。',
    workSec: '**追肥**：トマト・ナス・きゅうりに1〜2回目。**誘引・整枝**：トマトの脇芽かき、ナスの3本仕立て。**防虫**：アブラムシ・ハダニの初期発見。**土寄せ**：ジャガイモの2回目。',
    regionSec: climateBlock(
      '5月下旬まで霜リスク。定植は計画的に。',
      '埼玉では5月前半で夏野菜定植完了。梅雨前の仕上げ作業を優先。',
      '高温・乾燥に注意。 mulch で保水。',
    ),
    extra: 'トラブル時は[アブラムシ](/trouble/aphids/)を確認してください。',
  },
  {
    file: 'calendar/06.md', month: 6,
    title: '6月の家庭菜園｜種まき・植え付け・収穫カレンダー',
    desc: '6月の家庭菜園。梅雨の管理、夏野菜の追肥、秋野菜の種まき準備、ジャガイモ収穫。',
    sow: ['komatsuna', 'hakusai', 'daikon', 'horenso'], plant: ['kyuri'],
    harvest: ['jagaimo', 'tomato', 'kyuri', 'negi', 'retasu'],
    intro: '6月は梅雨入りし、湿害と病害に注意が必要な時期です。中間地では夏野菜の初期収穫が始まり、ジャガイモの収穫、秋野菜の種まき準備が同時に進みます。',
    sowSec: climateBlock(
      '秋コマツナ・白菜は7月本番。6月は育苗準備。',
      '下旬から秋用コマツナ・水菜・おかず大根の試しまき（暑さ対策必須）。' + link('komatsuna', '小松菜') + '参照。',
      '秋野菜の早まき。台風・高温期は遮光ネット必須。',
    ),
    plantSec: climateBlock(
      'きゅうりの遅れ補植はポット苗で。',
      'きゅうり・オクラの追い植え。スイートポテト苗は6月上旬まで。',
      '遅生きゅうり・オクラの定植。雨後の植え付けは根腐れ注意。',
    ),
    harvestSec: cropLinks(['jagaimo', 'tomato', 'kyuri', 'negi', 'retasu']) + '\n\nトマトは初収穫のタイミングで追肥を計画します。',
    workSec: '**排水**：梅雨前に畝を高く。**病害**：葉の病斑は早めに除去。**追肥**：結果期トマト・ナスに重点。**防虫ネット**：害虫ピーク前に点検。**収穫**：早朝がベスト。',
    regionSec: climateBlock(
      '梅雨期間が短いが湿害は同等に注意。',
      '埼玉の梅雨は6月中旬〜7月上旬。晴れ間に追肥・整枝を集中。',
      '梅雨明けが早い地域は7月の秋まき準備を前倒し。',
    ),
    extra: '[水やり](/howto/watering/)は過湿より排水を優先します。',
  },
  {
    file: 'calendar/07.md', month: 7,
    title: '7月の家庭菜園｜種まき・植え付け・収穫カレンダー',
    desc: '7月の種まき・植え付け・収穫。夏野菜の収穫ピーク、秋野菜の種まき、暑さ・害虫対策。',
    sow: ['komatsuna', 'hakusai', 'daikon', 'horenso', 'mizuna'], plant: [],
    harvest: ['tomato', 'kyuri', 'nasu', 'piman', 'edamame', 'okura'],
    intro: '7月は夏野菜の収穫が最盛期で、同時に秋・冬野菜の種まきも始まります。中間地ではトマト・きゅうり・ナス・ピーマン・枝豆の収穫と、小松菜・白菜・大根の秋まきが重なります。高温・多湿・害虫の三点セットに備えましょう。',
    sowSec: climateBlock(
      '秋野菜は7月下旬〜8月。7月前半は夏野菜管理優先。',
      '秋用コマツナ・水菜・白菜・大根・ほうれん草を遮光ネット下で種まき。' + link('hakusai', '白菜') + '・' + link('daikon', '大根') + '参照。',
      '秋野菜の本番。早生白菜・大根を優先。夕方の種まきが発芽しやすい。',
    ),
    plantSec: climateBlock(
      '露地の新規定植はほぼなし。きゅうりの追い植えはポット苗のみ。',
      '遅生きゅうり・オクラの追い植えは可能だが、収穫期は短くなる。',
      '遅生夏野菜の追い植え。秋トマトは7月定植で試せる地域も。',
    ),
    harvestSec: cropLinks(['tomato', 'kyuri', 'nasu', 'piman', 'edamame', 'okura', 'kabocha']) + '\n\nかぼちゃは茎が枯れ始めたら収穫適期を確認します。',
    workSec: '**追肥**：トマト・きゅうり・ナスに定期的に。**整枝**：トマトの下葉取り、ナスの古い実除去。**防虫**：防虫ネットの穴修繕、ハダニ・ヨトウムシの巡回。**秋まき**：発芽後の水やりは霧吹き程度に。**収穫**：連続収穫で次の実を促す。',
    regionSec: climateBlock(
      '夏期間が短い分、秋まきは8月に集中する地域も。',
      '埼玉では7月中旬以降、朝夕の作業が現実的。昼間の種まきは夕方以降に。',
      '台風・高温期。苗の倒伏防止と排水を最優先。',
    ),
    extra: '[防虫ネット](/howto/insect-net/)の設置状態を週1回確認しましょう。',
  },
  {
    file: 'calendar/08.md', month: 8,
    title: '8月の家庭菜園｜種まき・植え付け・収穫カレンダー',
    desc: '8月の家庭菜園。秋野菜の種まき本番、夏野菜収穫、暑さ対策と土の再生。',
    sow: ['hakusai', 'daikon', 'komatsuna', 'horenso', 'mizuna'], plant: [],
    harvest: ['tomato', 'nasu', 'piman', 'kyuri', 'okura', 'edamame', 'kabocha'],
    intro: '8月は秋・冬野菜の種まきが本番で、夏野菜の収穫も続きます。中間地では白菜・大根・小松菜・ほうれん草のまき時期が重なり、暑さ対策（遮光・発芽後の水やり）が成否を分けます。',
    sowSec: climateBlock(
      '8月中旬以降、秋コマツナ・白菜。大根は9月が主流。',
      '白菜・大根・小松菜・水菜・ほうれん草・ニンジン（秋）を遮光ネット下で。' + link('hakusai', '白菜') + '参照。',
      '秋野菜の種まき最盛期。早生・晩生を分散させてリスク分散。',
    ),
    plantSec: climateBlock(
      '新規苗植えは限定的。白菜のポット苗は9月植え付け準備。',
      '秋用白菜・ブロッコリーのポット苗は9月定植に向けて育成。',
      '秋トマト・秋ナスの苗植え（暖地）。',
    ),
    harvestSec: cropLinks(['tomato', 'nasu', 'piman', 'kyuri', 'okura', 'edamame', 'kabocha', 'satoimo']) + '\n\n里芋は葉が黄変したら試し掘りします。',
    workSec: '**秋まき管理**：発芽まで土を乾燥させない（霧吹き・不織布）。**夏野菜**：水分・追肥を継続。**土の再生**：夏野菜終了区画に堆肥。**防虫**：コナガ・ヨトウムシに注意。**収穫**：トマトは完熟前後で用途に合わせて。',
    regionSec: climateBlock(
      '8月後半から秋まき。短期間で計画を立てる。',
      '埼玉では8月上旬〜中旬が白菜・大根まきのピーク。夕方作業推奨。',
      '台風・猛暑。遮光資材と排水を徹底。',
    ),
    extra: '終了した夏野菜区画は[連作障害](/howto/crop-rotation/)を考えて秋野菜に回します。',
  },
  {
    file: 'calendar/09.md', month: 9,
    title: '9月の家庭菜園｜種まき・植え付け・収穫カレンダー',
    desc: '9月の種まき・植え付け・収穫。白菜の定植、秋野菜管理、夏野菜の終盤収穫。',
    sow: ['komatsuna', 'horenso', 'daikon', 'mizuna'], plant: ['hakusai'],
    harvest: ['tomato', 'satoimo', 'kabocha', 'okura', 'edamame'],
    intro: '9月は秋野菜の定植と管理、夏野菜の終盤収穫が重なる月です。中間地では白菜の苗植え、小松菜・大根・ほうれん草の追加まき、里芋・かぼちゃの収穫が中心になります。',
    sowSec: climateBlock(
      '9月中旬以降、冬向けコマツナ・ほうれん草。大根は最終期。',
      '小松菜・水菜・ほうれん草・大根（晩生）・ニンジンの追加まき。' + link('komatsuna', '小松菜') + '参照。',
      '冬野菜の追加まき。レタス・春キャベツも可能。',
    ),
    plantSec: climateBlock(
      '白菜の苗植えは9月下旬〜10月。',
      '白菜・ブロッコリーの苗植え（株間50cm以上）。' + link('hakusai', '白菜') + '参照。',
      '白菜・ブロッコリー・レタスの定植本番。',
    ),
    harvestSec: cropLinks(['tomato', 'satoimo', 'kabocha', 'okura', 'edamame', 'kyuri', 'nasu']) + '\n\n夏野菜は霜前まで収穫を続けられるものもあります。',
    workSec: '**白菜管理**：外葉の病害チェック、結球前の追肥。**防虫**：アブラムシ・ヨトウムシ。**夏野菜片付け**：枯れた株は早めに撤去。**冬準備**：[冬越し準備](/howto/winter-prep/)の計画開始。**里芋・かぼちゃ**：収穫後の保存場所を確保。',
    regionSec: climateBlock(
      '初霜前に夏野菜を片付け。秋まきは9月限り。',
      '埼玉では9月中旬以降、朝夕の冷え込みに注意。白菜定植は午前中に。',
      '台風シーズン。苗の倒伏・水害に備える。',
    ),
    extra: '[マルチング](/howto/mulching/)で秋から冬にかけて地温を保ちます。',
  },
  {
    file: 'calendar/10.md', month: 10,
    title: '10月の家庭菜園｜種まき・植え付け・収穫カレンダー',
    desc: '10月の家庭菜園。冬野菜の管理、大根・白菜の生育、ニンニク・エンドウの種まき。',
    sow: ['komatsuna', 'horenso', 'mizuna'], plant: ['hakusai'],
    harvest: ['satoimo', 'kabocha', 'daikon', 'hakusai', 'tomato'],
    intro: '10月は冬野菜の管理が本番で、夏野菜の片付けと来年に向けた種まきも始まります。中間地では大根・白菜の生育管理、里芋・かぼちゃの収穫、ニンニク・エンドウの種まきが中心です。',
    sowSec: climateBlock(
      '10月中旬以降、ニンニク・ソラマメ（エンドウ）。コマツナの最終まき。',
      'ニンニク・エンドウ類・小松菜・ほうれん草の追加まき。' + link('negi', '長ネギ') + 'の分株も可能。',
      'ニンニク・エンドウ・小松菜・レタス。春キャベツの苗植えも。',
    ),
    plantSec: climateBlock(
      '白菜の定植最終期（10月上旬まで）。',
      '白菜の追い植え、長ネギの分株植え付け。',
      '春キャベツ・レタスの苗植え。',
    ),
    harvestSec: cropLinks(['satoimo', 'kabocha', 'daikon', 'hakusai', 'tomato', 'okura']) + '\n\n大根・白菜は外葉から順次利用できます。',
    workSec: '**追肥**：白菜・大根に1〜2回。**防寒準備**：不織布・ポリトンネルの準備。**防虫**：白菜の青虫（手取り・防虫ネット継続）。**片付け**：夏野菜の根を抜き[連作計画](/howto/crop-rotation/)を更新。**収穫**：かぼちゃは完熟後、日陰で2週間後熟。',
    regionSec: climateBlock(
      '初霜前後で作業日が減る。防寒資材を早めに。',
      '埼玉では10月中旬以降、夜間10℃以下。小松菜・ほうれん草に不織布。',
      '冬野菜の生育が早い。夏野菜は10月上旬で終了が多い。',
    ),
    extra: '[冬越し準備](/howto/winter-prep/)で11月に備えましょう。',
  },
  {
    file: 'calendar/11.md', month: 11,
    title: '11月の家庭菜園｜種まき・植え付け・収穫カレンダー',
    desc: '11月の種まき・植え付け・収穫。冬野菜の防寒、大根・白菜の収穫、畑の片付け。',
    sow: ['komatsuna', 'horenso'], plant: [],
    harvest: ['daikon', 'hakusai', 'komatsuna', 'horenso', 'negi', 'ninjin'],
    intro: '11月は冬野菜の収穫と防寒が中心です。中間地では大根・白菜・小松菜・ほうれん草の収穫が本格化し、露地の新規種まきはほぼ終了。来年の土作りに向けた片付けも進めます。',
    sowSec: climateBlock(
      '露地の種まきは終了。ニンニクは植え付け済みなら管理のみ。',
      'ポリトンネル内なら小松菜・ほうれん草の最終追加まきが可能。',
      '暖地では小松菜・ほうれん草・ニンジンの追加まき可。',
    ),
    plantSec: climateBlock(
      '新規定植はほぼなし。',
      '長ネギの土寄せ、白菜の外葉整理。',
      '暖地ではレタス・春キャベツの苗植え。',
    ),
    harvestSec: cropLinks(['daikon', 'hakusai', 'komatsuna', 'horenso', 'negi', 'ninjin']) + '\n\n大根は凍害前に残り株を計画的に収穫します。',
    workSec: '**防寒**：不織布・ポリトンネル・マルチで根元保護。**水やり**：晴天時は乾燥に注意。**追肥**：控えめに液肥。**片付け**：枯れた夏野菜・落ち葉を堆肥化。**計画**：来年の[種と苗](/howto/seed-vs-seedling/)の発注リスト作成。',
    regionSec: climateBlock(
      '積雪前に収穫・防寒を完了。作業時間帯は短い。',
      '埼玉では11月中旬以降、霜が本格化。午前中の作業が基本。',
      '冬野菜の収穫期が長い。露地栽培の幅が広い。',
    ),
    extra: '収穫記録は[栽培ログ](/log/)に残すと来年の計画に役立ちます。',
  },
  {
    file: 'calendar/12.md', month: 12,
    title: '12月の家庭菜園｜種まき・植え付け・収穫カレンダー',
    desc: '12月の家庭菜園。冬野菜の収穫、防寒管理、来年に向けた準備と室内育苗。',
    sow: ['komatsuna', 'horenso'], plant: [],
    harvest: ['daikon', 'hakusai', 'komatsuna', 'horenso', 'negi', 'ninjin'],
    intro: '12月は冬野菜の収穫と防寒管理が中心で、同時に来年の計画を立てる時期です。中間地では大根・白菜・小松菜・ほうれん草を収穫しながら、1月以降の種まきに備えて培土やトレイを準備します。',
    sowSec: climateBlock(
      '露地種まきは停止。1月の室内育苗計画を立てる。',
      'ポリトンネル内で小松菜・ほうれん草の試しまき。1月に向けトマト等の種を選定。',
      '小松菜・ほうれん草・水菜の追加まき。早生トマトの室内種まき準備。',
    ),
    plantSec: climateBlock(
      '露地定植なし。',
      '長ネギの土寄せ、白菜の収穫管理。',
      '暖地ではレタス・玉ねぎセット球の追い植え。',
    ),
    harvestSec: cropLinks(['daikon', 'hakusai', 'komatsuna', 'horenso', 'negi', 'ninjin']) + '\n\n凍害の恐れがある前に、必要分をまとめて収穫・保存も検討します。',
    workSec: '**防寒**：降雪・強風後の資材点検。**水やり**：土乾き注意、凍結時は避ける。**室内準備**：育苗ラック・LED・培土の点検。**道具**：[スターターキット](/tools/starter-kit/)の補充。**計画**：[年間カレンダー](/calendar/)を見直し、来年の区画を決める。',
    regionSec: climateBlock(
      '外作業は最小限。収穫と資材管理が中心。',
      '埼玉では冬至前後、最も寒い時期。午前中の短時間作業で。',
      '比較的温和。冬野菜の追加まき・早期種まき準備が可能。',
    ),
    extra: '[家庭菜園の始め方](/howto/getting-started/)で来年の全体像を整理しましょう。',
  },
];

const stats = [];
for (const m of calendar) {
  const body = fm({
    title: m.title, description: m.desc, datePublished: PUB, dateModified: DATE,
    month: m.month, sowCrops: m.sow, plantCrops: m.plant, harvestCrops: m.harvest, tags: [], pr: false,
  }) + m.intro + '\n\n## 今月まく種（寒冷地／中間地／暖地）\n\n' + m.sowSec +
    '\n\n## 今月植える苗\n\n' + m.plantSec +
    '\n\n## 今月収穫できる野菜\n\n' + m.harvestSec +
    '\n\n## 今月の作業（追肥・防寒・防虫など）\n\n' + m.workSec +
    '\n\n## 地域別の注意点\n\n' + m.regionSec +
    '\n\n## 関連ガイド\n\n' + cropLinks([...new Set([...m.sow, ...m.plant, ...m.harvest])]) +
    '\n\n' + m.extra;
  stats.push(write(m.file, body));
}

console.log('Generated', stats.length, 'calendar files (partial)');
stats.forEach((s) => console.log(`  ${s.file}: ${s.chars} chars`));

// --- Howto articles ---
const howtos = [
  {
    id: 'soil-preparation',
    title: '土作りの基本｜家庭菜園で最初に覚える土づくり',
    desc: '家庭菜園の土作りを寒冷地・中間地・暖地別の時期とともに解説。堆肥・元肥・pH調整の基本手順。',
    tags: ['土作り', '堆肥', '元肥'],
    related: ['fertilizer-basics', 'container-gardening', 'crop-rotation'],
    faq: [
      { q: '土作りはいつ行えばよいですか？', a: '中間地では春（3〜4月）と秋（10〜11月）が基本です。夏野菜終了後の区画は、秋に堆肥を入れて翌春に使うと効率的です。' },
      { q: '市販の土だけで大丈夫ですか？', a: 'プランターなら培養土のみでも始められますが、2年目以降は堆肥や元肥の補給が必要です。畑では土壌改良が欠かせません。' },
    ],
    body: `土作りは家庭菜園の成否を左右する最初の工程です。埼玉県のような中間地では、春の植え付け2週間前までに堆肥と元肥をすき込み、水はけと保肥力のバランスを整えます。答えから言うと、**「有機物を足し、深さ30cm程度まで均す」**のが基本です。

## 土作りの目的

野菜は根から養分と水を吸います。硬く酸っぱい土、水だけが残る粘土、すぐ乾く砂質土では、どれも根が育ちにくくなります。土作りでは次の3点を同時に改善します。

1. **物理性**：掘り返して空気を入れ、根が伸びやすくする
2. **化学性**：pH（酸性・アルカリ性）と養分バランスを整える
3. **生物性**：ミミズや微生物が活動できる環境をつくる

## 基本手順（畑・プランター共通の考え方）

### 1. 前作物の片付けと除草

枯れた株・雑草・根を取り除きます。病気に侵された葉は燃却か市町村の指定方法で処理し、堆肥に混ぜない方が安全です。

### 2. 堆肥・腐葉土の投入

畑では1㎡あたり堆肥2〜3kg、腐葉土1〜2kgが目安です。プランターは培養土の3分の1量を堆肥で置き換えるイメージ。詳しくは[肥料の基本](/howto/fertilizer-basics/)を参照してください。

### 3. 元肥（化学肥料）の混込

堆肥だけでは不足しやすい窒素・リン酸・カリを、パッケージ表示に従い少量混ぜます。過剰は根焼けの原因になるため、「少なめから」が鉄則です。

### 4. すき込みと均し

スコップやフォークで深さ20〜30cmまで均一に混ぜ、石・根を除去します。畝を立てる場合は高さ15〜20cm、幅60cm程度が扱いやすいです。

### 5. 2週間寝かせる

急いで植え付ける場合も、最低3〜7日は土と肥料をなじませます。植え付け直前に軽く表面を整えればOKです。

## 地域別の時期

${climateBlock(
  '解凍後（4〜5月）が土作りの開始。短い夏に備え、秋収穫後の改良も重要。',
  '春（3〜4月）と秋（10月）の2回が理想。埼玉では梅雨前の仕上げで夏野菜の活着を助けます。',
  '夏の高温期は土作り作業がきついため、9〜10月の秋改良を中心に。冬も作業可能な地域は多い。',
)}

## プランターでの土作り

[プランター栽培](/howto/container-gardening/)では、2年目以降「培養土の量を3分の1落として堆肥・元肥で補う」方法が一般的です。底に軽石・鉢底石を敷き、排水穴を確認してください。

## pH（酸性・アルカリ性）の目安

多くの野菜はpH6.0〜6.5（弱酸性）を好みます。石灰を少量加えると酸性土を中和できますが、量は土壌診断やパッケージ表示に従い、一度に大量投入しないでください。

## よくある失敗

- **堆肥未完成の生堆肥を多量投入**：発酵熱で根を傷める
- **元肥の過剰**：苗が枯れる
- **湿った土の深耕**：土壌構造を壊す。晴れた日に作業を

## 関連ガイド

- [肥料の基本](/howto/fertilizer-basics/)
- [連作障害と輪作](/howto/crop-rotation/)
- [プランター栽培](/howto/container-gardening/)
- [家庭菜園の始め方](/howto/getting-started/)
- 野菜別：[トマト](/yasai/tomato/)・[大根](/yasai/daikon/)・[小松菜](/yasai/komatsuna/)`,
  },
  {
    id: 'container-gardening',
    title: 'プランター栽培の基本｜狭い場所でも始める家庭菜園',
    desc: 'ベランダ・庭のプランター栽培。サイズ選び、土、水やり、適した野菜を中間地の実例とともに解説。',
    tags: ['プランター', 'ベランダ', '狭い庭'],
    related: ['soil-preparation', 'watering', 'fertilizer-basics'],
    faq: [
      { q: '初心者におすすめのプランター深さは？', a: '深さ30cm以上・幅60cm以上が扱いやすいです。トマト・ナスは45cm以上あると根が安定します。' },
      { q: '何鉢から始めるのがよいですか？', a: '最初は3〜5鉢に絞り、小松菜・レタス・トマトミニなど失敗しにくいものから始めるのがおすすめです。' },
    ],
    body: `プランター栽培は、庭が狭くてもベランダがあれば家庭菜園を始められます。答えとして、**深さ30cm以上の容器・良質な培養土・日当たり6時間以上**の3点を満たせば、トマトから葉物まで幅広く育てられます。埼玉県（中間地）では南向きベランダで夏野菜、半日陰で小松菜・ほうれん草が向きます。

## プランターを選ぶ

| 用途 | 目安サイズ |
|------|-----------|
| 葉物（小松菜・レタス） | 深さ20cm・幅30cm |
| トマト・ナス・ピーマン | 深さ45cm・幅45cm以上 |
| きゅうり | 深さ45cm・幅60cm（つる管理必要） |

容量は大きいほど土の乾燥・温度変化に強く、管理が楽です。[スターターキット](/tools/starter-kit/)で道具をそろえるのも一案です。

## 場所選び

- **南向き**：トマト・ナス・ピーマン・きゅうり
- **東向き・半日陰**：小松菜・ほうれん草・レタス
- **風通し**：病気予防に重要。壁際は蒸れに注意

## 土の準備

新規は培養土のみでも開始可能。2年目以降は[土作り](/howto/soil-preparation/)と同様、堆肥と元肥で補充します。底石・軽石を5cmほど敷き、排水穴をテラコッタや脚で底上げすると root rot を防げます。

## 水やり

プランターは乾きやすいです。[水やりの基本](/howto/watering/)に従い、土表面が乾いたらたっぷり与えます。夏は1日2回必要な場合も。受け皿の水は overnight 放置せず、根腐れ防止のため捨てます。

## 追肥

液体肥料を10〜14日に1回、袋表示の半量から開始。トマト・ナスは結果期に増やします。[肥料の基本](/howto/fertilizer-basics/)参照。

## プランター向きの野菜

- **易しい**：[小松菜](/yasai/komatsuna/)・[レタス](/yasai/retasu/)・[長ネギ](/yasai/negi/)
- **普通**：[トマト](/yasai/tomato/)（ミニトマト）・[ナス](/yasai/nasu/)・[ピーマン](/yasai/piman/)
- **やや難しい**：[きゅうり](/yasai/kyuri/)（つる・水要求大）

## 地域別の注意

${climateBlock(
  '冬は搬入・防寒必須。外置きは11〜3月は厳しい。',
  '埼玉では真冬も外置き可能な葉物あり。ただし霜よけ不織布推奨。',
  '夏の高温・乾燥。遮光ネットとこまめな水やりが必須。',
)}

## 関連ガイド

- [土作り](/howto/soil-preparation/)・[水やり](/howto/watering/)・[防虫ネット](/howto/insect-net/)
- [年間カレンダー](/calendar/)・[栽培ログ](/log/)`,
  },
];

for (const h of howtos) {
  const body = fm({
    title: h.title, description: h.desc, datePublished: PUB, dateModified: DATE,
    faq: h.faq.map((f) => ({ question: f.q, answer: f.a })), tags: h.tags, related: h.related, pr: false,
  }) + h.body;
  stats.push(write(`howto/${h.id}.md`, body));
}

console.log('\nTotal files:', stats.length);
stats.forEach((s) => console.log(`  ${s.file}: ${s.chars} chars`));
