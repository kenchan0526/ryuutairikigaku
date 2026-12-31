import React, { useMemo, useState } from 'react';
import {
  ArrowRight,
  Bookmark,
  BookmarkCheck,
  BookmarkX,
  CheckCircle2,
  Circle,
  Filter,
  Trash2,
} from 'lucide-react';
import type { ChapterId, SearchCatalogEntry } from '../../types/content';
import { CHAPTERS_META } from '../../data/chaptersMeta';
import { getReviewableEntriesByIds } from '../../data/searchIndex';
import { useReviewMark } from '../../context/ReviewMarkContext';

export interface ReviewListViewProps {
  onJumpToItem: (chapterId: ChapterId, itemId: string) => void;
  onSelectChapter: (chapterId: ChapterId) => void;
}

/**
 * 復習リストビュー（章別集計・未復習のみ絞り込み・復習完了チェック対応）
 */
const ReviewListViewInner: React.FC<ReviewListViewProps> = ({
  onJumpToItem,
  onSelectChapter,
}) => {
  const {
    markedIds,
    isCompleted,
    toggleCompleted,
    removeMark,
    clearAllMarks,
  } = useReviewMark();
  const [selectedChapter, setSelectedChapter] = useState<'all' | ChapterId>(
    'all'
  );
  const [onlyUnreviewed, setOnlyUnreviewed] = useState(false);
  const [confirmClearAll, setConfirmClearAll] = useState(false);

  const markedEntries = useMemo(
    () => getReviewableEntriesByIds(markedIds),
    [markedIds]
  );

  // 章別集計（全6章分）
  const chapterStats = useMemo(() => {
    const map = new Map<
      ChapterId,
      { total: number; completed: number; unreviewed: number }
    >();
    for (const ch of CHAPTERS_META) {
      map.set(ch.id, { total: 0, completed: 0, unreviewed: 0 });
    }
    for (const entry of markedEntries) {
      const stat = map.get(entry.chapterId);
      if (!stat) continue;
      stat.total += 1;
      if (isCompleted(entry.id)) {
        stat.completed += 1;
      } else {
        stat.unreviewed += 1;
      }
    }
    return map;
  }, [markedEntries, isCompleted]);

  const totalCompleted = useMemo(
    () => markedEntries.filter((e) => isCompleted(e.id)).length,
    [markedEntries, isCompleted]
  );
  const totalUnreviewed = markedEntries.length - totalCompleted;

  const activeFilter: 'all' | ChapterId =
    selectedChapter !== 'all' &&
    (chapterStats.get(selectedChapter)?.total ?? 0) === 0
      ? 'all'
      : selectedChapter;

  const filteredEntries = useMemo(() => {
    return markedEntries.filter((e) => {
      if (activeFilter !== 'all' && e.chapterId !== activeFilter) return false;
      if (onlyUnreviewed && isCompleted(e.id)) return false;
      return true;
    });
  }, [markedEntries, activeFilter, onlyUnreviewed, isCompleted]);

  const groupedSections = useMemo(() => {
    const groups: {
      chapter: (typeof CHAPTERS_META)[number];
      items: SearchCatalogEntry[];
    }[] = [];

    for (const ch of CHAPTERS_META) {
      const items = filteredEntries.filter((e) => e.chapterId === ch.id);
      if (items.length > 0) {
        groups.push({ chapter: ch, items });
      }
    }
    return groups;
  }, [filteredEntries]);

  const handleConfirmClear = () => {
    clearAllMarks();
    setConfirmClearAll(false);
    setSelectedChapter('all');
    setOnlyUnreviewed(false);
  };

  return (
    <div className="space-y-6">
      {/* バナー */}
      <section className="rounded-2xl bg-gradient-to-br from-navy-900 via-navy-800 to-amber-900 text-white p-5 sm:p-8 shadow-md relative overflow-hidden">
        <div
          className="pointer-events-none absolute -right-10 -top-10 w-48 h-48 rounded-full border-[16px] border-white/10"
          aria-hidden="true"
        />
        <div className="relative z-10 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div className="space-y-2">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-amber-400/25 border border-amber-200/40 text-amber-100">
                <BookmarkCheck className="w-3.5 h-3.5" />
                REVIEW LIST ／ 全章横断
              </span>
              <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-bold bg-white/15 text-white">
                計 {markedEntries.length}件（未復習 {totalUnreviewed} ／ 完了 {totalCompleted}）
              </span>
            </div>
            <h2 className="text-xl sm:text-2xl lg:text-3xl font-extrabold tracking-tight leading-snug">
              復習リスト（あとで復習）
            </h2>
            <p className="text-xs sm:text-sm text-slate-200 leading-relaxed max-w-3xl">
              各問題・語句カードで「あとで復習」をONにした項目を章別に集計・管理できます。復習完了チェックや「未復習のみ」絞り込みはブラウザの localStorage に自動保存されます。
            </p>
          </div>
        </div>
      </section>

      {/* 章別集計サマリー（全6章） */}
      <section className="bg-white rounded-2xl border border-slate-200 shadow-sm p-4 sm:p-5 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="text-xs sm:text-sm font-extrabold text-navy-900">
            章別集計（クリックで該当章へ絞り込み）
          </h3>
          <span className="text-[11px] font-semibold text-slate-500">
            未復習 {totalUnreviewed}件 ／ 復習完了 {totalCompleted}件
          </span>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2">
          {CHAPTERS_META.map((ch) => {
            const stat = chapterStats.get(ch.id) ?? {
              total: 0,
              completed: 0,
              unreviewed: 0,
            };
            const isActive = activeFilter === ch.id;
            return (
              <button
                key={ch.id}
                type="button"
                disabled={stat.total === 0}
                onClick={() =>
                  setSelectedChapter(isActive ? 'all' : ch.id)
                }
                className={`rounded-xl border p-2.5 text-left transition-all cursor-pointer disabled:opacity-55 disabled:cursor-default ${
                  isActive
                    ? 'bg-amber-50 border-amber-400 shadow-sm'
                    : 'bg-slate-50/70 border-slate-200 hover:bg-slate-100/80'
                }`}
              >
                <div className="flex items-center justify-between gap-1 mb-1">
                  <span
                    className={`inline-flex items-center px-1.5 py-0.5 rounded text-[10px] font-bold text-white ${ch.badgeBgClass}`}
                  >
                    {ch.numberLabel}
                  </span>
                  <span className="text-xs font-extrabold text-navy-900">
                    {stat.total}件
                  </span>
                </div>
                <div className="text-[11px] font-semibold text-slate-700 truncate">
                  {ch.shortTitle ?? ch.title}
                </div>
                <div className="text-[10px] text-slate-500 mt-0.5">
                  未復習 {stat.unreviewed} ／ 完了 {stat.completed}
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* 空状態 */}
      {markedEntries.length === 0 ? (
        <section className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 sm:p-10 text-center space-y-5">
          <div className="mx-auto w-14 h-14 rounded-2xl bg-amber-50 border border-amber-200 flex items-center justify-center text-amber-600">
            <Bookmark className="w-7 h-7" />
          </div>
          <div className="space-y-2 max-w-lg mx-auto">
            <h3 className="text-base sm:text-lg font-extrabold text-navy-900">
              あとで復習にマークされた問題はまだありません
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              各問題の右上にある「あとで復習」ボタンをクリックすると、苦手な問題や直前に確認したい語句だけを章横断でここに一覧表示できます。
            </p>
          </div>

          <div className="pt-2 space-y-2.5">
            <div className="text-xs font-bold text-slate-500">
              章を開いて問題をマークする
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 max-w-2xl mx-auto">
              {CHAPTERS_META.map((ch) => (
                <button
                  key={ch.id}
                  type="button"
                  onClick={() => onSelectChapter(ch.id)}
                  className="flex items-center gap-2 px-3 py-2.5 rounded-xl bg-slate-50 border border-slate-200 hover:border-blue-300 hover:bg-blue-50/50 transition-colors text-left cursor-pointer min-w-0"
                >
                  <span
                    className={`inline-flex items-center px-1.5 py-0.5 rounded text-[10px] font-bold text-white shrink-0 ${ch.badgeBgClass}`}
                  >
                    {ch.numberLabel}
                  </span>
                  <span className="text-xs font-semibold text-navy-900 truncate">
                    {ch.shortTitle ?? ch.title}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </section>
      ) : (
        <div className="space-y-6">
          {/* フィルタ・未復習のみトグル・一括解除バー */}
          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
            <div className="flex flex-wrap items-center gap-1.5">
              <button
                type="button"
                onClick={() => setSelectedChapter('all')}
                className={`px-3 py-1.5 rounded-full text-xs font-bold border transition-colors cursor-pointer ${
                  activeFilter === 'all'
                    ? 'bg-navy-800 text-white border-navy-800'
                    : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                }`}
              >
                すべて ({markedEntries.length})
              </button>

              <button
                type="button"
                onClick={() => setOnlyUnreviewed((prev) => !prev)}
                aria-pressed={onlyUnreviewed}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold border transition-colors cursor-pointer ${
                  onlyUnreviewed
                    ? 'bg-emerald-600 text-white border-emerald-600 shadow-sm'
                    : 'bg-emerald-50 text-emerald-900 border-emerald-200 hover:bg-emerald-100'
                }`}
              >
                <Filter className="w-3.5 h-3.5" />
                <span>未復習のみ ({totalUnreviewed})</span>
              </button>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              {!confirmClearAll ? (
                <button
                  type="button"
                  onClick={() => setConfirmClearAll(true)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold text-rose-700 bg-rose-50 border border-rose-200 hover:bg-rose-100 transition-colors cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  すべて解除
                </button>
              ) : (
                <div className="flex flex-wrap items-center gap-1.5">
                  <button
                    type="button"
                    onClick={handleConfirmClear}
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-bold text-white bg-rose-600 hover:bg-rose-700 transition-colors cursor-pointer"
                  >
                    本当にすべて解除する
                  </button>
                  <button
                    type="button"
                    onClick={() => setConfirmClearAll(false)}
                    className="px-2.5 py-1.5 rounded-lg text-xs font-semibold text-slate-600 bg-slate-100 hover:bg-slate-200 transition-colors cursor-pointer"
                  >
                    キャンセル
                  </button>
                </div>
              )}
            </div>
          </div>

          {groupedSections.length === 0 ? (
            <div className="bg-white rounded-2xl border border-slate-200 p-8 text-center space-y-2.5">
              <p className="text-sm font-bold text-emerald-800">
                絞り込み条件に該当する未復習の項目はありません！
              </p>
              <button
                type="button"
                onClick={() => {
                  setOnlyUnreviewed(false);
                  setSelectedChapter('all');
                }}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-navy-800 text-white text-xs font-bold hover:bg-navy-700 cursor-pointer"
              >
                すべて表示に戻す
              </button>
            </div>
          ) : (
            <div className="space-y-6">
              {groupedSections.map(({ chapter, items }) => (
                <section key={chapter.id} className="space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b-2 border-slate-200 pb-2">
                    <div className="flex items-center gap-2 min-w-0">
                      <span
                        className={`inline-flex items-center px-2.5 py-0.5 rounded text-xs font-bold text-white shrink-0 ${chapter.badgeBgClass}`}
                      >
                        {chapter.numberLabel}
                      </span>
                      <h3 className="font-extrabold text-navy-900 text-sm sm:text-base truncate">
                        {chapter.title}
                      </h3>
                    </div>
                    <span className="text-xs font-bold text-amber-900 bg-amber-100 px-2.5 py-0.5 rounded-full shrink-0">
                      {items.length}件
                    </span>
                  </div>

                  <div className="grid grid-cols-1 gap-3">
                    {items.map((item) => {
                      const done = isCompleted(item.id);
                      return (
                        <div
                          key={item.id}
                          role="button"
                          tabIndex={0}
                          onClick={() => onJumpToItem(item.chapterId, item.id)}
                          onKeyDown={(e) => {
                            if (e.key === 'Enter' || e.key === ' ') {
                              e.preventDefault();
                              onJumpToItem(item.chapterId, item.id);
                            }
                          }}
                          className={`group bg-white rounded-xl border shadow-sm hover:shadow-md transition-all p-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 cursor-pointer ${
                            done
                              ? 'border-emerald-200 bg-emerald-50/30'
                              : 'border-slate-200 hover:border-amber-400'
                          }`}
                        >
                          <div className="space-y-1.5 min-w-0 flex-1">
                            <div className="flex flex-wrap items-center gap-1.5">
                              <span
                                className={`inline-flex items-center px-2 py-0.5 rounded text-[11px] font-bold text-white shrink-0 ${item.badgeBgClass}`}
                              >
                                {item.chapterLabel}
                              </span>
                              <span className="inline-flex items-center px-2 py-0.5 rounded bg-navy-800 text-white text-[11px] font-bold shrink-0">
                                {item.numberLabel}
                              </span>
                              {done && (
                                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-100 text-emerald-900 border border-emerald-200">
                                  <CheckCircle2 className="w-3 h-3" />
                                  復習完了
                                </span>
                              )}
                              {item.tags.slice(0, 2).map((tag, idx) => (
                                <span
                                  key={idx}
                                  className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-medium bg-slate-100 text-slate-600"
                                >
                                  {tag}
                                </span>
                              ))}
                            </div>
                            <div
                              className={`font-bold text-sm sm:text-base leading-snug group-hover:text-blue-700 transition-colors break-words ${
                                done
                                  ? 'text-slate-500 line-through'
                                  : 'text-navy-900'
                              }`}
                            >
                              {item.title}
                            </div>
                          </div>

                          <div className="flex flex-wrap items-center justify-between sm:justify-end gap-2 shrink-0 pt-2 sm:pt-0 border-t sm:border-t-0 border-slate-100">
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                toggleCompleted(item.id);
                              }}
                              className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-semibold border transition-colors cursor-pointer ${
                                done
                                  ? 'bg-emerald-100 text-emerald-900 border-emerald-300 hover:bg-emerald-200'
                                  : 'bg-white text-slate-700 border-slate-200 hover:bg-emerald-50 hover:border-emerald-300'
                              }`}
                            >
                              {done ? (
                                <>
                                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-700" />
                                  完了済
                                </>
                              ) : (
                                <>
                                  <Circle className="w-3.5 h-3.5 text-slate-400" />
                                  復習完了にする
                                </>
                              )}
                            </button>

                            <span className="inline-flex items-center gap-1 text-xs font-bold text-blue-700 group-hover:translate-x-0.5 transition-transform">
                              移動
                              <ArrowRight className="w-3.5 h-3.5" />
                            </span>

                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                removeMark(item.id);
                              }}
                              aria-label={`${item.numberLabel} の復習マークを解除`}
                              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-semibold text-slate-600 bg-slate-100 hover:bg-rose-50 hover:text-rose-700 border border-slate-200 hover:border-rose-200 transition-colors cursor-pointer"
                            >
                              <BookmarkX className="w-3.5 h-3.5" />
                              解除
                            </button>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </section>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export const ReviewListView = React.memo(ReviewListViewInner);
export default ReviewListView;
