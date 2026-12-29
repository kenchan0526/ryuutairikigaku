import type { ReactNode } from 'react';
import { MathTex } from '../components/common/MathTex';

export type ReferenceTableCategoryId = 'basics' | 'properties';

export interface ReferenceTableCategoryMeta {
  id: ReferenceTableCategoryId;
  label: string;
  badgeBgClass: string;
  borderClass: string;
  accentTextClass: string;
}

export const REFERENCE_TABLE_CATEGORIES: ReferenceTableCategoryMeta[] = [
  {
    id: 'basics',
    label: '収録予定・案内（準備中）',
    badgeBgClass: 'bg-sky-800',
    borderClass: 'border-sky-800',
    accentTextClass: 'text-sky-950',
  },
  {
    id: 'properties',
    label: '共通SI接頭辞（参考）',
    badgeBgClass: 'bg-teal-700',
    borderClass: 'border-teal-700',
    accentTextClass: 'text-teal-950',
  },
];

export interface ReferenceTableHeader {
  label: ReactNode;
  align?: 'left' | 'center' | 'right';
}

export interface ReferenceTableRow {
  cells: (string | ReactNode)[];
  searchText: string;
  highlightImportant?: boolean;
}

export interface ReferenceTableDef {
  id: string;
  numberCircle: string;
  category: ReferenceTableCategoryId;
  title: string;
  sourceBadge: string;
  isLargeTable?: boolean;
  leadNotes?: ReactNode;
  headers: ReferenceTableHeader[];
  rows: ReferenceTableRow[];
  footerNotes?: ReactNode;
  keywords: string[];
}

export function normalizeTableQuery(input: string): string {
  return input
    .normalize('NFKC')
    .toLowerCase()
    .replace(/[−ー―]/g, '-')
    .replace(/[＝]/g, '=')
    .replace(/\s+/g, ' ')
    .trim();
}

function compactText(text: string): string {
  return normalizeTableQuery(text).replace(/[\s.]/g, '');
}

export function matchesTableQuery(haystack: string, rawQuery: string): boolean {
  const q = normalizeTableQuery(rawQuery);
  if (!q) return true;
  if (normalizeTableQuery(haystack).includes(q)) return true;
  const qCompact = compactText(q);
  if (!qCompact) return true;
  return compactText(haystack).includes(qCompact);
}

export function filterReferenceTable(
  table: ReferenceTableDef,
  rawQuery: string
): { matchedTable: boolean; matchedRowIndices: number[] } {
  const q = normalizeTableQuery(rawQuery);
  if (!q) {
    return {
      matchedTable: true,
      matchedRowIndices: table.rows.map((_, idx) => idx),
    };
  }

  const matchedRowIndices: number[] = [];
  table.rows.forEach((row, idx) => {
    if (matchesTableQuery(row.searchText, q)) {
      matchedRowIndices.push(idx);
    }
  });

  if (matchedRowIndices.length > 0) {
    return { matchedTable: true, matchedRowIndices };
  }

  const metaHaystack = [table.title, table.sourceBadge, ...table.keywords].join(
    ' '
  );
  if (matchesTableQuery(metaHaystack, q)) {
    return {
      matchedTable: true,
      matchedRowIndices: table.rows.map((_, idx) => idx),
    };
  }

  return { matchedTable: false, matchedRowIndices: [] };
}

/**
 * 流体力学 頻出数表データ
 * _materials/ 未投入のため、講義資料固有の物性値・係数表は「準備中（原本参照）」としています。
 */
export const REFERENCE_TABLES: ReferenceTableDef[] = [
  {
    id: 'ref-prep-status',
    numberCircle: '①',
    category: 'basics',
    title: '流体力学 頻出数表・係数一覧【準備中】',
    sourceBadge: '準備中（原本参照）',
    keywords: ['準備中', '物性値', '密度', '粘性係数', '損失係数', '管摩擦係数', '無次元数'],
    leadNotes: (
      <p className="text-xs print:text-[7.2pt] text-slate-600">
        ※現在 <code className="font-mono">_materials/</code>{' '}
        に講義配布資料が未投入のため、具体的な数値・近似条件は記載していません。資料追加後に教科書・講義資料準拠の数表へ更新します。
      </p>
    ),
    headers: [
      { label: '収録予定カテゴリ', align: 'left' },
      { label: '主な項目（予定）', align: 'left' },
      { label: '状態', align: 'center' },
    ],
    rows: [
      {
        cells: ['流体物性値', '密度・粘性係数・動粘性係数ほか', '準備中（原本参照）'],
        searchText: '流体物性値 物性値 密度 粘性係数 動粘性係数 準備中',
        highlightImportant: true,
      },
      {
        cells: ['管路損失係数・管摩擦係数', '摩擦損失係数・局所損失係数ほか', '準備中（原本参照）'],
        searchText: '管路損失係数 損失係数 管摩擦係数 摩擦 準備中',
      },
      {
        cells: ['無次元数・判定基準', '流れの判定基準・代表長さの定義ほか', '準備中（原本参照）'],
        searchText: '無次元数 層流 乱流 判定基準 代表長さ 準備中',
      },
    ],
  },
  {
    id: 'ref-si-prefix',
    numberCircle: '②',
    category: 'properties',
    title: '共通 SI 接頭辞（国際単位系・参考）',
    sourceBadge: '国際標準（参考）',
    keywords: ['SI', '接頭辞', '換算', 'MPa', 'Pa', 'kPa', 'mm'],
    headers: [
      { label: '接頭辞', align: 'left' },
      { label: '記号', align: 'center' },
      { label: '倍率', align: 'center' },
    ],
    rows: [
      {
        cells: ['メガ', 'M', <MathTex tex="10^6" />],
        searchText: 'メガ M 10^6 MPa',
      },
      {
        cells: ['キロ', 'k', <MathTex tex="10^3" />],
        searchText: 'キロ k 10^3 kPa',
      },
      {
        cells: ['ミリ', 'm', <MathTex tex="10^{-3}" />],
        searchText: 'ミリ m 10^-3 mm',
      },
      {
        cells: ['マイクロ', 'μ', <MathTex tex="10^{-6}" />],
        searchText: 'マイクロ μ 10^-6 μm',
      },
    ],
  },
];
