import React, { useState } from 'react';
import { BookOpen, ChevronDown, ChevronUp, Eye, EyeOff } from 'lucide-react';
import { usePracticeMode } from '../../context/PracticeModeContext';
import { MathTex } from './MathTex';

export interface LectureNoteBlock {
  heading: string;
  pageRef?: string;
  summary: React.ReactNode;
  formulas?: { label?: string; tex: string }[];
  bullets?: React.ReactNode[];
  note?: React.ReactNode;
}

export interface LectureNotesSectionProps {
  id: string;
  chapterLabel: string;
  lectureRange: string;
  title?: string;
  blocks: LectureNoteBlock[];
}

/**
 * Section 1：講義ノートまとめ（先生のスライド板書準拠）
 * - 演習モードON時はぼかし＋折りたたみ状態になり、「ヒントとして表示」で開示可能
 */
export const LectureNotesSection: React.FC<LectureNotesSectionProps> = ({
  id,
  chapterLabel,
  lectureRange,
  title = '講義ノートまとめ（板書・記号・公式の完全整理）',
  blocks,
}) => {
  const { isPracticeMode, resetGeneration } = usePracticeMode();
  const [revealedGen, setRevealedGen] = useState<number | null>(null);
  const [isCollapsed, setIsCollapsed] = useState(false);

  const isRevealedInPractice =
    isPracticeMode && revealedGen === resetGeneration;
  const shouldHideForPractice = isPracticeMode && !isRevealedInPractice;

  return (
    <section
      id={id}
      className="scroll-mt-44 lg:scroll-mt-36 bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden"
    >
      <div className="bg-sky-50/80 px-4 sm:px-6 py-4 border-b border-slate-200 flex flex-wrap items-center justify-between gap-2.5">
        <div className="flex items-center gap-2.5 min-w-0">
          <div className="w-8 h-8 rounded-lg bg-sky-700 text-white flex items-center justify-center shrink-0">
            <BookOpen className="w-4 h-4" />
          </div>
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="inline-flex items-center px-2 py-0.5 rounded bg-sky-700 text-white text-[11px] font-bold">
                Section 1
              </span>
              <span className="text-[11px] font-semibold text-sky-900">
                {chapterLabel} ／ {lectureRange}
              </span>
            </div>
            <h3 className="font-bold text-navy-900 text-sm sm:text-base mt-0.5 leading-snug">
              {title}
            </h3>
          </div>
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          {isPracticeMode ? (
            <button
              type="button"
              onClick={() =>
                setRevealedGen(isRevealedInPractice ? null : resetGeneration)
              }
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold transition-colors cursor-pointer ${
                isRevealedInPractice
                  ? 'bg-white text-slate-700 border border-slate-300 hover:bg-slate-50'
                  : 'bg-emerald-600 text-white hover:bg-emerald-700 shadow-sm'
              }`}
            >
              {isRevealedInPractice ? (
                <>
                  <EyeOff className="w-3.5 h-3.5" />
                  ヒントを隠す
                </>
              ) : (
                <>
                  <Eye className="w-3.5 h-3.5" />
                  ヒントとして表示
                </>
              )}
            </button>
          ) : (
            <button
              type="button"
              onClick={() => setIsCollapsed((prev) => !prev)}
              aria-expanded={!isCollapsed}
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full text-xs font-semibold bg-white border border-slate-200 text-slate-700 hover:bg-slate-50 transition-colors cursor-pointer"
            >
              {isCollapsed ? (
                <>
                  <ChevronDown className="w-3.5 h-3.5" />
                  ノートを展開（{blocks.length}項目）
                </>
              ) : (
                <>
                  <ChevronUp className="w-3.5 h-3.5" />
                  折りたたむ
                </>
              )}
            </button>
          )}
        </div>
      </div>

      {shouldHideForPractice ? (
        <div className="p-5 sm:p-6 bg-slate-50/70">
          <div className="relative rounded-xl border border-dashed border-emerald-300 bg-white/80 p-5 text-center space-y-2.5">
            <p className="text-xs sm:text-sm font-semibold text-slate-700">
              演習モードONのため、講義ノートまとめ（{blocks.length}項目）は非表示にしています。
            </p>
            <button
              type="button"
              onClick={() => setRevealedGen(resetGeneration)}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold shadow-sm transition-colors cursor-pointer"
            >
              <Eye className="w-3.5 h-3.5" />
              ヒントとして表示
            </button>
          </div>
        </div>
      ) : (
        !isCollapsed && (
          <div className="p-4 sm:p-6 space-y-4">
            {blocks.map((block, idx) => (
              <div
                key={idx}
                className="rounded-xl border border-slate-200 bg-slate-50/50 p-4 sm:p-5 space-y-2.5"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200/80 pb-2">
                  <h4 className="font-bold text-navy-900 text-sm sm:text-base leading-snug">
                    {block.heading}
                  </h4>
                  {block.pageRef && (
                    <span className="inline-flex items-center px-2 py-0.5 rounded-full bg-white border border-slate-200 text-[11px] font-semibold text-slate-600 shrink-0">
                      {block.pageRef}
                    </span>
                  )}
                </div>

                <div className="text-xs sm:text-sm text-slate-700 leading-relaxed space-y-1.5">
                  {block.summary}
                </div>

                {block.formulas && block.formulas.length > 0 && (
                  <div className="rounded-lg bg-white border border-slate-200/90 px-3 sm:px-4 py-2.5 space-y-2">
                    {block.formulas.map((f, fIdx) => (
                      <div key={fIdx} className="overflow-x-auto thin-scrollbar">
                        {f.label && (
                          <div className="text-[11px] font-bold text-sky-900 mb-0.5">
                            {f.label}
                          </div>
                        )}
                        <MathTex tex={f.tex} display />
                      </div>
                    ))}
                  </div>
                )}

                {block.bullets && block.bullets.length > 0 && (
                  <ul className="space-y-1 pt-0.5">
                    {block.bullets.map((b, bIdx) => (
                      <li
                        key={bIdx}
                        className="flex items-start gap-2 text-xs sm:text-sm text-slate-700 leading-relaxed"
                      >
                        <span className="text-sky-700 font-bold leading-5 shrink-0">
                          ・
                        </span>
                        <span className="min-w-0">{b}</span>
                      </li>
                    ))}
                  </ul>
                )}

                {block.note && (
                  <div className="rounded-lg bg-amber-50/80 border border-amber-200 px-3 py-2 text-xs text-amber-950 leading-relaxed">
                    {block.note}
                  </div>
                )}
              </div>
            ))}
          </div>
        )
      )}
    </section>
  );
};
