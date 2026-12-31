import React from 'react';
import { TrendingUp } from 'lucide-react';
import { getChapterMeta } from '../data/chaptersMeta';
import { CH6_GLOSSARY_ITEMS, EXAM_TREND_ROWS } from '../data/chapter6';
import { ChapterBanner } from '../components/common/ChapterBanner';
import { GlossaryCard } from '../components/common/GlossaryCard';
import { MathTex } from '../components/common/MathTex';

const Chapter6Inner: React.FC = () => {
  const meta = getChapterMeta('ch6');

  return (
    <div className="space-y-8">
      <ChapterBanner chapter={meta} />

      {/* Section 1：定期試験の出題傾向分析 */}
      <section
        id="ch6-trend"
        className="scroll-mt-44 lg:scroll-mt-36 bg-white rounded-2xl border border-slate-200 shadow-sm p-5 sm:p-6 space-y-4"
      >
        <div className="flex flex-wrap items-center justify-between gap-2 border-b-2 border-amber-600 pb-2.5">
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center justify-center w-7 h-7 rounded-lg bg-amber-600 text-white">
              <TrendingUp className="w-4 h-4" />
            </span>
            <h3 className="font-extrabold text-navy-900 text-base sm:text-lg">
              定期試験（H18〜2022年・60分）の出題傾向と攻略ポイント
            </h3>
          </div>
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-amber-50 border border-amber-200 text-[11px] font-bold text-amber-900">
            過去問10回分＋演習全6回分析
          </span>
        </div>

        <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
          石川仁・福留／西尾担当の定期試験は<strong>ほぼ固定の4〜6大問構成（60分）</strong>です。
          特に「<strong>レイノルズ相似則</strong>」「<strong>ピトー管／ベンチュリ管＋マノメータ</strong>」「<strong>噴流衝突・運動量</strong>」「<strong>渦なし判定＆速度ポテンシャル（またはポンプ管路損失）</strong>」「<strong>用語説明4〜5題</strong>」が繰り返し出題されています。
        </p>

        <div className="overflow-x-auto thin-scrollbar rounded-xl border border-slate-200">
          <table className="min-w-[640px] w-full border-collapse text-xs">
            <thead className="bg-navy-800 text-white">
              <tr>
                <th className="px-3 py-2 text-left font-bold whitespace-nowrap">大問枠</th>
                <th className="px-3 py-2 text-left font-bold">出題テーマ</th>
                <th className="px-3 py-2 text-center font-bold whitespace-nowrap">出題頻度</th>
                <th className="px-3 py-2 text-left font-bold">核となる公式</th>
                <th className="px-3 py-2 text-left font-bold whitespace-nowrap">対策章</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 bg-white text-slate-800">
              {EXAM_TREND_ROWS.map((row, idx) => (
                <tr key={row.slot} className={idx % 2 === 1 ? 'bg-slate-50/70' : ''}>
                  <td className="px-3 py-2 font-bold text-navy-900 whitespace-nowrap">
                    {row.slot}
                  </td>
                  <td className="px-3 py-2 space-y-0.5">
                    <div className="font-semibold text-slate-900">{row.theme}</div>
                    <div className="text-[11px] text-slate-500">{row.years}</div>
                  </td>
                  <td className="px-3 py-2 text-center whitespace-nowrap">
                    <span className="inline-flex items-center px-2 py-0.5 rounded-full bg-amber-100 text-amber-900 font-bold text-[11px]">
                      {row.frequency}
                    </span>
                  </td>
                  <td className="px-3 py-2">
                    <MathTex tex={row.keyFormula} />
                  </td>
                  <td className="px-3 py-2 font-semibold text-sky-800 whitespace-nowrap">
                    {row.chapterRef}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="rounded-xl bg-amber-50/80 border border-amber-200 p-3.5 text-xs text-amber-950 leading-relaxed space-y-1">
          <div className="font-bold">演習モードの使い方（下の Section 2）</div>
          <p>
            ヘッダー右上の「演習モード」を ON にすると、各一問一答カードの解答と重要語句チップがぼかされます。タップまたは Enter キーで個別に開示して暗記チェックができます。
          </p>
        </div>
      </section>

      {/* Section 2：頻出用語・基礎確認 一問一答 */}
      <div className="space-y-4">
        {CH6_GLOSSARY_ITEMS.map((item) => (
          <GlossaryCard key={item.id} item={item} />
        ))}
      </div>
    </div>
  );
};

export const Chapter6 = React.memo(Chapter6Inner);
export default Chapter6;
