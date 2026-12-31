import type { LectureNoteBlock } from '../components/common/LectureNotesSection';
import { MathTex } from '../components/common/MathTex';

/**
 * 講義ノート（第2回〜第14回・全30ページ）の網羅まとめデータ
 * 先生の板書・記号・注記を省かず章別に整理しています。
 */

export const CH1_LECTURE_NOTES: LectureNoteBlock[] = [
  {
    heading: '1. 連続体・密度・比重量・粘性（第2回）',
    pageRef: 'ノート p.1〜2',
    summary: (
      <p>
        取り扱う代表長さ <MathTex tex="L" /> が平均分子間距離より十分大きい領域では、分子・原子を個別に扱わず、密度・速度・圧力などの物理量が急激に変化しない「<strong>連続体</strong>」として扱う。
      </p>
    ),
    formulas: [
      { label: '密度・比重量・動粘性係数', tex: '\\gamma = \\rho g\\;[\\text{N/m}^3],\\qquad \\nu = \\frac{\\mu}{\\rho}\\;[\\text{m}^2/\\text{s}]\\;(\\mu = \\rho\\nu)' },
      { label: '気体の粘性係数と温度（サザーランドの式）', tex: '\\mu = \\mu_0 \\left(\\frac{T}{T_0}\\right)^{3/2} \\frac{T_0 + C}{T + C}' },
    ],
    bullets: [
      <>粘性係数 <MathTex tex="\mu\,[\text{Pa}\cdot\text{s}]" />（293 K）：グリセリン <MathTex tex="1.0\times 10^0" />、水 <MathTex tex="1.0\times 10^{-3}" />（※ノート手書きは 1.5 にも見える）、空気 <MathTex tex="1.8\times 10^{-5}" />。</>,
      <>動粘性係数 <MathTex tex="\nu\,[\text{m}^2/\text{s}]" />：水 <MathTex tex="1.0\times 10^{-6}" />、空気 <MathTex tex="1.5\times 10^{-5}" />。</>,
      <>サザーランド式横の板書メモ：「試験出ない」（温度変化の傾向：気体は高温で <MathTex tex="\mu" /> 増加、液体は減少）。</>,
    ],
  },
  {
    heading: '2. 応力・ニュートンの粘性法則・圧縮性・音速（第2回）',
    pageRef: 'ノート p.2〜4',
    summary: (
      <p>
        静止流体では法線応力（圧力 <MathTex tex="\vec{p} = -p\vec{n}" />）のみが働き、せん断応力は 0。運動する流体ではせん断応力 <MathTex tex="\tau" /> が速度勾配（ひずみ速度）<MathTex tex="du/dy" /> に比例する。
      </p>
    ),
    formulas: [
      { label: 'ニュートンの粘性法則', tex: '\\tau = \\mu \\frac{du}{dy}\\quad(\\text{線形関係：ニュートン流体} \\leftrightarrow \\text{非ニュートン流体})' },
      { label: '体積弾性率・圧縮率・音速・マッハ数', tex: 'E_v = -\\frac{dp}{dV/V} = \\rho\\frac{dp}{d\\rho},\\quad \\beta = \\frac{1}{E_v},\\quad C = \\sqrt{\\frac{dp}{d\\rho}} = \\sqrt{\\frac{E_v}{\\rho}},\\quad M = \\frac{V}{C}' },
    ],
    bullets: [
      <>体積弾性率 <MathTex tex="E_v" />（293 K）：水 <MathTex tex="2.2\times 10^9\,\text{Pa}" />、空気 <MathTex tex="1.4\times 10^5\,\text{Pa}" />。</>,
      <>板書計算例：圧力を <MathTex tex="0.1\,\text{MPa}" /> 上げたとき、水は <MathTex tex="0.0045\%" />、空気は <MathTex tex="71\%" /> 収縮 → 水は非圧縮性流体（<MathTex tex="\beta \fallingdotseq 0" />）、空気は圧縮性流体。</>,
    ],
  },
  {
    heading: '3. 圧力の3性質・マノメータ・示差マノメータ（第3回）',
    pageRef: 'ノート p.5〜7',
    summary: (
      <p>
        絶対圧とゲージ圧の関係は <MathTex tex="p_{\mathrm{abs}} = p_0 + p_{\mathrm{gauge}}" />（<MathTex tex="p_A - p_0 < 0" /> を真空度という）。圧力の3性質：(1) 等方性、(2) 静水圧の式、(3) パスカルの原理。
      </p>
    ),
    formulas: [
      { label: '微小要素のつり合いと静水圧の式', tex: '\\frac{dp}{dz} = -\\rho g \\;\\Rightarrow\\; p = p_0 + \\rho g (z_0 - z) = p_0 + \\rho g h' },
      { label: 'U字管マノメータ・示差マノメータ', tex: 'p = p_0 + \\rho\' g H\' - \\rho g H,\\qquad \\text{逆U字管：}p_1-p_2 = (\\rho-\\rho\')gH,\\quad \\text{通常U字管：}p_1-p_2 = (\\rho\'-\\rho)gH' },
    ],
    bullets: [
      <>通常U字管で <MathTex tex="\rho' \gg \rho" /> のときは <MathTex tex="p_1 - p_2 \approx \rho' g H" /> と近似できる。</>,
    ],
  },
  {
    heading: '4. 長方形水門の全水圧と圧力中心・浮力・表面張力（第3〜4回）',
    pageRef: 'ノート p.7〜9',
    summary: (
      <p>
        幅 <MathTex tex="b" />・高さ <MathTex tex="h" /> の長方形水門では図心 <MathTex tex="y_G" /> と圧力中心 <MathTex tex="y_c" /> が異なり、モーメントのつり合いから <MathTex tex="y_c" /> を求める。
      </p>
    ),
    formulas: [
      { label: '上端が水面に接する長方形水門（大気圧無視）', tex: 'F = \\frac{\\rho g h}{2}\\cdot bh,\\qquad F y_c = \\rho g \\int_0^h y^2 b\\,dy = \\rho g I_x = \\rho g \\frac{b h^3}{3} \\;\\Rightarrow\\; y_c = \\frac{2}{3}h,\\; y_c - y_G = \\frac{1}{6}h' },
      { label: '浮力と表面張力（ラプラスの式）', tex: 'F_{\\text{支持}} = mg - \\rho g V,\\qquad \\Delta p = \\sigma\\left(\\frac{1}{r_1} + \\frac{1}{r_2}\\right)\\;\\left(\\text{球：}\\Delta p = \\frac{2\\sigma}{r}\\right)' },
    ],
    note: (
      <>
        <strong>板書の重要メモ（p.9）：</strong>「船体の転覆に関わる <strong>メタセンタ</strong>」「<strong>P.25 ex6 やっておいて メニスカスよくでる</strong>」（本章 問1-5 に収録）。
      </>
    ),
  },
];

export const CH2_LECTURE_NOTES: LectureNoteBlock[] = [
  {
    heading: '1. 定常・非定常・2次元流れと流線・流脈線・流跡線（第4回）',
    pageRef: 'ノート p.10〜11',
    summary: (
      <p>
        時間によらず速度・圧力・密度が一定の<strong>定常流れ</strong> <MathTex tex="(u,v,w)(x,y,z)" /> と、時間変化する<strong>非定常流れ</strong> <MathTex tex="(u,v,w)(x,y,z,t)" />。2次元流れでは <MathTex tex="w = 0" />。
      </p>
    ),
    formulas: [
      { label: '流線の方程式', tex: '\\frac{v}{u} = \\frac{dy}{dx} \\;\\Rightarrow\\; \\frac{dx}{u} = \\frac{dy}{v}\\left(= \\frac{dz}{w}\\right)' },
    ],
    bullets: [
      '流線（stream line）：各点の接線が流体粒子の速度方向と一致する線。直角に曲がる・折れ曲がる（微分不可）・他流線と交差することはない。',
      '流脈線（streak line）：1点から連続放出された流体粒子の連なり。流跡線（path line）：1つの流体粒子が通った道筋。',
      '定常流れでは、流線・流脈線・流跡線の3つが一致する。',
    ],
  },
  {
    heading: '2. 連続の式とベルヌーイの定理の導出（第5回）',
    pageRef: 'ノート p.13〜14',
    summary: (
      <p>
        流管の質量保存則が<strong>連続の式</strong>。定常・非粘性（摩擦なし）の流れで流線 <MathTex tex="s" /> 方向の運動方程式 <MathTex tex="\rho V \frac{dV}{ds} = -\rho g\frac{dz}{ds} - \frac{dp}{ds}" /> を積分すると<strong>ベルヌーイの定理</strong>を得る。
      </p>
    ),
    formulas: [
      { label: '連続の式（質量保存則）', tex: '\\rho_1 A_1 V_1 = \\rho_2 A_2 V_2,\\qquad \\rho_1 Q_1 = \\rho_2 Q_2\\;\\left(Q:\\text{体積流量 }[\\text{m}^3/\\text{s}],\\; \\rho Q:\\text{質量流量 }[\\text{kg/s}]\\right)' },
      { label: 'ベルヌーイの定理（3形式：非圧縮 ρ = const.）', tex: '\\frac{1}{2}V^2 + gz + \\frac{p}{\\rho} = \\text{const.}\\;[\\text{m}^2/\\text{s}^2]' },
      { label: 'エネルギー形式 [Pa] ／ ヘッド形式 [m]', tex: '\\underbrace{\\frac{1}{2}\\rho V^2}_{\\text{速度エネルギー}} + \\underbrace{\\rho g z}_{\\text{位置エネルギー}} + \\underbrace{p}_{\\text{圧力のエネルギー}} = \\text{const.},\\qquad \\underbrace{\\frac{V^2}{2g}}_{\\text{速度ヘッド}} + \\underbrace{z}_{\\text{位置ヘッド}} + \\underbrace{\\frac{p}{\\rho g}}_{\\text{圧力のヘッド}} = \\text{const.}' },
    ],
  },
  {
    heading: '3. トリチェリの定理・ピトー管・ベンチュリ管（第5〜6回）',
    pageRef: 'ノート p.15〜18',
    summary: (
      <p>
        ベルヌーイの定理の3大応用。トリチェリの定理は水面径 <MathTex tex="d_1 \gg d_2" /> で <MathTex tex="v_1 \approx 0" />。ピトー管は総圧孔①（よどみ点 <MathTex tex="v_1=0" />）と静圧孔②の差圧をマノメータで読む。ベンチュリ管（☆印）は絞り前後の圧力差と連続の式から流量を測る。
      </p>
    ),
    formulas: [
      { label: 'トリチェリの定理・ピトー管', tex: 'v_2 = \\sqrt{2gh},\\qquad v_2 = \\sqrt{\\frac{2(p_1-p_2)}{\\rho}} = \\sqrt{2gh\\left(\\frac{\\rho_w}{\\rho} - 1\\right)}\\;\\left(\\rho_w \\gg \\rho \\Rightarrow \\sqrt{2gh\\frac{\\rho_w}{\\rho}}\\right)' },
      { label: 'ベンチュリ管（☆印）', tex: 'v_2 = \\frac{1}{\\sqrt{1-(d_2/d_1)^4}}\\sqrt{2gh\\left(\\frac{\\rho_w}{\\rho}-1\\right)},\\qquad Q = \\frac{\\pi}{4} d_2^2 v_2' },
    ],
  },
];

export const CH3_LECTURE_NOTES: LectureNoteBlock[] = [
  {
    heading: '1. 検査体積と運動量保存則（第6〜7回）',
    pageRef: 'ノート p.18〜21',
    summary: (
      <p>
        質点の運動量変化 <MathTex tex="(mv - mv_0)/dt = F" /> に対し、流体では単位時間の運動量 <MathTex tex="\rho A v \cdot v = \rho Q v" /> を用いて「<strong>与えられた運動量変化 ＝ 流出した運動量 − 流入した運動量 ＝ 外力の和</strong>」を立てる。
      </p>
    ),
    formulas: [
      { label: '運動量保存則（x・y方向）', tex: '\\rho Q (v_{2x} - v_{1x}) = (p_1 A_1)_x - (p_2 A_2)_x + (\\tau S)_x + (\\rho g V)_x + F_x' },
      { label: '垂直平板衝突（p.20）／ 傾斜平板衝突（p.21）', tex: 'F = \\rho v_1^2 A_1\\;(Q_2 = Q_3),\\qquad F\'_x = \\rho a v^2(1-\\cos\\theta),\\; F\'_y = -\\rho a v^2\\sin\\theta,\\; F\' = \\rho a v^2\\sqrt{2(1-\\cos\\theta)}' },
    ],
    bullets: [
      <>符号の規約：<MathTex tex="F_x, F_y" /> は「流体が板・管から受ける力」、反作用 <MathTex tex="F'_x = -F_x,\; F'_y = -F_y" /> が「板・管が流体から押される力」。</>,
      '大気に接している自由噴流では、圧力による外力項は 0。',
    ],
  },
  {
    heading: '2. 運動量保存則の応用：円柱後流の抗力・ジェットエンジン推力（第7回）',
    pageRef: 'ノート p.22〜23',
    summary: (
      <p>
        (1) 一様流 <MathTex tex="V_0" /> 中の円柱（直径 <MathTex tex="d" />）後流で <MathTex tex="-2d \le y \le 2d" /> のV字速度欠損 <MathTex tex="u = \frac{V_0}{2d}|y|" /> に対し、流線境界の検査体積で連続の式→運動量保存則を適用。(2) ジェットエンジンは質量保存 <MathTex tex="\rho_1 v_1 A_1 = \rho_j v_j A_j" /> から推力を算出。
      </p>
    ),
    formulas: [
      { label: '円柱後流の抗力（p.22）／ ジェットエンジン推力（p.23）', tex: 'D_0 = 2d,\\quad F\' = \\frac{2}{3}\\rho V_0^2 d,\\qquad F = \\rho_j v_j A_j (v_j - v_1)' },
    ],
  },
  {
    heading: '3. 角運動量保存則（曲がり管・ポンプ・スプリンクラー）と揚力・抗力（第7回）',
    pageRef: 'ノート p.24〜26',
    summary: (
      <p>
        周方向速度 <MathTex tex="v_\theta = v\cos\theta" /> を用いて角運動量フラックスの差からトルク <MathTex tex="T" /> を求める。翼型には揚力 <MathTex tex="L" />・抗力 <MathTex tex="D" />・推力 <MathTex tex="T" />・重力 <MathTex tex="mg" /> の4力が作用し、迎え角 <MathTex tex="\alpha" /> が過大になると失速角に達する。
      </p>
    ),
    formulas: [
      { label: '曲がり管・ポンプ羽根車のトルク', tex: 'T = \\rho Q (r_2 v_2 \\cos\\theta_2 - r_1 v_1 \\cos\\theta_1),\\qquad Q = 2\\pi r_1 v_1 \\sin\\theta_1 = 2\\pi r_2 v_2 \\sin\\theta_2' },
      { label: '抗力 D と揚力 L', tex: 'D = C_D \\cdot \\frac{1}{2}\\rho V^2 S,\\qquad L = C_L \\cdot \\frac{1}{2}\\rho V^2 S\\;\\left(S:\\text{代表（投影）面積}\\right)' },
    ],
  },
];

export const CH4_LECTURE_NOTES: LectureNoteBlock[] = [
  {
    heading: '1. 層流・乱流と無次元数・バッキンガムの π 定理・レイノルズの相似則（第8回）',
    pageRef: 'ノート p.27〜29',
    summary: (
      <p>
        慣性力 <MathTex tex="\rho U^2 L^2" /> と各力（粘性力 <MathTex tex="\mu U L" />・弾性力 <MathTex tex="E_v L^2 = \rho c^2 L^2" />・重力 <MathTex tex="g\rho L^3" />）の比から代表的な無次元数が導かれる。関与物理量 <MathTex tex="a" /> 個、基本次元 <MathTex tex="b" /> 個のとき独立な無次元数は <MathTex tex="c = a - b" /> 個（バッキンガムの <MathTex tex="\pi" /> 定理）。
      </p>
    ),
    formulas: [
      { label: '無次元数（講義ノート定義）', tex: 'Re = \\frac{\\rho U L}{\\mu} = \\frac{U L}{\\nu},\\qquad M^2 = \\frac{U^2}{c^2},\\qquad Fr = \\frac{U^2}{g L}\\;\\text{（講義固有：平方根なし）}' },
      { label: 'レイノルズの相似則', tex: '\\frac{\\rho_1 U_1 D_1}{\\mu_1} = \\frac{\\rho_2 U_2 D_2}{\\mu_2}\\;\\text{（幾何学的相似かつ }Re\\text{ 一致} \\Rightarrow \\text{力学的相似）}' },
    ],
    bullets: [
      'その他の無次元数：ウェーバー数（表面張力と慣性力）、クヌッセン数（気体分子の平均自由行程と代表長さ）。',
    ],
  },
  {
    heading: '2. 円管内流れ（ポアズイユ流れ）とダルシー・ワイズバッハの式（第9回）',
    pageRef: 'ノート p.31〜34',
    summary: (
      <p>
        半径 <MathTex tex="a" />（管径 <MathTex tex="d=2a" />）の円管内の定常・十分発達流（<MathTex tex="v=w=0,\; u=u(r)" />）で、微小円筒要素のせん断応力と圧力勾配のつり合いを2回積分し、境界条件（<MathTex tex="r=0" /> で <MathTex tex="du/dr=0" />、<MathTex tex="r=a" /> で滑りなし条件 Nonslip condition <MathTex tex="u=0" />）から放物線分布を導く。
      </p>
    ),
    formulas: [
      { label: 'つり合い方程式とポアズイユ流れの解', tex: '\\mu\\frac{d}{dr}\\left(r\\frac{du}{dr}\\right) = \\frac{dp}{dx} r \\;\\Rightarrow\\; u(r) = \\frac{1}{4\\mu}\\left(\\frac{dp}{dx}\\right)(r^2 - a^2)' },
      { label: '体積流量・平均流速・最大流速', tex: 'Q = \\frac{\\pi}{8\\mu}\\left(\\frac{\\Delta p}{l}\\right)a^4,\\qquad u_m = \\frac{1}{8\\mu}\\left(\\frac{\\Delta p}{l}\\right)a^2 = \\frac{1}{2} u_{\\max}' },
      { label: 'ダルシー・ワイズバッハの式（☆印）', tex: 'h_f = \\frac{\\Delta p}{\\rho g} = \\lambda \\frac{l}{d}\\frac{u_m^2}{2g}\\;[\\text{m}],\\qquad \\lambda = \\frac{64}{Re}\\;\\text{（層流の場合。乱流はムーディ線図）}' },
    ],
  },
  {
    heading: '3. その他の局所損失とヘッド収支（第10〜11回）',
    pageRef: 'ノート p.35〜36, 41',
    summary: (
      <p>
        管摩擦以外の各種損失は、講義ノート p.36 の枠囲みどおり「<strong>各種損失 ＝ 各種損失係数 × 速度ヘッド（<MathTex tex="u^2/(2g)" />）</strong>」の形で統一して覚える（※板書メモでは「動圧」と記されているが次元は速度ヘッド）。
      </p>
    ),
    formulas: [
      { label: '各種局所損失（講義ノート p.35〜36）', tex: 'h_{\\mathrm{expansion}} = \\zeta\\frac{(u_1-u_2)^2}{2g}\\;(\\zeta\\simeq 1),\\qquad h_{\\mathrm{shrink}} = \\zeta\\frac{u_2^2}{2g}\\;\\left(\\zeta = \\left(\\frac{1}{C_c}-1\\right)^2\\right),\\qquad h_{\\square} = \\zeta_{\\square}\\frac{u^2}{2g}' },
    ],
    bullets: [
      <>拡がり管（ゆるやかに拡大）：<MathTex tex="\theta = 5\sim 6^\circ" /> で極小 <MathTex tex="\zeta = 0.135" />、<MathTex tex="60^\circ" /> で極大、<MathTex tex="180^\circ" /> で <MathTex tex="\zeta = 1" />。</>,
      'ゆるやかに縮小：損失なし。入口・ベンド・エルボ・弁はすべて ζ × u²/(2g)。',
    ],
  },
];

export const CH5_LECTURE_NOTES: LectureNoteBlock[] = [
  {
    heading: '1. ラグランジュ微分・完全流体・オイラーの運動方程式・流体粒子の変形と渦度（第11回前後）',
    pageRef: 'ノート p.37〜40, 42',
    summary: (
      <p>
        1つの流体粒子に着目するラグランジュの方法から加速度 <MathTex tex="D\vec{V}/Dt" /> を導く。粘性を無視した<strong>完全流体（理想流体）</strong>では <MathTex tex="\tau_{xy}=\tau_{yz}=\tau_{zx}=0,\; \sigma_{xx}=\sigma_{yy}=\sigma_{zz}=-p" /> となり、オイラーの運動方程式を得る。
      </p>
    ),
    formulas: [
      { label: 'ラグランジュ微分・3次元非圧縮連続の式', tex: '\\frac{D}{Dt} = \\frac{\\partial}{\\partial t} + u\\frac{\\partial}{\\partial x} + v\\frac{\\partial}{\\partial y} + w\\frac{\\partial}{\\partial z},\\qquad \\frac{\\partial u}{\\partial x} + \\frac{\\partial v}{\\partial y} + \\frac{\\partial w}{\\partial z} = 0\\;(\\nabla\\cdot V = 0)' },
      { label: 'オイラーの運動方程式（x成分）と流体運動4分解の渦度', tex: '\\rho\\frac{Du}{Dt} = -\\frac{\\partial p}{\\partial x} + \\rho g_x,\\qquad w_z = \\frac{\\partial v}{\\partial x} - \\frac{\\partial u}{\\partial y},\\quad \\Omega_z = \\frac{1}{2}w_z' },
    ],
    bullets: [
      <>流体粒子運動の4成分：(1) 並進 <MathTex tex="u_0, v_0" />、(2) 伸縮 <MathTex tex="\varepsilon_x=\partial u/\partial x" />、(3) せん断ひずみ <MathTex tex="\gamma_{xy}=\partial v/\partial x + \partial u/\partial y" />、(4) 回転（渦度 <MathTex tex="w_z" />）。</>,
      <>渦ありの渦：<MathTex tex="u=-ky,\; v=kx" />（<MathTex tex="w_z = 2k \neq 0" />）。渦なしの渦：<MathTex tex="u=-ky/(x^2+y^2),\; v=kx/(x^2+y^2)" />（<MathTex tex="w_z = 0" />）。</>,
    ],
  },
  {
    heading: '2. 流れ関数 ψ・循環 Γ・クッタ・ジューコフスキーの定理（第11回）',
    pageRef: 'ノート p.43〜46',
    summary: (
      <p>
        2次元非圧縮連続の式を常に満たす<strong>流れ関数</strong> <MathTex tex="\psi" /> は、<MathTex tex="\psi = \text{const.}" /> が流線、差 <MathTex tex="\psi_2 - \psi_1" /> が2流線間の流量を表す。任意の閉曲線に沿う接線速度の線積分が<strong>循環</strong> <MathTex tex="\Gamma" />（反時計回りが正）。
      </p>
    ),
    formulas: [
      { label: '流れ関数（直交・極座標）と流量', tex: 'u = \\frac{\\partial\\psi}{\\partial y},\\; v = -\\frac{\\partial\\psi}{\\partial x},\\qquad v_r = \\frac{\\partial\\psi}{r\\partial\\theta},\\; v_\\theta = -\\frac{\\partial\\psi}{\\partial r},\\qquad Q = \\psi_2 - \\psi_1' },
      { label: '循環とクッタ・ジューコフスキーの定理', tex: '\\Gamma = \\oint v_s\'\\,ds = \\iint_A w_z\\,dA\\;(\\text{反時計回りが正}),\\qquad L = -\\rho U \\Gamma' },
    ],
  },
  {
    heading: '3. 速度ポテンシャル φ・コーシー・リーマンの関係・複素速度ポテンシャル（第12〜13回）',
    pageRef: 'ノート p.47〜54',
    summary: (
      <p>
        渦なし流れ（<MathTex tex="w_z = 0" />）に限り<strong>速度ポテンシャル</strong> <MathTex tex="\phi" /> が存在し、連続の式からラプラス方程式 <MathTex tex="\partial^2\phi/\partial x^2 + \partial^2\phi/\partial y^2 = 0" /> を満たす。等ポテンシャル線と流線は直交する。
      </p>
    ),
    formulas: [
      { label: 'コーシー・リーマンの関係（直交・極座標）', tex: 'u = \\frac{\\partial\\phi}{\\partial x} = \\frac{\\partial\\psi}{\\partial y},\\quad v = \\frac{\\partial\\phi}{\\partial y} = -\\frac{\\partial\\psi}{\\partial x},\\qquad v_r = \\frac{\\partial\\phi}{\\partial r} = \\frac{\\partial\\psi}{r\\partial\\theta},\\quad v_\\theta = \\frac{\\partial\\phi}{r\\partial\\theta} = -\\frac{\\partial\\psi}{\\partial r}' },
      { label: '複素速度ポテンシャル（☆一番簡単な速度の求め方）', tex: 'W(z) = \\phi + i\\psi\\;(z = x+iy = re^{i\\theta}),\\qquad \\frac{dW}{dz} = u - iv,\\qquad q = \\left|\\frac{dW}{dz}\\right|' },
    ],
    bullets: [
      <>例題（p.50）：<MathTex tex="W(z) = z^2 - 1 \Rightarrow dW/dz = 2z = 2x + i(2y) = u - iv \Rightarrow u=2x,\; v=-2y" />。</>,
      <>わき出し・吸い込み：<MathTex tex="W = \frac{m}{2\pi}\ln z" />（<MathTex tex="m>0" /> わき出し、<MathTex tex="m<0" /> 吸い込み、流量 <MathTex tex="Q=m" />）。一様流＋わき出しのよどみ点は <MathTex tex="x = -m/(2\pi U),\; y=0" />。</>,
    ],
  },
  {
    heading: '4. 渦・二重わき出し・円柱まわりの流れ・循環付き円柱のよどみ点分類（第13〜14回）',
    pageRef: 'ノート p.55〜無番号',
    summary: (
      <p>
        わき出しと吸い込みの対を <MathTex tex="k = ma/\pi" /> 一定で <MathTex tex="a \to 0" /> にした<strong>二重わき出し（doublet）</strong> <MathTex tex="W = k/z" /> に一様流を重ね、半径 <MathTex tex="a" /> で <MathTex tex="\psi=0" /> とすると <MathTex tex="k = Ua^2" /> となり円柱まわりの流れを得る。
      </p>
    ),
    formulas: [
      { label: '円柱まわり（Γ=0）とダランベールの背理定理', tex: 'W = U\\left(z + \\frac{a^2}{z}\\right),\\qquad v_\\theta|_{r=a} = -2U\\sin\\theta,\\qquad p_s - p_0 = \\frac{1}{2}\\rho U^2(1 - 4\\sin^2\\theta)' },
      { label: '循環 −Γ 付き円柱とよどみ点条件（第14回）', tex: 'W = U\\left(z + \\frac{a^2}{z}\\right) - \\frac{\\Gamma}{2\\pi i}\\ln z,\\qquad \\sin\\theta_{\\mathrm{stag}} = -\\frac{\\Gamma}{4\\pi a U},\\qquad L = \\rho U \\Gamma' },
    ],
    bullets: [
      <>よどみ点分類：<MathTex tex="\Gamma < 4\pi a U" /> で円柱下側表面に2点、<MathTex tex="\Gamma = 4\pi a U" /> で最下端に1点合体、<MathTex tex="\Gamma > 4\pi a U" /> で円柱外の負の虚軸上に1点。</>,
    ],
  },
];
