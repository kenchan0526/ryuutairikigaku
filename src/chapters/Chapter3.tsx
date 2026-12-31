import React from 'react';
import { getChapterMeta } from '../data/chaptersMeta';
import { CH3_LECTURE_NOTES } from '../data/lectureNotesData';
import { CH3_FLOWCHART_STEPS, CH3_PROBLEMS } from '../data/chapter3';
import { ChapterBanner } from '../components/common/ChapterBanner';
import { LectureNotesSection } from '../components/common/LectureNotesSection';
import { StepFlowchart } from '../components/common/StepFlowchart';
import { ProblemCard } from '../components/common/ProblemCard';

const Chapter3Inner: React.FC = () => {
  const meta = getChapterMeta('ch3');

  return (
    <div className="space-y-8">
      <ChapterBanner chapter={meta} />

      <LectureNotesSection
        id="ch3-notes"
        chapterLabel="第3章"
        lectureRange="講義ノート 第6〜7回（p.18〜26）"
        blocks={CH3_LECTURE_NOTES}
      />

      <section id="ch3-flow" className="scroll-mt-44 lg:scroll-mt-36 space-y-4">
        <StepFlowchart
          title="第3章：運動量保存則・角運動量・揚抗力の再現性ステップ解法"
          steps={CH3_FLOWCHART_STEPS}
        />
      </section>

      <section className="space-y-6">
        {CH3_PROBLEMS.map((problem) => (
          <ProblemCard key={problem.id} problem={problem} />
        ))}
      </section>
    </div>
  );
};

export const Chapter3 = React.memo(Chapter3Inner);
export default Chapter3;
