import React from 'react';
import { getChapterMeta } from '../data/chaptersMeta';
import { CH5_LECTURE_NOTES } from '../data/lectureNotesData';
import { CH5_FLOWCHART_STEPS, CH5_PROBLEMS } from '../data/chapter5';
import { ChapterBanner } from '../components/common/ChapterBanner';
import { LectureNotesSection } from '../components/common/LectureNotesSection';
import { StepFlowchart } from '../components/common/StepFlowchart';
import { ProblemCard } from '../components/common/ProblemCard';

const Chapter5Inner: React.FC = () => {
  const meta = getChapterMeta('ch5');

  return (
    <div className="space-y-8">
      <ChapterBanner chapter={meta} />

      <LectureNotesSection
        id="ch5-notes"
        chapterLabel="第5章"
        lectureRange="講義ノート 第11〜14回（p.37〜56, 無番号）"
        blocks={CH5_LECTURE_NOTES}
      />

      <section id="ch5-flow" className="scroll-mt-44 lg:scroll-mt-36 space-y-4">
        <StepFlowchart
          title="第5章：流体運動の記述とポテンシャル流れの再現性ステップ解法"
          steps={CH5_FLOWCHART_STEPS}
        />
      </section>

      <section className="space-y-6">
        {CH5_PROBLEMS.map((problem) => (
          <ProblemCard key={problem.id} problem={problem} />
        ))}
      </section>
    </div>
  );
};

export const Chapter5 = React.memo(Chapter5Inner);
export default Chapter5;
