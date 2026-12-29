import React from 'react';
import { getChapterMeta } from '../data/chaptersMeta';
import { ChapterBanner } from '../components/common/ChapterBanner';
import { ComingSoonCard } from '../components/common/ComingSoonCard';

const Chapter1Inner: React.FC = () => {
  const meta = getChapterMeta('ch1');

  return (
    <div className="space-y-8">
      <ChapterBanner chapter={meta} />

      <ComingSoonCard
        id="ch1-flow"
        badgeLabel="準備中 ／ Section 1"
        title="再現性ステップ解法フロー（準備中）"
        description="流体力学の各計算単元について、既知条件の整理から単位統一、支配方程式の選択、検算までの手順をフローチャート形式で収録予定です。"
        plannedItems={[
          '問題タイプ別の解法ステップと条件分岐フロー',
          '講義配布資料に準拠した記号・添字・単位換算ルール',
          '検算チェックポイントと典型的なミスの防止策',
        ]}
        accent="sky"
      />

      <ComingSoonCard
        id="q1-prep"
        badgeLabel="準備中 ／ Section 2"
        title="流体力学 計算演習問題（準備中）"
        description="講義資料・過去問・課題プリントを _materials/ に追加後、図解（SVG）・段階別解説・演習モードぼかし・復習マーク対応の問題カードを順次公開します。"
        plannedItems={[
          '流れ・圧力・保存則など各単元の計算演習問題',
          'スマホ横スクロール対応のSVG模式図',
          '条件分岐がある問題のパターン別並記テーブル',
        ]}
        accent="sky"
      />
    </div>
  );
};

export const Chapter1 = React.memo(Chapter1Inner);
export default Chapter1;
