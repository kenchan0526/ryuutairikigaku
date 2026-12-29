import type { ReactNode } from 'react';

export interface StepGuideStep {
  stepLabel: string;
  title: string;
  inputsAndRefs: ReactNode;
  formulas?: ReactNode;
  output: ReactNode;
  caution?: ReactNode;
}

export interface StepGuideMiniTable {
  title: string;
  caption?: string;
  headers: ReactNode[];
  rows: ReactNode[][];
}

export interface StepGuideField {
  id: string;
  circleNumber: string;
  shortLabel: string;
  title: string;
  badgeBgClass: string;
  borderClass: string;
  softBgClass: string;
  accentTextClass: string;
  applicableScenes: ReactNode;
  references: string[];
  symbolNote?: ReactNode;
  steps: StepGuideStep[];
  miniTables?: StepGuideMiniTable[];
}

/**
 * 再現性ステップ解法まとめ（流体力学・現在準備中）
 * _materials/ に講義資料・過去問を追加後、全分野の再現手順をここへ差し込んでください。
 * すべての数式は <MathTex /> で描画（生テキスト数式不使用）。
 */
export const STEP_GUIDE_FIELDS: StepGuideField[] = [
  {
    id: 'sg-prep',
    circleNumber: '①',
    shortLabel: '準備中',
    title: '流体力学 再現性ステップ解法（現在準備中）',
    badgeBgClass: 'bg-sky-700',
    borderClass: 'border-sky-700',
    softBgClass: 'bg-sky-50/50',
    accentTextClass: 'text-sky-950',
    applicableScenes:
      '講義配布資料・過去問を _materials/ に追加後、流体力学の全計算・設計分野ごとの再現性ステップ手順をここに収録します。',
    references: ['講義配布資料・教科書（_materials/ 未投入・準備中）'],
    steps: [
      {
        stepLabel: 'STEP 1',
        title: '講義資料の追加待ち（準備中）',
        inputsAndRefs: (
          <>
            リポジトリ内の <code className="font-mono">_materials/</code>{' '}
            フォルダへ講義スライド・配布プリント・過去問PDFなどを配置してください。
          </>
        ),
        output:
          '資料投入後、教授指定の記号・係数・丸め規則に準拠した分野別ステップ解法を公開します。',
        caution:
          '手元資料がない状態では近似条件・係数を推測で記載せず、すべて「準備中／原本参照」としています。',
      },
    ],
  },
];
