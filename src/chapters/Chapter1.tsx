import React from 'react';
import { getChapterMeta } from '../data/chaptersMeta';
import { CH1_LECTURE_NOTES } from '../data/lectureNotesData';
import { CH1_FLOWCHART_STEPS, CH1_PROBLEMS } from '../data/chapter1';
import { ChapterBanner } from '../components/common/ChapterBanner';
import { LectureNotesSection } from '../components/common/LectureNotesSection';
import { StepFlowchart } from '../components/common/StepFlowchart';
import { ProblemCard } from '../components/common/ProblemCard';

const Chapter1Inner: React.FC = () => {
  const meta = getChapterMeta('ch1');

  return (
    <div className="space-y-8">
      <ChapterBanner chapter={meta} />

      <LectureNotesSection
        id="ch1-notes"
        chapterLabel="第1章"
        lectureRange="講義ノート 第2〜4回（p.1〜9）"
        blocks={CH1_LECTURE_NOTES}
      />

      <section id="ch1-flow" className="scroll-mt-44 lg:scroll-mt-36 space-y-4">
        <StepFlowchart
          title="第1章：粘性・静水圧・表面張力の再現性ステップ解法"
          steps={CH1_FLOWCHART_STEPS}
        />
      </section>

      <section className="space-y-6">
        {CH1_PROBLEMS.map((problem) => (
          <ProblemCard key={problem.id} problem={problem} />
        ))}
      </section>
    </div>
  );
};

export const Chapter1 = React.memo(Chapter1Inner);
export default Chapter1;
