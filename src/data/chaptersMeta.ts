import type { ChapterId, ChapterMeta } from '../types/content';

/**
 * 全章メタデータ（講義ノート第2回〜第14回＋定期試験過去問準拠の全6章構成）
 * - 第1〜5章は Section 1（講義ノートまとめ）／Section 2（解法マニュアル）／Section 3（頻出演習・過去問）の3部構成
 * - 各問題タイトルは chapter1〜6.tsx の本文タイトルと完全一致させています
 */
export const CHAPTERS_META: ChapterMeta[] = [
  {
    id: 'ch1',
    numberLabel: '第1章',
    title: '流体の性質と静止流体',
    shortTitle: '性質・静止流体',
    badgeBgClass: 'bg-sky-700',
    bannerGradientClass: 'from-navy-900 via-sky-900 to-cyan-900',
    accentTextClass: 'text-sky-900',
    softBadgeClass: 'bg-sky-50 text-sky-900 border-sky-200',
    subtitle: '講義ノート 第2回〜第4回（p.1〜9）準拠',
    description:
      '連続体の仮定、粘性（ニュートンの粘性法則）、圧縮性と音速、静水圧とマノメータ、長方形水門の全水圧と圧力中心、浮力、表面張力（ラプラスの式・メニスカス）を講義ノートの記号と手順で整理します。',
    toc: {
      notesSectionTitle: 'Section 1：講義ノートまとめ',
      notesItems: [
        {
          id: 'ch1-notes',
          label: '講義ノートまとめ（第2〜4回）',
          shortLabel: '講義ノート',
        },
      ],
      manualSectionTitle: 'Section 2：解法マニュアル',
      problemSectionTitle: 'Section 3：頻出演習・過去問',
      manualItems: [
        {
          id: 'ch1-flow',
          label: '粘性・静水圧・表面張力の解法フロー',
          shortLabel: '解法フロー',
        },
      ],
      problemItems: [
        {
          id: 'q1-1',
          numberLabel: '問1-1',
          title: '斜面を滑る平板の終端速度（ニュートンの粘性法則）',
          typeBadge: '粘性・演習頻出',
        },
        {
          id: 'q1-2',
          numberLabel: '問1-2',
          title: '傾斜マノメータの差圧導出（2021年 定期試験 [1]）',
          typeBadge: '定期試験[1]',
        },
        {
          id: 'q1-3',
          numberLabel: '問1-3',
          title: '長方形水門の全水圧と圧力中心・固定力',
          typeBadge: '静水圧・水門',
        },
        {
          id: 'q1-4',
          numberLabel: '問1-4',
          title: '死海に浮かぶ氷山（浮力と水面上の体積）',
          typeBadge: '浮力・演習頻出',
        },
        {
          id: 'q1-5',
          numberLabel: '問1-5',
          title: 'ガラス管のメニスカス上昇と最小管径（講義ノート指定例題）',
          typeBadge: '講義注目',
        },
      ],
    },
  },
  {
    id: 'ch2',
    numberLabel: '第2章',
    title: '基礎流体力学（連続・ベルヌーイ）',
    shortTitle: '連続・ベルヌーイ',
    badgeBgClass: 'bg-blue-700',
    bannerGradientClass: 'from-navy-900 via-blue-900 to-indigo-900',
    accentTextClass: 'text-blue-900',
    softBadgeClass: 'bg-blue-50 text-blue-900 border-blue-200',
    subtitle: '講義ノート 第4回〜第6回（p.10〜18）準拠',
    description:
      '定常・非定常流れ、流線・流脈線・流跡線と流線の方程式、連続の式、ベルヌーイの定理（3形式）、トリチェリの定理に加え、定期試験の超頻出テーマであるピトー管・水平／鉛直ベンチュリ管を徹底攻略します。',
    toc: {
      notesSectionTitle: 'Section 1：講義ノートまとめ',
      notesItems: [
        {
          id: 'ch2-notes',
          label: '講義ノートまとめ（第4〜6回）',
          shortLabel: '講義ノート',
        },
      ],
      manualSectionTitle: 'Section 2：解法マニュアル',
      problemSectionTitle: 'Section 3：頻出演習・過去問',
      manualItems: [
        {
          id: 'ch2-flow',
          label: '連続の式・ベルヌーイ・流量計測フロー',
          shortLabel: '解法フロー',
        },
      ],
      problemItems: [
        {
          id: 'q2-1',
          numberLabel: '問2-1',
          title: 'ピトー静圧管＋マノメータによる流速測定（定期試験 問2 パターン）',
          typeBadge: '定期試験 問2',
        },
        {
          id: 'q2-2',
          numberLabel: '問2-2',
          title: '水平ベンチュリ管＋水銀U字管マノメータの差圧・流量・流速',
          typeBadge: '定期試験 問4',
        },
        {
          id: 'q2-3',
          numberLabel: '問2-3',
          title: '鉛直ベンチュリ管＋水銀U字管の流量（2022年 定期試験 [2]）',
          typeBadge: '定期試験 最頻出',
        },
        {
          id: 'q2-4',
          numberLabel: '問2-4',
          title: '流線の方程式と非定常2次元流れの流線・流跡線・流脈線',
          typeBadge: '演習・記述頻出',
        },
      ],
    },
  },
  {
    id: 'ch3',
    numberLabel: '第3章',
    title: '運動量保存則・角運動量・揚抗力',
    shortTitle: '運動量・揚抗力',
    badgeBgClass: 'bg-indigo-700',
    bannerGradientClass: 'from-navy-900 via-indigo-900 to-purple-900',
    accentTextClass: 'text-indigo-900',
    softBadgeClass: 'bg-indigo-50 text-indigo-900 border-indigo-200',
    subtitle: '講義ノート 第6回〜第7回（p.18〜26）準拠',
    description:
      '検査体積を用いた運動量保存則（流体が受ける力 F と壁・物体が受ける反作用 F\' の区別）、噴流衝突（垂直・傾斜・半球・円錐）、水平曲がり管、円柱後流の速度欠損と抗力、角運動量（回転スプリンクラー）、揚力・抗力を扱います。',
    toc: {
      notesSectionTitle: 'Section 1：講義ノートまとめ',
      notesItems: [
        {
          id: 'ch3-notes',
          label: '講義ノートまとめ（第6〜7回）',
          shortLabel: '講義ノート',
        },
      ],
      manualSectionTitle: 'Section 2：解法マニュアル',
      problemSectionTitle: 'Section 3：頻出演習・過去問',
      manualItems: [
        {
          id: 'ch3-flow',
          label: '検査体積の取り方と運動量・角運動量フロー',
          shortLabel: '解法フロー',
        },
      ],
      problemItems: [
        {
          id: 'q3-1',
          numberLabel: '問3-1',
          title: '噴流の衝突力（垂直平板・半球・円錐容器・傾斜平板の総整理）',
          typeBadge: '定期試験 問3',
        },
        {
          id: 'q3-2',
          numberLabel: '問3-2',
          title: '水平曲がり管（ベンド管）に働く力の導出と数値計算',
          typeBadge: '定期試験・演習',
        },
        {
          id: 'q3-3',
          numberLabel: '問3-3',
          title: '円柱後流の速度欠損分布から求める抗力（検査体積法）',
          typeBadge: '講義・定期試験',
        },
        {
          id: 'q3-4',
          numberLabel: '問3-4',
          title: '回転スプリンクラーのトルクと回転数（角運動量保存則）',
          typeBadge: '演習 頻出',
        },
      ],
    },
  },
  {
    id: 'ch4',
    numberLabel: '第4章',
    title: '次元解析・相似則と管路の損失',
    shortTitle: '相似則・管路損失',
    badgeBgClass: 'bg-teal-700',
    bannerGradientClass: 'from-navy-900 via-teal-900 to-emerald-900',
    accentTextClass: 'text-teal-900',
    softBadgeClass: 'bg-teal-50 text-teal-900 border-teal-200',
    subtitle: '講義ノート 第8回〜第11回（p.27〜36, 41）準拠',
    description:
      '定期試験問1に毎回出題されるレイノルズの相似則、講義固有定義のフルード数・バッキンガムのπ定理、円管内層流（ポアズイユ流れ）、ダルシー・ワイズバッハの式と各種局所損失、ポンプ揚水配管系を体系的に攻略します。',
    toc: {
      notesSectionTitle: 'Section 1：講義ノートまとめ',
      notesItems: [
        {
          id: 'ch4-notes',
          label: '講義ノートまとめ（第8〜11回）',
          shortLabel: '講義ノート',
        },
      ],
      manualSectionTitle: 'Section 2：解法マニュアル',
      problemSectionTitle: 'Section 3：頻出演習・過去問',
      manualItems: [
        {
          id: 'ch4-flow',
          label: '相似則・円管層流・管路損失の解法フロー',
          shortLabel: '解法フロー',
        },
      ],
      problemItems: [
        {
          id: 'q4-1',
          numberLabel: '問4-1',
          title: 'レイノルズの相似則（2022年 定期試験 [1]）',
          typeBadge: '定期試験 問1',
        },
        {
          id: 'q4-2',
          numberLabel: '問4-2',
          title: 'バッキンガムの π 定理と円管内ポアズイユ流れの導出',
          typeBadge: '講義 第8〜9回',
        },
        {
          id: 'q4-3',
          numberLabel: '問4-3',
          title: '入口損失と管摩擦損失を含む斜め円管の流出速度（講義ノート p.41 例題）',
          typeBadge: '講義例題',
        },
        {
          id: 'q4-4',
          numberLabel: '問4-4',
          title: 'ポンプ揚水配管系の吐出圧力とポンプ動力（管路損失総まとめ）',
          typeBadge: '定期試験[3]',
        },
      ],
    },
  },
  {
    id: 'ch5',
    numberLabel: '第5章',
    title: '流体運動の記述とポテンシャル流れ',
    shortTitle: 'ポテンシャル流れ',
    badgeBgClass: 'bg-purple-700',
    bannerGradientClass: 'from-navy-900 via-purple-950 to-slate-900',
    accentTextClass: 'text-purple-900',
    softBadgeClass: 'bg-purple-50 text-purple-900 border-purple-200',
    subtitle: '講義ノート 第11回〜第14回（p.37〜56, 無番号）準拠',
    description:
      'ラグランジュ微分、完全流体とオイラーの運動方程式、渦度と循環、クッタ・ジューコフスキーの定理（L = -ρUΓ）、定期試験問5の超頻出「渦なし判定と速度ポテンシャル φ」、複素速度ポテンシャルと円柱まわりの流れを整理します。',
    toc: {
      notesSectionTitle: 'Section 1：講義ノートまとめ',
      notesItems: [
        {
          id: 'ch5-notes',
          label: '講義ノートまとめ（第11〜14回）',
          shortLabel: '講義ノート',
        },
      ],
      manualSectionTitle: 'Section 2：解法マニュアル',
      problemSectionTitle: 'Section 3：頻出演習・過去問',
      manualItems: [
        {
          id: 'ch5-flow',
          label: '渦なし判定・φ/ψ導出・複素ポテンシャルフロー',
          shortLabel: '解法フロー',
        },
      ],
      problemItems: [
        {
          id: 'q5-1',
          numberLabel: '問5-1',
          title: '2次元流れの連続式・渦なし判定と速度ポテンシャル φ の導出（定期試験 問5）',
          typeBadge: '定期試験 問5',
        },
        {
          id: 'q5-2',
          numberLabel: '問5-2',
          title: '流れ関数 ψ からの流速・流量・渦度・静圧の算出',
          typeBadge: '演習 第6回',
        },
        {
          id: 'q5-3',
          numberLabel: '問5-3',
          title: '複素速度ポテンシャル（一様流＋わき出し・よどみ点）',
          typeBadge: '講義 第12〜13回',
        },
        {
          id: 'q5-4',
          numberLabel: '問5-4',
          title: '円柱まわりのポテンシャル流れと循環による揚力・よどみ点分類',
          typeBadge: '講義 第13〜14回',
        },
      ],
    },
  },
  {
    id: 'ch6',
    numberLabel: '第6章',
    title: '定期試験出題傾向＆頻出用語一問一答',
    shortTitle: '傾向・用語集',
    badgeBgClass: 'bg-amber-700',
    bannerGradientClass: 'from-navy-900 via-amber-950 to-slate-900',
    accentTextClass: 'text-amber-900',
    softBadgeClass: 'bg-amber-50 text-amber-900 border-amber-200',
    subtitle: '定期試験 H18〜2022 徹底分析 ＋ 記述対策一問一答',
    description:
      '石川・福留／西尾担当の定期試験（平成18年〜2022年）の出題構成パターン分析と、最終大問で毎回出題される記述用語・基礎計算の一問一答カード（演習モードぼかし対応）を収録しています。',
    toc: {
      manualSectionTitle: 'Section 1：過去問出題傾向分析',
      problemSectionTitle: 'Section 2：頻出用語・基礎確認',
      manualItems: [
        {
          id: 'ch6-trend',
          label: '定期試験の出題パターンと対策戦略',
          shortLabel: '出題傾向',
        },
      ],
      problemItems: [
        {
          id: 'g6-1',
          numberLabel: '[6-1]',
          title: '連続体（連続体の仮定）',
          typeBadge: '語句・超頻出',
        },
        {
          id: 'g6-2',
          numberLabel: '[6-2]',
          title: 'せん断応力と粘性係数の関係（ニュートンの粘性法則）',
          typeBadge: '語句・超頻出',
        },
        {
          id: 'g6-3',
          numberLabel: '[6-3]',
          title: '流線・流脈線・流跡線の違いと一致条件',
          typeBadge: '語句・毎回級',
        },
        {
          id: 'g6-4',
          numberLabel: '[6-4]',
          title: '層流と乱流（遷移レイノルズ数）',
          typeBadge: '語句・頻出',
        },
        {
          id: 'g6-5',
          numberLabel: '[6-5]',
          title: 'レイノルズ数とレイノルズの相似則',
          typeBadge: '語句・超頻出',
        },
        {
          id: 'g6-6',
          numberLabel: '[6-6]',
          title: '完全流体（理想流体）とダランベールの背理定理',
          typeBadge: '語句・頻出',
        },
        {
          id: 'g6-7',
          numberLabel: '[6-7]',
          title: '圧縮性流体と非圧縮性流体・体積弾性率',
          typeBadge: '語句・頻出',
        },
        {
          id: 'g6-8',
          numberLabel: '[6-8]',
          title: '浮力（アルキメデスの原理）とメタセンタ',
          typeBadge: '語句・頻出',
        },
        {
          id: 'g6-9',
          numberLabel: '[6-9]',
          title: '渦度と循環・クッタ・ジューコフスキーの定理',
          typeBadge: '語句・頻出',
        },
        {
          id: 'g6-10',
          numberLabel: '[6-10]',
          title: '流れ関数と速度ポテンシャル（存在条件と直交性）',
          typeBadge: '語句・頻出',
        },
        {
          id: 'g6-11',
          numberLabel: '[6-11]',
          title: '1次元非圧縮性ナビエ・ストークス式の各項の物理的意味',
          typeBadge: '演習第6回頻出',
        },
        {
          id: 'g6-12',
          numberLabel: '[6-12]',
          title: '速度・流量・動粘性係数の頻出SI単位換算',
          typeBadge: '基礎計算',
        },
      ],
    },
  },
];

export function getChapterMeta(id: ChapterId): ChapterMeta {
  return CHAPTERS_META.find((c) => c.id === id) ?? CHAPTERS_META[0];
}
