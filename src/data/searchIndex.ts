import type { SearchCatalogEntry } from '../types/content';
import { CHAPTERS_META } from './chaptersMeta';

function buildManualEntries(): SearchCatalogEntry[] {
  const entries: SearchCatalogEntry[] = [];
  for (const ch of CHAPTERS_META) {
    for (const item of ch.toc.manualItems) {
      entries.push({
        id: item.id,
        chapterId: ch.id,
        chapterLabel: ch.numberLabel,
        chapterShortTitle: ch.shortTitle ?? ch.title,
        badgeBgClass: ch.badgeBgClass,
        numberLabel: item.shortLabel,
        title: item.label,
        kind: 'manual',
        tags: ['解法マニュアル'],
        keywords: [ch.title, item.label, item.shortLabel, '流体力学'],
        isReviewable: false,
      });
    }
  }
  return entries;
}

/**
 * 全章横断インクリメンタル検索 ＆ 復習リスト用カタログ
 */
export const SEARCH_CATALOG: SearchCatalogEntry[] = [
  ...buildManualEntries(),
  // 第1章
  {
    id: 'q1-1',
    chapterId: 'ch1',
    chapterLabel: '第1章',
    chapterShortTitle: '性質・静止流体',
    badgeBgClass: 'bg-sky-700',
    numberLabel: '問1-1',
    title: '斜面を滑る平板の終端速度（ニュートンの粘性法則）',
    kind: 'problem',
    tags: ['粘性', '斜面滑走'],
    keywords: ['粘性係数', '動粘性係数', 'ニュートンの粘性法則', 'せん断応力', '終端速度', '油膜'],
    isReviewable: true,
  },
  {
    id: 'q1-2',
    chapterId: 'ch1',
    chapterLabel: '第1章',
    chapterShortTitle: '性質・静止流体',
    badgeBgClass: 'bg-sky-700',
    numberLabel: '問1-2',
    title: '傾斜マノメータの差圧導出（2021年 定期試験 [1]）',
    kind: 'problem',
    tags: ['静水圧', '定期試験'],
    keywords: ['傾斜マノメータ', 'U字管', '差圧', '静水圧', 'パスカル'],
    isReviewable: true,
  },
  {
    id: 'q1-3',
    chapterId: 'ch1',
    chapterLabel: '第1章',
    chapterShortTitle: '性質・静止流体',
    badgeBgClass: 'bg-sky-700',
    numberLabel: '問1-3',
    title: '長方形水門の全水圧と圧力中心・固定力',
    kind: 'problem',
    tags: ['静水圧', '水門'],
    keywords: ['水門', '全水圧', '圧力中心', '図心', '断面二次モーメント'],
    isReviewable: true,
  },
  {
    id: 'q1-4',
    chapterId: 'ch1',
    chapterLabel: '第1章',
    chapterShortTitle: '性質・静止流体',
    badgeBgClass: 'bg-sky-700',
    numberLabel: '問1-4',
    title: '死海に浮かぶ氷山（浮力と水面上の体積）',
    kind: 'problem',
    tags: ['浮力', '演習頻出'],
    keywords: ['浮力', '氷山', '死海', '比重', 'アルキメデス'],
    isReviewable: true,
  },
  {
    id: 'q1-5',
    chapterId: 'ch1',
    chapterLabel: '第1章',
    chapterShortTitle: '性質・静止流体',
    badgeBgClass: 'bg-sky-700',
    numberLabel: '問1-5',
    title: 'ガラス管のメニスカス上昇と最小管径（教科書P.25 ex6）',
    kind: 'problem',
    tags: ['表面張力', 'メニスカス'],
    keywords: ['メニスカス', '表面張力', 'ラプラス', '毛細管', 'ガラス管'],
    isReviewable: true,
  },
  // 第2章
  {
    id: 'q2-1',
    chapterId: 'ch2',
    chapterLabel: '第2章',
    chapterShortTitle: '連続・ベルヌーイ',
    badgeBgClass: 'bg-blue-700',
    numberLabel: '問2-1',
    title: 'ピトー静圧管＋マノメータによる流速測定（定期試験 問2）',
    kind: 'problem',
    tags: ['ピトー管', '定期試験 問2'],
    keywords: ['ピトー管', '総圧孔', '静圧孔', 'よどみ点', 'ベルヌーイ', '流速'],
    isReviewable: true,
  },
  {
    id: 'q2-2',
    chapterId: 'ch2',
    chapterLabel: '第2章',
    chapterShortTitle: '連続・ベルヌーイ',
    badgeBgClass: 'bg-blue-700',
    numberLabel: '問2-2',
    title: '水平ベンチュリ管＋水銀U字管マノメータの流量',
    kind: 'problem',
    tags: ['ベンチュリ管', '定期試験 問4'],
    keywords: ['ベンチュリ管', '水平', '絞り管', '水銀', '流量', 'ベルヌーイ'],
    isReviewable: true,
  },
  {
    id: 'q2-3',
    chapterId: 'ch2',
    chapterLabel: '第2章',
    chapterShortTitle: '連続・ベルヌーイ',
    badgeBgClass: 'bg-blue-700',
    numberLabel: '問2-3',
    title: '鉛直ベンチュリ管＋水銀U字管の流量（2022定期試験）',
    kind: 'problem',
    tags: ['鉛直ベンチュリ', '最頻出'],
    keywords: ['鉛直ベンチュリ管', 'ベンチュリ', '高低差相殺', '水銀', '定期試験'],
    isReviewable: true,
  },
  {
    id: 'q2-4',
    chapterId: 'ch2',
    chapterLabel: '第2章',
    chapterShortTitle: '連続・ベルヌーイ',
    badgeBgClass: 'bg-blue-700',
    numberLabel: '問2-4',
    title: '流線の方程式と非定常流れの流線・流跡線・流脈線',
    kind: 'problem',
    tags: ['流線方程式', '非定常'],
    keywords: ['流線', '流跡線', '流脈線', 'dx/u=dy/v', '同心円'],
    isReviewable: true,
  },
  // 第3章
  {
    id: 'q3-1',
    chapterId: 'ch3',
    chapterLabel: '第3章',
    chapterShortTitle: '運動量・揚抗力',
    badgeBgClass: 'bg-indigo-700',
    numberLabel: '問3-1',
    title: '噴流の衝突力（垂直平板・半球・円錐容器・曲板）',
    kind: 'problem',
    tags: ['噴流衝突', '定期試験 問3'],
    keywords: ['噴流', '半球', '円錐', '傾斜平板', '運動量保存則', '反作用'],
    isReviewable: true,
  },
  {
    id: 'q3-2',
    chapterId: 'ch3',
    chapterLabel: '第3章',
    chapterShortTitle: '運動量・揚抗力',
    badgeBgClass: 'bg-indigo-700',
    numberLabel: '問3-2',
    title: '水平曲がり管（ベンド管）に働く力の導出と数値計算',
    kind: 'problem',
    tags: ['曲がり管', 'ベンド管'],
    keywords: ['曲がり管', 'ベンド管', '検査体積', '運動量', 'ゲージ圧'],
    isReviewable: true,
  },
  {
    id: 'q3-3',
    chapterId: 'ch3',
    chapterLabel: '第3章',
    chapterShortTitle: '運動量・揚抗力',
    badgeBgClass: 'bg-indigo-700',
    numberLabel: '問3-3',
    title: '円柱後流の速度欠損分布から求める抗力',
    kind: 'problem',
    tags: ['後流抗力', '検査体積'],
    keywords: ['円柱後流', '速度欠損', '抗力', '検査体積', '2/3'],
    isReviewable: true,
  },
  {
    id: 'q3-4',
    chapterId: 'ch3',
    chapterLabel: '第3章',
    chapterShortTitle: '運動量・揚抗力',
    badgeBgClass: 'bg-indigo-700',
    numberLabel: '問3-4',
    title: '回転スプリンクラーのトルクと回転数（角運動量）',
    kind: 'problem',
    tags: ['角運動量', 'スプリンクラー'],
    keywords: ['スプリンクラー', '角運動量', 'トルク', 'rpm', '相対速度'],
    isReviewable: true,
  },
  // 第4章
  {
    id: 'q4-1',
    chapterId: 'ch4',
    chapterLabel: '第4章',
    chapterShortTitle: '相似則・管路損失',
    badgeBgClass: 'bg-teal-700',
    numberLabel: '問4-1',
    title: 'レイノルズの相似則（2022年 定期試験 [1]）',
    kind: 'problem',
    tags: ['相似則', '定期試験 問1'],
    keywords: ['レイノルズ数', 'レイノルズの相似則', '模型実験', '水路', '風洞', '動粘性係数'],
    isReviewable: true,
  },
  {
    id: 'q4-2',
    chapterId: 'ch4',
    chapterLabel: '第4章',
    chapterShortTitle: '相似則・管路損失',
    badgeBgClass: 'bg-teal-700',
    numberLabel: '問4-2',
    title: 'バッキンガムのπ定理と円管内ポアズイユ流れの導出',
    kind: 'problem',
    tags: ['π定理', 'ポアズイユ流れ'],
    keywords: ['バッキンガム', 'π定理', '次元解析', 'ポアズイユ', '64/Re', '滑りなし'],
    isReviewable: true,
  },
  {
    id: 'q4-3',
    chapterId: 'ch4',
    chapterLabel: '第4章',
    chapterShortTitle: '相似則・管路損失',
    badgeBgClass: 'bg-teal-700',
    numberLabel: '問4-3',
    title: '入口損失と管摩擦損失を含む斜め円管の流出速度（講義p.41）',
    kind: 'problem',
    tags: ['管路損失', '講義例題'],
    keywords: ['入口損失', '管摩擦損失', 'ダルシー', 'ワイズバッハ', '斜め管'],
    isReviewable: true,
  },
  {
    id: 'q4-4',
    chapterId: 'ch4',
    chapterLabel: '第4章',
    chapterShortTitle: '相似則・管路損失',
    badgeBgClass: 'bg-teal-700',
    numberLabel: '問4-4',
    title: 'ポンプ揚水配管系の吐出圧力とポンプ動力',
    kind: 'problem',
    tags: ['ポンプ配管', '2022定期試験[3]'],
    keywords: ['ポンプ', '揚水', '管摩擦係数', '弁', 'エルボ', '急拡大', '動力'],
    isReviewable: true,
  },
  // 第5章
  {
    id: 'q5-1',
    chapterId: 'ch5',
    chapterLabel: '第5章',
    chapterShortTitle: 'ポテンシャル流れ',
    badgeBgClass: 'bg-purple-700',
    numberLabel: '問5-1',
    title: '2次元流れの連続式・渦なし判定と速度ポテンシャル φ 導出',
    kind: 'problem',
    tags: ['渦なし判定', '定期試験 問5'],
    keywords: ['渦なし', '渦度', '速度ポテンシャル', 'φ', '連続の式'],
    isReviewable: true,
  },
  {
    id: 'q5-2',
    chapterId: 'ch5',
    chapterLabel: '第5章',
    chapterShortTitle: 'ポテンシャル流れ',
    badgeBgClass: 'bg-purple-700',
    numberLabel: '問5-2',
    title: '流れ関数 ψ からの流速・流量・渦度・静圧の算出',
    kind: 'problem',
    tags: ['流れ関数', '演習第6回'],
    keywords: ['流れ関数', 'ψ', '流量', '静圧', '渦度'],
    isReviewable: true,
  },
  {
    id: 'q5-3',
    chapterId: 'ch5',
    chapterLabel: '第5章',
    chapterShortTitle: 'ポテンシャル流れ',
    badgeBgClass: 'bg-purple-700',
    numberLabel: '問5-3',
    title: '複素速度ポテンシャル（一様流＋わき出し・よどみ点）',
    kind: 'problem',
    tags: ['複素ポテンシャル', 'ランキン半体'],
    keywords: ['複素速度ポテンシャル', 'わき出し', '吸い込み', 'よどみ点', '淀み点', 'W(z)'],
    isReviewable: true,
  },
  {
    id: 'q5-4',
    chapterId: 'ch5',
    chapterLabel: '第5章',
    chapterShortTitle: 'ポテンシャル流れ',
    badgeBgClass: 'bg-purple-700',
    numberLabel: '問5-4',
    title: '円柱まわりのポテンシャル流れと循環による揚力・よどみ点分類',
    kind: 'problem',
    tags: ['円柱まわり流れ', 'クッタ・ジューコフスキー'],
    keywords: ['円柱', '二重わき出し', '循環', 'クッタ', 'ジューコフスキー', 'ダランベール', '4πaU'],
    isReviewable: true,
  },
  // 第6章（一問一答）
  {
    id: 'g6-1',
    chapterId: 'ch6',
    chapterLabel: '第6章',
    chapterShortTitle: '傾向・用語集',
    badgeBgClass: 'bg-amber-700',
    numberLabel: '[6-1]',
    title: '連続体（連続体の仮定）',
    kind: 'glossary',
    tags: ['語句・超頻出'],
    keywords: ['連続体', '平均分子間距離', '用語'],
    isReviewable: true,
  },
  {
    id: 'g6-2',
    chapterId: 'ch6',
    chapterLabel: '第6章',
    chapterShortTitle: '傾向・用語集',
    badgeBgClass: 'bg-amber-700',
    numberLabel: '[6-2]',
    title: 'せん断応力と粘性係数の関係（ニュートンの粘性法則）',
    kind: 'glossary',
    tags: ['語句・超頻出'],
    keywords: ['せん断応力', '粘性係数', 'ニュートン流体', '非ニュートン流体'],
    isReviewable: true,
  },
  {
    id: 'g6-3',
    chapterId: 'ch6',
    chapterLabel: '第6章',
    chapterShortTitle: '傾向・用語集',
    badgeBgClass: 'bg-amber-700',
    numberLabel: '[6-3]',
    title: '流線・流脈線・流跡線の違いと一致条件',
    kind: 'glossary',
    tags: ['語句・毎回級'],
    keywords: ['流線', '流脈線', '流跡線', '定常流れ'],
    isReviewable: true,
  },
  {
    id: 'g6-4',
    chapterId: 'ch6',
    chapterLabel: '第6章',
    chapterShortTitle: '傾向・用語集',
    badgeBgClass: 'bg-amber-700',
    numberLabel: '[6-4]',
    title: '層流と乱流（遷移レイノルズ数）',
    kind: 'glossary',
    tags: ['語句・頻出'],
    keywords: ['層流', '乱流', '遷移', '2340'],
    isReviewable: true,
  },
  {
    id: 'g6-5',
    chapterId: 'ch6',
    chapterLabel: '第6章',
    chapterShortTitle: '傾向・用語集',
    badgeBgClass: 'bg-amber-700',
    numberLabel: '[6-5]',
    title: 'レイノルズ数とレイノルズの相似則',
    kind: 'glossary',
    tags: ['語句・超頻出'],
    keywords: ['レイノルズ数', '相似則', '慣性力', '粘性力'],
    isReviewable: true,
  },
  {
    id: 'g6-6',
    chapterId: 'ch6',
    chapterLabel: '第6章',
    chapterShortTitle: '傾向・用語集',
    badgeBgClass: 'bg-amber-700',
    numberLabel: '[6-6]',
    title: '完全流体（理想流体）とダランベールの背理定理',
    kind: 'glossary',
    tags: ['語句・頻出'],
    keywords: ['完全流体', '理想流体', 'ダランベール', '背理定理'],
    isReviewable: true,
  },
  {
    id: 'g6-7',
    chapterId: 'ch6',
    chapterLabel: '第6章',
    chapterShortTitle: '傾向・用語集',
    badgeBgClass: 'bg-amber-700',
    numberLabel: '[6-7]',
    title: '圧縮性流体と非圧縮性流体・体積弾性率',
    kind: 'glossary',
    tags: ['語句・頻出'],
    keywords: ['圧縮性', '非圧縮性', '体積弾性率', '圧縮率'],
    isReviewable: true,
  },
  {
    id: 'g6-8',
    chapterId: 'ch6',
    chapterLabel: '第6章',
    chapterShortTitle: '傾向・用語集',
    badgeBgClass: 'bg-amber-700',
    numberLabel: '[6-8]',
    title: '浮力（アルキメデスの原理）とメタセンタ',
    kind: 'glossary',
    tags: ['語句・頻出'],
    keywords: ['浮力', 'アルキメデス', 'メタセンタ'],
    isReviewable: true,
  },
  {
    id: 'g6-9',
    chapterId: 'ch6',
    chapterLabel: '第6章',
    chapterShortTitle: '傾向・用語集',
    badgeBgClass: 'bg-amber-700',
    numberLabel: '[6-9]',
    title: '渦度と循環・クッタ・ジューコフスキーの定理',
    kind: 'glossary',
    tags: ['語句・頻出'],
    keywords: ['渦度', '循環', 'クッタ', 'ジューコフスキー', '揚力'],
    isReviewable: true,
  },
  {
    id: 'g6-10',
    chapterId: 'ch6',
    chapterLabel: '第6章',
    chapterShortTitle: '傾向・用語集',
    badgeBgClass: 'bg-amber-700',
    numberLabel: '[6-10]',
    title: '流れ関数と速度ポテンシャル（存在条件と直交性）',
    kind: 'glossary',
    tags: ['語句・頻出'],
    keywords: ['流れ関数', '速度ポテンシャル', '直交', 'コーシー・リーマン'],
    isReviewable: true,
  },
  {
    id: 'g6-11',
    chapterId: 'ch6',
    chapterLabel: '第6章',
    chapterShortTitle: '傾向・用語集',
    badgeBgClass: 'bg-amber-700',
    numberLabel: '[6-11]',
    title: '1次元非圧縮性ナビエ・ストークス式の各項の物理的意味',
    kind: 'glossary',
    tags: ['演習第6回頻出'],
    keywords: ['ナビエ・ストークス', '移流項', '時間変化項', '圧力勾配項', '粘性項'],
    isReviewable: true,
  },
  {
    id: 'g6-12',
    chapterId: 'ch6',
    chapterLabel: '第6章',
    chapterShortTitle: '傾向・用語集',
    badgeBgClass: 'bg-amber-700',
    numberLabel: '[6-12]',
    title: '速度・流量・動粘性係数の頻出SI単位換算',
    kind: 'glossary',
    tags: ['基礎計算'],
    keywords: ['SI単位', '換算', 'km/h', 'm3/min', 'mm2/s'],
    isReviewable: true,
  },
];

export function findCatalogEntryById(
  id: string
): SearchCatalogEntry | undefined {
  return SEARCH_CATALOG.find((entry) => entry.id === id);
}

export function getReviewableEntriesByIds(ids: string[]): SearchCatalogEntry[] {
  const byId = new Map(
    SEARCH_CATALOG.filter((e) => e.isReviewable).map((e) => [e.id, e])
  );
  const result: SearchCatalogEntry[] = [];
  for (const id of ids) {
    const found = byId.get(id);
    if (found) result.push(found);
  }
  return result;
}

export function normalizeSearchText(raw: string): string {
  return raw.normalize('NFKC').toLowerCase().trim();
}

export function searchCatalog(
  rawQuery: string,
  limit = 20
): SearchCatalogEntry[] {
  const normalized = normalizeSearchText(rawQuery);
  if (!normalized) return [];

  const tokens = normalized.split(/\s+/).filter(Boolean);
  const scored: { entry: SearchCatalogEntry; score: number }[] = [];

  for (const entry of SEARCH_CATALOG) {
    const numLower = entry.numberLabel.normalize('NFKC').toLowerCase();
    const titleLower = entry.title.normalize('NFKC').toLowerCase();
    const haystack = [
      numLower,
      titleLower,
      entry.chapterLabel,
      entry.chapterShortTitle,
      ...entry.tags,
      ...entry.keywords,
    ]
      .join(' ')
      .normalize('NFKC')
      .toLowerCase();

    if (!tokens.every((t) => haystack.includes(t))) continue;

    let score = 0;
    if (numLower === normalized) score += 100;
    else if (numLower.includes(normalized)) score += 60;
    if (titleLower.includes(normalized)) score += 40;
    if (entry.isReviewable) score += 5;

    scored.push({ entry, score });
  }

  return scored
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map((item) => item.entry);
}
