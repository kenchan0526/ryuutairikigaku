import React from 'react';
import { getChapterMeta } from '../data/chaptersMeta';
import { ChapterBanner } from '../components/common/ChapterBanner';
import { ComingSoonCard } from '../components/common/ComingSoonCard';

const Chapter2Inner: React.FC = () => {
  const meta = getChapterMeta('ch2');

  return (
    <div className="space-y-6">
      <ChapterBanner chapter={meta} />

      <section
        id="ch2-guide"
        className="scroll-mt-44 lg:scroll-mt-36 rounded-2xl bg-white border border-slate-200 shadow-sm p-5 text-xs sm:text-sm text-slate-700 leading-relaxed"
      >
        <strong className="text-navy-900">この章の使い方：</strong>
        コンテンツ公開後は、ヘッダー右上の「演習モード」を ON にすることで各カードの解答と重要語句チップがぼかされます。タップまたは Enter キーで個別に表示を確認しながら暗記・基礎確認ができます。
      </section>

      <ComingSoonCard
        id="g2-prep"
        badgeLabel="準備中 ／ Section 2"
        title="流体力学 一問一答カード（準備中）"
        description="重要用語の定義、SI単位換算、無次元数、数表の読み取りに関する一問一答カードを収録予定です。講義資料の投入後に順次追加します。"
        plannedItems={[
          '重要用語・物理的意味の暗記カード',
          'SI単位換算・基礎計算カード',
          '頻出表（物性値・係数表）の読み取り確認カード',
        ]}
        accent="teal"
      />
    </div>
  );
};

export const Chapter2 = React.memo(Chapter2Inner);
export default Chapter2;
