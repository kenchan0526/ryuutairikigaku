import React from 'react';
import { getChapterMeta } from '../data/chaptersMeta';
import { CH2_LECTURE_NOTES } from '../data/lectureNotesData';
import { CH2_FLOWCHART_STEPS, CH2_PROBLEMS } from '../data/chapter2';
import { ChapterBanner } from '../components/common/ChapterBanner';
import { LectureNotesSection } from '../components/common/LectureNotesSection';
import { StepFlowchart } from '../components/common/StepFlowchart';
import { ProblemCard } from '../components/common/ProblemCard';

const Chapter2Inner: React.FC = () => {
  const meta = getChapterMeta('ch2');

  return (
    <div className="space-y-8">
      <ChapterBanner chapter={meta} />

      <LectureNotesSection
        id="ch2-notes"
        chapterLabel="第2章"
        lectureRange="講義ノート 第4〜6回（p.10〜18）"
        blocks={CH2_LECTURE_NOTES}
      />

      <section id="ch2-flow" className="scroll-mt-44 lg:scroll-mt-36 space-y-4">
        <StepFlowchart
          title="第2章：連続の式・ベルヌーイ・流量計測の再現性ステップ解法"
          steps={CH2_FLOWCHART_STEPS}
        />
      </section>

      <section className="space-y-6">
        {CH2_PROBLEMS.map((problem) => (
          <ProblemCard key={problem.id} problem={problem} />
        ))}
      </section>
    </div>
  );
};

export const Chapter2 = React.memo(Chapter2Inner);
export default Chapter2;
