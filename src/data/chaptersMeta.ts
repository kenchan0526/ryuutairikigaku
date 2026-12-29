import type { ChapterId, ChapterMeta } from '../types/content';

/**
 * 全章メタデータ（ナビゲーション・イントロバナー・PCサイドバー／全端末メニュー目次）
 * 章を追加・編集する際は src/types/content.ts の ChapterId と同期させてください。
 */
export const CHAPTERS_META: ChapterMeta[] = [
  {
    id: 'ch1',
    numberLabel: '第1章',
    title: '計算・演習問題（準備中）',
    shortTitle: '計算演習（準備中）',
    badgeBgClass: 'bg-sky-700',
    bannerGradientClass: 'from-navy-900 via-sky-900 to-cyan-900',
    accentTextClass: 'text-sky-900',
    softBadgeClass: 'bg-sky-50 text-sky-900 border-sky-200',
    subtitle: '講義資料の追加後に順次公開予定',
    description:
      '流体力学の計算問題・解法フローチャート・図解解説を収録するセクションです。現在コンテンツ準備中のため、講義資料・過去問を _materials/ に追加後、順次反映されます。',
    toc: {
      manualSectionTitle: 'Section 1：解法マニュアル',
      problemSectionTitle: 'Section 2：演習問題',
      manualItems: [
        {
          id: 'ch1-flow',
          label: '再現性ステップ解法フロー（準備中）',
          shortLabel: '解法フロー',
        },
      ],
      problemItems: [
        {
          id: 'q1-prep',
          numberLabel: '準備中',
          title: '流体力学 計算演習問題（資料追加後に収録予定）',
          typeBadge: '準備中',
        },
      ],
    },
  },
  {
    id: 'ch2',
    numberLabel: '第2章',
    title: '重要語句・基礎確認（準備中）',
    shortTitle: '語句確認（準備中）',
    badgeBgClass: 'bg-teal-700',
    bannerGradientClass: 'from-navy-900 via-teal-900 to-slate-900',
    accentTextClass: 'text-teal-900',
    softBadgeClass: 'bg-teal-50 text-teal-900 border-teal-200',
    subtitle: '用語定義・単位換算・無次元数の一問一答（準備中）',
    description:
      '流体力学の重要用語・単位換算・無次元数などの一問一答カードを収録するセクションです。現在コンテンツ準備中のため、講義資料の追加後に順次公開されます。',
    toc: {
      manualSectionTitle: 'Section 1：この章について',
      problemSectionTitle: 'Section 2：収録カード',
      manualItems: [
        {
          id: 'ch2-guide',
          label: 'この章の使い方（準備中）',
          shortLabel: '使い方',
        },
      ],
      problemItems: [
        {
          id: 'g2-prep',
          numberLabel: '準備中',
          title: '流体力学 一問一答カード（資料追加後に収録予定）',
          typeBadge: '準備中',
        },
      ],
    },
  },
];

export function getChapterMeta(id: ChapterId): ChapterMeta {
  return CHAPTERS_META.find((c) => c.id === id) ?? CHAPTERS_META[0];
}
