import React from 'react';
import { getChapterMeta } from '../data/chaptersMeta';
import { CH4_LECTURE_NOTES } from '../data/lectureNotesData';
import { CH4_FLOWCHART_STEPS, CH4_PROBLEMS } from '../data/chapter4';
import { ChapterBanner } from '../components/common/ChapterBanner';
import { LectureNotesSection } from '../components/common/LectureNotesSection';
import { StepFlowchart } from '../components/common/StepFlowchart';
import { ProblemCard } from '../components/common/ProblemCard';

const Chapter4Inner: React.FC = () => {
  const meta = getChapterMeta('ch4');

  return (
    <div className="space-y-8">
      <ChapterBanner chapter={meta} />

      <LectureNotesSection
        id="ch4-notes"
        chapterLabel="第4章"
        lectureRange="講義ノート 第8〜11回（p.27〜36, 41）"
        blocks={CH4_LECTURE_NOTES}
      />

      <section id="ch4-flow" className="scroll-mt-44 lg:scroll-mt-36 space-y-4">
        <StepFlowchart
          title="第4章：次元解析・相似則・管路損失の再現性ステップ解法"
          steps={CH4_FLOWCHART_STEPS}
        />
      </section>

      <section className="space-y-6">
        {CH4_PROBLEMS.map((problem) => (
          <ProblemCard key={problem.id} problem={problem} />
        ))}
      </section>
    </div>
  );
};

export const Chapter4 = React.memo(Chapter4Inner);
export default Chapter4;
