import React from 'react';
import { Clock, FolderInput, Waves } from 'lucide-react';

export interface ComingSoonCardProps {
  id?: string;
  badgeLabel?: string;
  title: string;
  description: string;
  plannedItems?: string[];
  accent?: 'sky' | 'teal' | 'indigo';
}

const ACCENT_STYLES: Record<
  NonNullable<ComingSoonCardProps['accent']>,
  {
    border: string;
    iconBg: string;
    iconText: string;
    badge: string;
    bullet: string;
  }
> = {
  sky: {
    border: 'border-sky-200',
    iconBg: 'bg-sky-50 border-sky-200',
    iconText: 'text-sky-700',
    badge: 'bg-sky-100 text-sky-900 border-sky-200',
    bullet: 'bg-sky-500',
  },
  teal: {
    border: 'border-teal-200',
    iconBg: 'bg-teal-50 border-teal-200',
    iconText: 'text-teal-700',
    badge: 'bg-teal-100 text-teal-900 border-teal-200',
    bullet: 'bg-teal-500',
  },
  indigo: {
    border: 'border-indigo-200',
    iconBg: 'bg-indigo-50 border-indigo-200',
    iconText: 'text-indigo-700',
    badge: 'bg-indigo-100 text-indigo-900 border-indigo-200',
    bullet: 'bg-indigo-500',
  },
};

/**
 * コンテンツ準備中表示用カード
 * 講義資料（_materials/）の投入待ちセクションで使用します。
 */
export const ComingSoonCard: React.FC<ComingSoonCardProps> = ({
  id,
  badgeLabel = '準備中',
  title,
  description,
  plannedItems,
  accent = 'sky',
}) => {
  const style = ACCENT_STYLES[accent];

  return (
    <section
      id={id}
      className={`scroll-mt-44 lg:scroll-mt-36 rounded-2xl bg-white border ${style.border} shadow-sm p-6 sm:p-8 space-y-5`}
    >
      <div className="flex flex-col sm:flex-row sm:items-start gap-4">
        <div
          className={`w-12 h-12 rounded-2xl border ${style.iconBg} ${style.iconText} flex items-center justify-center shrink-0`}
        >
          <Waves className="w-6 h-6" />
        </div>

        <div className="space-y-2 min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <span
              className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full border text-xs font-bold ${style.badge}`}
            >
              <Clock className="w-3.5 h-3.5" />
              {badgeLabel}
            </span>
          </div>

          <h3 className="text-base sm:text-lg font-extrabold text-navy-900 leading-snug">
            {title}
          </h3>

          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
            {description}
          </p>
        </div>
      </div>

      {plannedItems && plannedItems.length > 0 && (
        <div className="rounded-xl bg-slate-50 border border-slate-200 p-4 space-y-2">
          <div className="text-xs font-bold text-slate-700">収録予定の内容</div>
          <ul className="space-y-1.5 text-xs sm:text-sm text-slate-600">
            {plannedItems.map((item) => (
              <li key={item} className="flex items-start gap-2">
                <span
                  className={`mt-2 w-1.5 h-1.5 rounded-full shrink-0 ${style.bullet}`}
                  aria-hidden="true"
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      )}

      <div className="flex items-start gap-2 rounded-xl bg-amber-50/80 border border-amber-200 px-4 py-3 text-xs text-amber-950 leading-relaxed">
        <FolderInput className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
        <p>
          講義資料・過去問（<code className="font-mono font-semibold">_materials/</code>
          ）が未投入のため現在準備中です。資料を追加し次第、教授指定の記号・係数・解法手順に準拠した内容を作成します。
        </p>
      </div>
    </section>
  );
};
