import type { ReactNode } from 'react';
import { MathTex } from '../components/common/MathTex';

export type ReferenceTableCategoryId = 'constants' | 'losses' | 'potential' | 'exam';

export interface ReferenceTableCategoryMeta {
  id: ReferenceTableCategoryId;
  label: string;
  badgeBgClass: string;
  borderClass: string;
  accentTextClass: string;
}

export const REFERENCE_TABLE_CATEGORIES: ReferenceTableCategoryMeta[] = [
  {
    id: 'constants',
    label: '物理定数・物性値',
    badgeBgClass: 'bg-sky-800',
    borderClass: 'border-sky-800',
    accentTextClass: 'text-sky-950',
  },
  {
    id: 'losses',
    label: '管路損失・無次元数',
    badgeBgClass: 'bg-teal-700',
    borderClass: 'border-teal-700',
    accentTextClass: 'text-teal-950',
  },
  {
    id: 'potential',
    label: 'ポテンシャル流れ',
    badgeBgClass: 'bg-purple-700',
    borderClass: 'border-purple-700',
    accentTextClass: 'text-purple-950',
  },
  {
    id: 'exam',
    label: '定期試験傾向・SI換算',
    badgeBgClass: 'bg-amber-700',
    borderClass: 'border-amber-700',
    accentTextClass: 'text-amber-950',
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
 * 流体力学 頻出数表データ（講義ノート・演習プリント・定期試験過去問準拠）
 */
export const REFERENCE_TABLES: ReferenceTableDef[] = [
  {
    id: 'ref-constants',
    numberCircle: '①',
    category: 'constants',
    title: '演習・定期試験の標準参考物理定数一覧',
    sourceBadge: '講義ノート・演習・定期試験',
    keywords: ['定数', '大気圧', '重力加速度', '密度', '粘性係数', '動粘性係数', '水銀', '空気', '水'],
    leadNotes: (
      <p className="text-xs print:text-[7.2pt] text-slate-600">
        ※年度・演習回により <MathTex tex="g = 9.8" /> と <MathTex tex="9.81" />、<MathTex tex="p_0 = 1.01\times 10^5" /> と <MathTex tex="1.013\times 10^5" /> の揺れがあるため、問題文の指定値を最優先してください。
      </p>
    ),
    headers: [
      { label: '物理量', align: 'left' },
      { label: '記号', align: 'center' },
      { label: '標準値', align: 'center' },
      { label: '単位・備考', align: 'left' },
    ],
    rows: [
      {
        cells: ['大気圧', <MathTex tex="p_0" />, <MathTex tex="1.01 \times 10^5" />, 'Pa（1.0 atm。第1回系は 1.013×10⁵ Pa）'],
        searchText: '大気圧 p0 1.01 1.013 atm Pa',
      },
      {
        cells: ['重力加速度', <MathTex tex="g" />, <MathTex tex="9.8\;/\;9.81" />, 'm/s²（定期試験は 9.8、2022〜2023演習は 9.81 が多い）'],
        searchText: '重力加速度 g 9.8 9.81',
        highlightImportant: true,
      },
      {
        cells: ['水の密度', <MathTex tex="\rho_w" />, <MathTex tex="1.0 \times 10^3" />, 'kg/m³（1000 kg/m³）'],
        searchText: '水の密度 ρw 1000 1.0e3',
      },
      {
        cells: ['水銀の密度（比重）', <MathTex tex="\rho_{\mathrm{Hg}}\;(s_{\mathrm{Hg}})" />, <MathTex tex="13.6 \times 10^3\;(13.6)" />, 'kg/m³'],
        searchText: '水銀 密度 比重 ρHg sHg 13.6',
        highlightImportant: true,
      },
      {
        cells: ['空気の密度', <MathTex tex="\rho_{\mathrm{air}}" />, <MathTex tex="1.2" />, 'kg/m³（標準状態 1.292 kg/m³）'],
        searchText: '空気 密度 ρair 1.2',
      },
      {
        cells: ['水の粘性係数', <MathTex tex="\mu_w" />, <MathTex tex="1.0 \times 10^{-3}" />, 'Pa·s'],
        searchText: '水 粘性係数 μw 1.0e-3',
      },
      {
        cells: ['空気の粘性係数', <MathTex tex="\mu_{\mathrm{air}}" />, <MathTex tex="18.2 \times 10^{-6}" />, 'Pa·s（講義ノート 293 K は 1.8×10⁻⁵）'],
        searchText: '空気 粘性係数 μair 18.2e-6 1.8e-5',
      },
      {
        cells: ['水の動粘性係数', <MathTex tex="\nu_w" />, <MathTex tex="1.0 \times 10^{-6}" />, 'm²/s（定期試験 問1 標準値）'],
        searchText: '水 動粘性係数 νw 1.0e-6',
        highlightImportant: true,
      },
      {
        cells: ['空気の動粘性係数', <MathTex tex="\nu_a" />, <MathTex tex="1.5 \times 10^{-5}" />, 'm²/s（定期試験 問1 標準値。ν_a/ν_w = 15）'],
        searchText: '空気 動粘性係数 νa 1.5e-5',
        highlightImportant: true,
      },
    ],
  },
  {
    id: 'ref-lecture-props',
    numberCircle: '②',
    category: 'constants',
    title: '講義ノート記載の代表物性値（293 K）',
    sourceBadge: '講義ノート 第2回 p.1, p.3',
    keywords: ['293K', 'グリセリン', '体積弾性率', 'Ev', '粘性係数', '水', '空気'],
    headers: [
      { label: '流体', align: 'left' },
      { label: <>粘性係数 <MathTex tex="\mu\,[\text{Pa}\cdot\text{s}]" /></>, align: 'center' },
      { label: <>動粘性係数 <MathTex tex="\nu\,[\text{m}^2/\text{s}]" /></>, align: 'center' },
      { label: <>体積弾性率 <MathTex tex="E_v\,[\text{Pa}]" /></>, align: 'center' },
    ],
    rows: [
      {
        cells: ['グリセリン', <MathTex tex="1.0 \times 10^0" />, '（未記載）', '（未記載）'],
        searchText: 'グリセリン 粘性係数 1.0',
      },
      {
        cells: ['水', <MathTex tex="1.0\times 10^{-3}\;\text{※}" />, <MathTex tex="1.0 \times 10^{-6}" />, <MathTex tex="2.2 \times 10^9" />],
        searchText: '水 粘性係数 動粘性係数 体積弾性率 Ev 2.2e9',
      },
      {
        cells: ['空気', <MathTex tex="1.8 \times 10^{-5}" />, <MathTex tex="1.5 \times 10^{-5}" />, <MathTex tex="1.4 \times 10^5" />],
        searchText: '空気 粘性係数 動粘性係数 体積弾性率 Ev 1.4e5',
      },
    ],
    footerNotes: (
      <p className="text-[11px] text-slate-600">
        ※講義ノート p.1 の手書きは 1.5×10⁻³ にも見えますが、293 K（20℃）の水の粘性係数・演習プリント標準値は 1.0×10⁻³ Pa·s です。
      </p>
    ),
  },
  {
    id: 'ref-pipe-losses',
    numberCircle: '③',
    category: 'losses',
    title: '管路の各種損失ヘッド・無次元数まとめ',
    sourceBadge: '講義ノート 第8〜10回 p.27〜36',
    keywords: ['管摩擦', '急拡大', '急縮小', '拡がり管', '入口損失', 'ベンド', 'エルボ', 'フルード数', 'マッハ数', 'レイノルズ数'],
    headers: [
      { label: '項目', align: 'left' },
      { label: '講義ノートの公式', align: 'left' },
      { label: '係数・備考', align: 'left' },
    ],
    rows: [
      {
        cells: ['管摩擦損失（ダルシー・ワイズバッハ）', <MathTex tex="h_f = \lambda \dfrac{l}{d}\dfrac{u_m^2}{2g}" />, <>層流：<MathTex tex="\lambda = 64/Re" />（乱流はムーディ線図）</>],
        searchText: '管摩擦損失 ダルシー ワイズバッハ λ 64/Re ムーディ',
        highlightImportant: true,
      },
      {
        cells: ['(1) 急拡大管の損失', <MathTex tex="h_{\mathrm{expansion}} = \zeta \dfrac{(u_1 - u_2)^2}{2g}" />, <MathTex tex="\zeta \simeq 1" />],
        searchText: '急拡大管 急拡大 損失 ζ 1',
      },
      {
        cells: ['(2) 急縮小管の損失', <MathTex tex="h_{\mathrm{shrink}} = \zeta \dfrac{u_2^2}{2g}" />, <><MathTex tex="\zeta = (1/C_c - 1)^2,\; C_c = A_0/A_2" /></>],
        searchText: '急縮小管 急縮小 収縮係数 Cc',
      },
      {
        cells: ['(3) 拡がり管（ゆるやかに拡大）', <MathTex tex="h = \zeta \dfrac{u_2^2}{2g}\;\text{（講義表記）}" />, <>角度 <MathTex tex="5\sim 6^\circ" /> で極小 <MathTex tex="\zeta=0.135" />、<MathTex tex="60^\circ" /> 極大、<MathTex tex="180^\circ" /> で 1</>],
        searchText: '拡がり管 ゆるやかに拡大 0.135 60度',
      },
      {
        cells: ['(4) ゆるやかに縮小', '損失なし', '講義ノート p.35'],
        searchText: 'ゆるやかに縮小 損失なし',
      },
      {
        cells: ['(5) 入口・(6) ベンド／エルボ・弁', <MathTex tex="h_{\square} = \zeta_{\square} \dfrac{u^2}{2g}" />, '「各種損失係数 × 速度ヘッド」の統一形で覚える'],
        searchText: '入口損失 ベンド管 エルボ管 弁 ζe ζE ζV',
        highlightImportant: true,
      },
      {
        cells: ['無次元数（講義ノート定義）', <MathTex tex="Re = \dfrac{UL}{\nu},\; M = \dfrac{U}{c},\; Fr = \dfrac{U^2}{gL}" />, '※フルード数は講義固有で平方根なし定義（p.28）'],
        searchText: '無次元数 レイノルズ数 マッハ数 フルード数 ウェーバー数 クヌッセン数 Fr',
        highlightImportant: true,
      },
    ],
  },
  {
    id: 'ref-potential',
    numberCircle: '④',
    category: 'potential',
    title: '基本ポテンシャル流れ・複素速度ポテンシャル一覧',
    sourceBadge: '講義ノート 第12〜14回 p.49〜無番号',
    isLargeTable: true,
    keywords: ['複素ポテンシャル', '一様流', 'わき出し', '吸い込み', '渦', '二重わき出し', '円柱', 'よどみ点'],
    headers: [
      { label: '流れの種類', align: 'left' },
      { label: <>複素ポテンシャル <MathTex tex="W(z)" /></>, align: 'left' },
      { label: <>速度ポテンシャル <MathTex tex="\phi" /></>, align: 'left' },
      { label: <>流れ関数 <MathTex tex="\psi" /></>, align: 'left' },
    ],
    rows: [
      {
        cells: ['一様流（x軸正方向）', <MathTex tex="Uz" />, <MathTex tex="Ux = Ur\cos\theta" />, <MathTex tex="Uy = Ur\sin\theta" />],
        searchText: '一様流 Uz Ur cos sin',
      },
      {
        cells: ['わき出し (m>0)／吸い込み (m<0)', <MathTex tex="\dfrac{m}{2\pi}\ln z" />, <MathTex tex="\dfrac{m}{2\pi}\ln r" />, <MathTex tex="\dfrac{m}{2\pi}\theta" />],
        searchText: 'わき出し 吸い込み source sink m/2π ln',
      },
      {
        cells: ['一様流＋わき出し（ランキン半体）', <MathTex tex="Uz + \dfrac{m}{2\pi}\ln z" />, <MathTex tex="Ur\cos\theta + \dfrac{m}{2\pi}\ln r" />, <MathTex tex="Ur\sin\theta + \dfrac{m}{2\pi}\theta" />],
        searchText: '一様流 わき出し ランキン半体 よどみ点 -m/2πU',
      },
      {
        cells: ['渦（循環 Γ = 2πk, 反時計回り正）', <MathTex tex="-ik\ln z = -i\dfrac{\Gamma}{2\pi}\ln z" />, <MathTex tex="\dfrac{\Gamma}{2\pi}\theta" />, <MathTex tex="-\dfrac{\Gamma}{2\pi}\ln r" />],
        searchText: '渦 循環 Γ -ik ln z',
      },
      {
        cells: ['二重わき出し（doublet, k = ma/π）', <MathTex tex="\dfrac{k}{z}" />, <MathTex tex="\dfrac{k}{r}\cos\theta" />, <MathTex tex="-\dfrac{k}{r}\sin\theta" />],
        searchText: '二重わき出し doublet k/z',
      },
      {
        cells: ['一様流中の円柱（半径 a, k = Ua²）', <MathTex tex="U\!\left(z + \dfrac{a^2}{z}\right)" />, <MathTex tex="U\!\left(1 + \dfrac{a^2}{r^2}\right)r\cos\theta" />, <MathTex tex="U\!\left(1 - \dfrac{a^2}{r^2}\right)r\sin\theta" />],
        searchText: '円柱まわり 円柱 a^2/z ダランベール',
        highlightImportant: true,
      },
      {
        cells: ['循環 −Γ をもつ円柱まわり流れ', <MathTex tex="U\!\left(z + \dfrac{a^2}{z}\right) - \dfrac{\Gamma}{2\pi i}\ln z" />, <MathTex tex="U\!\left(1+\dfrac{a^2}{r^2}\right)r\cos\theta - \dfrac{\Gamma}{2\pi}\theta" />, <MathTex tex="U\!\left(1-\dfrac{a^2}{r^2}\right)r\sin\theta + \dfrac{\Gamma}{2\pi}\ln r" />],
        searchText: '循環 円柱 揚力 クッタ ジューコフスキー 4πaU',
        highlightImportant: true,
      },
    ],
  },
  {
    id: 'ref-si-prefix',
    numberCircle: '⑤',
    category: 'exam',
    title: '共通 SI 接頭辞・頻出単位換算表',
    sourceBadge: '全回共通',
    keywords: ['SI', '接頭辞', '換算', 'MPa', 'Pa', 'kPa', 'mm', 'km/h', 'rpm'],
    headers: [
      { label: '換算・接頭辞', align: 'left' },
      { label: '記号', align: 'center' },
      { label: '換算式・倍率', align: 'center' },
    ],
    rows: [
      { cells: ['ギガ / メガ / キロ', 'G / M / k', <MathTex tex="10^9 \; / \; 10^6 \; / \; 10^3" />], searchText: 'ギガ メガ キロ G M k MPa kPa' },
      { cells: ['ミリ / マイクロ', 'm / μ', <MathTex tex="10^{-3} \; / \; 10^{-6}" />], searchText: 'ミリ マイクロ m μ mm μm' },
      { cells: ['時速 → 秒速', 'km/h → m/s', <MathTex tex="\div 3.6" />], searchText: '時速 km/h m/s 3.6' },
      { cells: ['毎分流量 → 毎秒流量', 'm³/min → m³/s', <MathTex tex="\div 60" />], searchText: '流量 m3/min m3/s 60' },
      { cells: ['動粘性係数（mm²/s）', 'mm²/s → m²/s', <MathTex tex="\times 10^{-6}" />], searchText: '動粘性係数 mm2/s m2/s 10^-6' },
      { cells: ['回転数 ↔ 角速度', 'rpm ↔ rad/s', <MathTex tex="n = \dfrac{60\omega}{2\pi},\quad \omega = \dfrac{2\pi n}{60}" />], searchText: '回転数 rpm rad/s 角速度' },
    ],
  },
];
