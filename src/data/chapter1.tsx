import type { FlowchartStep, ProblemItem } from '../types/content';
import { MathTex } from '../components/common/MathTex';
import { ScrollableSvgBox } from '../components/common/ScrollableSvgBox';

export const CH1_FLOWCHART_STEPS: FlowchartStep[] = [
  {
    stepNumber: 1,
    title: '粘性問題：速度勾配を線形近似し、力のつり合いを立てる',
    accentColor: 'navy',
    description: (
      <p>
        平行平板間や斜面上の薄い液膜（厚さ <MathTex tex="h" />）では速度分布を直線とみなし、
        ニュートンの粘性法則からせん断応力 <MathTex tex="\tau" /> を求めます。動粘性係数{' '}
        <MathTex tex="\nu" /> が与えられた場合は <MathTex tex="\mu = \rho \nu" /> で換算します。
      </p>
    ),
    formulas: [
      { label: 'ニュートンの粘性法則', tex: '\\tau = \\mu \\frac{du}{dy} = \\mu \\frac{U}{h}' },
      { label: '動粘性係数', tex: '\\nu = \\frac{\\mu}{\\rho}' },
    ],
    checkPoints: [
      '液膜厚 h [mm] は必ず m（10⁻³）へ換算する',
      '動粘性係数 ν [mm²/s] は 10⁻⁶ m²/s に換算する',
    ],
  },
  {
    stepNumber: 2,
    title: 'マノメータ：静止した同一流体の「同じ高さ」で圧力をつり合わせる',
    accentColor: 'blue',
    description: (
      <p>
        静水圧の基本式 <MathTex tex="p = p_0 + \rho g h" /> を用い、異なる流体の境界面を基準に水平面を引いて左右の圧力を等置します。
        ゲージ圧か絶対圧（<MathTex tex="p_{\mathrm{abs}} = p_0 + p_{\mathrm{gauge}}" />）かの指定に注意します。
      </p>
    ),
    formulas: [
      { label: '静水圧の基本式', tex: '\\frac{dp}{dz} = -\\rho g \\;\\Rightarrow\\; p = p_0 + \\rho g h' },
      { label: 'U字管示差マノメータ', tex: 'p_1 - p_2 = (\\rho\' - \\rho) g H' },
    ],
    checkPoints: [
      '基準水平面は必ず「連続した同一静止流体」の界面に取る',
      '逆U字管は (ρ − ρ′)gH、通常U字管は (ρ′ − ρ)gH（符号に注意）',
    ],
  },
  {
    stepNumber: 3,
    title: '平面壁・水門：図心深さ y_G で全水圧 F を求め、圧力中心 y_c でモーメント計算',
    accentColor: 'emerald',
    description: (
      <p>
        講義ノート（p.7〜8）に従い、水面から板沿い下向きに座標 <MathTex tex="y" /> をとります。
        全水圧は図心（重心）の圧力 × 面積、作用点は図心より深い圧力中心{' '}
        <MathTex tex="y_c" /> に作用します。
      </p>
    ),
    formulas: [
      { label: '全水圧', tex: 'F = \\rho g y_G A' },
      { label: '圧力中心（一般式）', tex: 'y_c = y_G + \\frac{I_x}{A y_G},\\qquad I_x = \\frac{b h^3}{12}\\text{（長方形）}' },
    ],
    checkPoints: [
      '水面上端が水面と一致する長方形水門では y_G = h/2, y_c = (2/3)h, y_c − y_G = h/6',
      '大気圧は水門の表裏で相殺するためゲージ圧基準で計算する',
    ],
  },
  {
    stepNumber: 4,
    title: '浮力・表面張力（メニスカス）：鉛直方向の力のつり合いを立てる',
    accentColor: 'purple',
    description: (
      <p>
        浮力は「押しのけた流体の重さ（<MathTex tex="\rho_{\text{流体}} g V_{\text{沈}}" />）」。
        毛細管（メニスカス）では表面張力の鉛直上向き成分{' '}
        <MathTex tex="\pi d \sigma \cos\theta" /> と液柱の重さのつり合いを用います。
      </p>
    ),
    formulas: [
      { label: 'ラプラスの式', tex: '\\Delta p = \\sigma\\left(\\frac{1}{r_1} + \\frac{1}{r_2}\\right)' },
      { label: '毛細管上昇高さ', tex: 'h = \\frac{4 \\sigma \\cos\\theta}{(\\rho_w - \\rho) g d}' },
    ],
  },
];

const InclinedBlockSvg = () => (
  <ScrollableSvgBox minWidthClass="min-w-[380px]">
    <svg
      viewBox="0 0 420 200"
      className="w-full max-w-[420px] h-auto select-none mx-auto"
      role="img"
      aria-label="斜面上の薄い液膜を滑る平板の力のつり合い模式図"
    >
      {/* 斜面 */}
      <polygon points="40,175 370,175 40,45" fill="#e2e8f0" stroke="#475569" strokeWidth="2" />
      {/* 角度 θ */}
      <path d="M 320,175 A 50,50 0 0,1 325,157" fill="none" stroke="#0f172a" strokeWidth="1.5" />
      <text x="304" y="168" fontSize="12" fontWeight="700" fill="#0f172a">
        <tspan className="math-var">θ</tspan> = 30°
      </text>
      {/* 液膜層（水色） */}
      <g transform="translate(175,98) rotate(21.5)">
        <rect x="-50" y="0" width="100" height="8" fill="#bae6fd" stroke="#0284c7" strokeWidth="1.2" />
        {/* 平板 */}
        <rect x="-46" y="-26" width="92" height="26" rx="3" fill="#ffffff" stroke="#0f172a" strokeWidth="2" />
        <text x="0" y="-9" textAnchor="middle" fontSize="12" fontWeight="700" fill="#0f172a">
          平板 <tspan className="math-var">m</tspan>
        </text>
        {/* 速度 U（斜面下向き） */}
        <line x1="48" y1="-13" x2="96" y2="-13" stroke="#2563eb" strokeWidth="2.5" markerEnd="url(#arrow-blue)" />
        <text x="76" y="-20" textAnchor="middle" fontSize="12" fontWeight="700" fill="#1d4ed8">
          <tspan className="math-var">U</tspan>
        </text>
        {/* 粘性抵抗力 τA（斜面上向き） */}
        <line x1="-46" y1="0" x2="-98" y2="0" stroke="#dc2626" strokeWidth="2.5" markerEnd="url(#arrow-red)" />
        <text x="-78" y="-8" textAnchor="middle" fontSize="11" fontWeight="700" fill="#dc2626">
          <tspan className="math-var">τA</tspan>
        </text>
        {/* 液膜厚 h */}
        <text x="58" y="9" fontSize="11" fontWeight="700" fill="#0369a1">
          液膜厚 <tspan className="math-var">h</tspan>
        </text>
      </g>
      {/* 重力 mg と斜面成分 */}
      <line x1="184" y1="90" x2="184" y2="152" stroke="#059669" strokeWidth="2.2" markerEnd="url(#arrow-emerald)" />
      <text x="192" y="150" fontSize="11" fontWeight="700" fill="#047857">
        <tspan className="math-var">mg</tspan>
      </text>
    </svg>
  </ScrollableSvgBox>
);

const WaterGateSvg = () => (
  <ScrollableSvgBox minWidthClass="min-w-[380px]">
    <svg
      viewBox="0 0 420 220"
      className="w-full max-w-[420px] h-auto select-none mx-auto"
      role="img"
      aria-label="ピン固定長方形水門の静水圧分布と圧力中心の模式図"
    >
      {/* 水域 */}
      <rect x="40" y="30" width="180" height="170" fill="#e0f2fe" />
      {/* 水面 */}
      <line x1="40" y1="30" x2="260" y2="30" stroke="#0284c7" strokeWidth="2" />
      <polygon points="85,30 79,20 91,20" fill="#0284c7" />
      <text x="98" y="24" fontSize="11" fontWeight="700" fill="#0369a1">水面 (y = 0)</text>
      {/* 上部壁（0〜2.0m） */}
      <rect x="220" y="30" width="14" height="60" fill="#94a3b8" stroke="#334e68" strokeWidth="1.5" />
      {/* 水門 AB（2.0m〜5.0m） */}
      <rect x="220" y="90" width="12" height="100" fill="#cbd5e1" stroke="#0f172a" strokeWidth="2" />
      {/* ピン A */}
      <circle cx="226" cy="90" r="5" fill="#f59e0b" stroke="#0f172a" strokeWidth="1.5" />
      <text x="242" y="94" fontSize="12" fontWeight="700" fill="#0f172a">A（ピン固定）</text>
      {/* 下端 B と水平固定力 F */}
      <circle cx="226" cy="190" r="3.5" fill="#0f172a" />
      <text x="242" y="194" fontSize="12" fontWeight="700" fill="#0f172a">B</text>
      <line x1="295" y1="190" x2="236" y2="190" stroke="#dc2626" strokeWidth="2.5" markerEnd="url(#arrow-red)" />
      <text x="304" y="194" fontSize="12" fontWeight="700" fill="#dc2626">
        固定力 <tspan className="math-var">F</tspan>
      </text>
      {/* 静水圧分布（台形） */}
      <polygon points="220,90 175,90 120,190 220,190" fill="#38bdf8" fillOpacity="0.35" stroke="#0369a1" strokeWidth="1.5" />
      {/* 全水圧作用点 y_c */}
      <line x1="145" y1="147" x2="216" y2="147" stroke="#2563eb" strokeWidth="2.5" markerEnd="url(#arrow-blue)" />
      <text x="135" y="143" textAnchor="end" fontSize="11" fontWeight="700" fill="#1d4ed8">
        全水圧 <tspan className="math-var">F</tspan><tspan baselineShift="sub" fontSize="9">w</tspan>
      </text>
      <text x="242" y="140" fontSize="11" fontWeight="700" fill="#334e68">
        図心 <tspan className="math-var">y</tspan><tspan baselineShift="sub" fontSize="9">G</tspan> = 3.5 m
      </text>
      <text x="242" y="156" fontSize="11" fontWeight="700" fill="#1d4ed8">
        圧力中心 <tspan className="math-var">y</tspan><tspan baselineShift="sub" fontSize="9">c</tspan> = 3.71 m
      </text>
      {/* 寸法線 */}
      <line x1="65" y1="30" x2="65" y2="90" stroke="#475569" strokeWidth="1.2" strokeDasharray="3,2" />
      <text x="58" y="64" textAnchor="end" fontSize="11" fill="#334e68">2.0 m</text>
      <line x1="65" y1="90" x2="65" y2="190" stroke="#475569" strokeWidth="1.2" strokeDasharray="3,2" />
      <text x="58" y="144" textAnchor="end" fontSize="11" fill="#334e68">3.0 m</text>
    </svg>
  </ScrollableSvgBox>
);

export const CH1_PROBLEMS: ProblemItem[] = [
  {
    id: 'q1-1',
    numberBadge: '問 1-1',
    title: '斜面を滑る平板の終端速度（ニュートンの粘性法則）',
    typeTags: ['粘性', '演習第1回 頻出'],
    sourceNote: '2023年度 流体力学演習 第1回 問4（講義ノート p.1〜2 準拠）',
    sourcePriority: 'lecture_handout',
    statement: (
      <p>
        水平面と角度 <MathTex tex="\theta = 30^\circ" /> をなす斜面上に厚さ{' '}
        <MathTex tex="h = 0.21\,\text{mm}" /> の油の液膜があり、その上を質量{' '}
        <MathTex tex="m = 0.80\,\text{kg}" />、底面積{' '}
        <MathTex tex="A = 0.17\,\text{m}^2" /> の平板が一定速度（終端速度）{' '}
        <MathTex tex="U" /> で滑り落ちている。油の動粘性係数を{' '}
        <MathTex tex="\nu = 4.6\,\text{mm}^2/\text{s}" />、比重を{' '}
        <MathTex tex="s = 0.86" /> とするとき、終端速度{' '}
        <MathTex tex="U\,\text{[m/s]}" /> を求めよ。ただし{' '}
        <MathTex tex="g = 9.81\,\text{m/s}^2,\; \rho_w = 1000\,\text{kg/m}^3" /> とする。
      </p>
    ),
    diagram: <InclinedBlockSvg />,
    diagramCaption: '図1-1：斜面を一定速度 U で滑る平板に作用する重力成分と粘性抵抗力',
    steps: [
      {
        stepLabel: 'STEP 1',
        title: '油の密度 ρ と粘性係数 μ を SI 単位で求める',
        color: 'navy',
        content: (
          <div className="space-y-1.5">
            <p>
              比重 <MathTex tex="s = 0.86" /> と動粘性係数{' '}
              <MathTex tex="\nu = 4.6 \times 10^{-6}\,\text{m}^2/\text{s}" /> から粘性係数{' '}
              <MathTex tex="\mu = \rho \nu" /> を計算します。
            </p>
            <MathTex
              tex="\rho = s \rho_w = 0.86 \times 1000 = 860\,\text{kg/m}^3"
              display
            />
            <MathTex
              tex="\mu = \rho \nu = 860 \times 4.6 \times 10^{-6} = 3.956 \times 10^{-3}\,\text{Pa}\cdot\text{s}"
              display
            />
          </div>
        ),
        warningBox: {
          title: '単位換算ミスに注意',
          content: (
            <>
              <MathTex tex="1\,\text{mm}^2/\text{s} = 10^{-6}\,\text{m}^2/\text{s}" />、
              <MathTex tex="h = 0.21\,\text{mm} = 0.21 \times 10^{-3}\,\text{m}" /> です。
            </>
          ),
        },
      },
      {
        stepLabel: 'STEP 2',
        title: '斜面方向の力のつり合いから終端速度 U を解く',
        color: 'blue',
        content: (
          <div className="space-y-1.5">
            <p>
              一定速度で滑っているため、重力の斜面成分 <MathTex tex="mg\sin\theta" /> と
              粘性抵抗力 <MathTex tex="\tau A = \mu \frac{U}{h} A" /> がつり合います。
            </p>
            <MathTex
              tex="mg\sin\theta = \mu \frac{U}{h} A \;\Rightarrow\; U = \frac{m g h \sin\theta}{\mu A}"
              display
            />
            <MathTex
              tex="U = \frac{0.80 \times 9.81 \times (0.21 \times 10^{-3}) \times \sin 30^\circ}{(3.956 \times 10^{-3}) \times 0.17} \approx 1.225\,\text{m/s}"
              display
            />
          </div>
        ),
      },
    ],
    answerContent: <MathTex tex="U \approx 1.2\,\text{m/s}\;\;(\text{詳細値 } 1.23\,\text{m/s})" />,
    answerNote: '有効数字2桁（与条件 0.80, 0.21, 0.17, 4.6, 0.86 に準拠）で 1.2 m/s。',
  },
  {
    id: 'q1-2',
    numberBadge: '問 1-2',
    title: '傾斜マノメータの差圧導出（2021年 定期試験 [1]）',
    typeTags: ['静水圧', '定期試験 過去問'],
    sourceNote: '2021年1月13日 定期試験 [1]（講義ノート p.5〜7 準拠）',
    sourcePriority: 'lecture_handout',
    statement: (
      <p>
        断面積 <MathTex tex="A" /> の液槽と、水平面から角度 <MathTex tex="\theta" /> だけ傾いた断面積{' '}
        <MathTex tex="a" /> の細いガラス管からなる傾斜マノメータ（内部流体密度{' '}
        <MathTex tex="\rho" />）がある。液槽側に圧力 <MathTex tex="p_1" />、ガラス管側に圧力{' '}
        <MathTex tex="p_2" />（<MathTex tex="p_1 > p_2" />）を加えたところ、基準線 0–0 から液槽内の液面が{' '}
        <MathTex tex="\Delta h" /> だけ下がり、ガラス管内の液面が管に沿って距離{' '}
        <MathTex tex="l" /> だけ上昇した。圧力差 <MathTex tex="p_1 - p_2" /> を{' '}
        <MathTex tex="\rho, g, l, \theta, a, A" /> を用いて表せ。
      </p>
    ),
    steps: [
      {
        stepLabel: 'STEP 1',
        title: '流体の体積保存から液面降下 Δh を l で表す',
        color: 'navy',
        content: (
          <div className="space-y-1.5">
            <p>液槽から押し出された体積とガラス管へ上昇した体積は等しいので、</p>
            <MathTex
              tex="A \Delta h = a l \;\Rightarrow\; \Delta h = \frac{a}{A} l"
              display
            />
          </div>
        ),
      },
      {
        stepLabel: 'STEP 2',
        title: '液槽液面の高さで左右の静水圧をつり合わせる',
        color: 'blue',
        content: (
          <div className="space-y-1.5">
            <p>
              ガラス管側の液面の鉛直上昇量は <MathTex tex="l\sin\theta" /> なので、
              液槽の液面を基準とした高さ差は <MathTex tex="\Delta h + l\sin\theta" /> となります。
            </p>
            <MathTex
              tex="p_1 = p_2 + \rho g (\Delta h + l\sin\theta)"
              display
            />
            <MathTex
              tex="p_1 - p_2 = \rho g l \left(\sin\theta + \frac{a}{A}\right)"
              display
            />
          </div>
        ),
        warningBox: {
          title: '感度向上の理由（演習第2回 問5 の記述対策）',
          content: (
            <>
              <MathTex tex="a/A \ll 1" /> かつ <MathTex tex="\theta" /> を小さくすると、小さな差圧でも読み取り長さ{' '}
              <MathTex tex="l" /> が大きく拡大され、測定精度が向上します。
            </>
          ),
        },
      },
    ],
    answerContent: (
      <MathTex tex="p_1 - p_2 = \rho g l \left(\sin\theta + \frac{a}{A}\right)" />
    ),
  },
  {
    id: 'q1-3',
    numberBadge: '問 1-3',
    title: '長方形水門の全水圧と圧力中心・固定力',
    typeTags: ['静水圧', '水門・圧力中心'],
    sourceNote: '2023年度 流体力学演習 第2回 問4（講義ノート p.7〜8 準拠）',
    sourcePriority: 'lecture_handout',
    statement: (
      <p>
        幅（奥行）<MathTex tex="b = 2.0\,\text{m}" />、高さ{' '}
        <MathTex tex="h_{\text{gate}} = 3.0\,\text{m}" /> の鉛直な長方形水門 AB が、
        上端 A の水深 <MathTex tex="2.0\,\text{m}" /> の位置にピンで固定されている。
        水門が開かないように下端 B を水平力 <MathTex tex="F" /> で押さえるとき、必要な力{' '}
        <MathTex tex="F\,\text{[kN]}" /> を求めよ。ただし{' '}
        <MathTex tex="\rho_w = 1000\,\text{kg/m}^3,\; g = 9.81\,\text{m/s}^2" /> とする。
      </p>
    ),
    diagram: <WaterGateSvg />,
    diagramCaption: '図1-2：ピン固定水門 AB の静水圧分布・図心 y_G・圧力中心 y_c',
    steps: [
      {
        stepLabel: 'STEP 1',
        title: '水門の面積 A、図心深さ y_G、全水圧 F_w を求める',
        color: 'navy',
        content: (
          <div className="space-y-1.5">
            <p>
              水面から下向きに <MathTex tex="y" /> 軸を取ると、図心位置と面積は次の通りです。
            </p>
            <MathTex
              tex="A = b h_{\text{gate}} = 2.0 \times 3.0 = 6.0\,\text{m}^2,\qquad y_G = 2.0 + \frac{3.0}{2} = 3.5\,\text{m}"
              display
            />
            <MathTex
              tex="F_w = \rho_w g y_G A = 1000 \times 9.81 \times 3.5 \times 6.0 = 206.01 \times 10^3\,\text{N} \approx 206\,\text{kN}"
              display
            />
          </div>
        ),
      },
      {
        stepLabel: 'STEP 2',
        title: '断面二次モーメント I_x から圧力中心 y_c を求める',
        color: 'blue',
        content: (
          <div className="space-y-1.5">
            <MathTex
              tex="I_x = \frac{b h_{\text{gate}}^3}{12} = \frac{2.0 \times 3.0^3}{12} = 4.5\,\text{m}^4"
              display
            />
            <MathTex
              tex="y_c = y_G + \frac{I_x}{A y_G} = 3.5 + \frac{4.5}{6.0 \times 3.5} = 3.5 + 0.2143 \approx 3.714\,\text{m}"
              display
            />
          </div>
        ),
      },
      {
        stepLabel: 'STEP 3',
        title: 'ピン A まわりのモーメントつり合いから固定力 F を求める',
        color: 'emerald',
        content: (
          <div className="space-y-1.5">
            <p>
              ピン A（<MathTex tex="y_A = 2.0\,\text{m}" />）から圧力中心までの腕の長さは{' '}
              <MathTex tex="y_c - y_A = 1.714\,\text{m}" />、下端 B までの腕の長さは{' '}
              <MathTex tex="h_{\text{gate}} = 3.0\,\text{m}" /> です。
            </p>
            <MathTex
              tex="F \times 3.0 = F_w (y_c - 2.0) \;\Rightarrow\; F = \frac{206.01 \times 1.7143}{3.0} \approx 117.7\,\text{kN}"
              display
            />
          </div>
        ),
      },
    ],
    answerContent: <MathTex tex="F \approx 1.2 \times 10^2\,\text{kN}\;\;(\text{詳細値 } 118\,\text{kN})" />,
  },
  {
    id: 'q1-4',
    numberBadge: '問 1-4',
    title: '死海に浮かぶ氷山（浮力と水面上の体積）',
    typeTags: ['浮力', '演習第3回 頻出'],
    sourceNote: '平成30年度・2021年度 流体力学演習 第3回（講義ノート p.9 準拠）',
    sourcePriority: 'lecture_handout',
    statement: (
      <p>
        比重 <MathTex tex="s_i = 0.92" /> の氷山（全体積{' '}
        <MathTex tex="V = 150\,\text{m}^3" />）が、比重{' '}
        <MathTex tex="s = 1.335" /> の死海の海水に浮かんでいる。
        氷山に作用する浮力 <MathTex tex="F" /> および水面から上に出ている体積{' '}
        <MathTex tex="V_a" /> を求めよ。ただし{' '}
        <MathTex tex="\rho_w = 1.0 \times 10^3\,\text{kg/m}^3,\; g = 9.8\,\text{m/s}^2" /> とする。
      </p>
    ),
    steps: [
      {
        stepLabel: 'STEP 1',
        title: '重力と浮力のつり合い式を立てる',
        color: 'navy',
        content: (
          <div className="space-y-1.5">
            <p>
              水中に沈んでいる体積は <MathTex tex="V - V_a" /> なので、押しのけた海水の重さ（浮力）が氷山全体の重力とつり合います。
            </p>
            <MathTex
              tex="F = (V - V_a) s \rho_w g = V s_i \rho_w g"
              display
            />
          </div>
        ),
      },
      {
        stepLabel: 'STEP 2',
        title: '水面上の体積 V_a と浮力 F を算出する',
        color: 'blue',
        content: (
          <div className="space-y-1.5">
            <MathTex
              tex="V_a = \left(1 - \frac{s_i}{s}\right) V = \left(1 - \frac{0.92}{1.335}\right) \times 150 \approx 46.6\,\text{m}^3"
              display
            />
            <MathTex
              tex="F = V s_i \rho_w g = 150 \times 0.92 \times 1000 \times 9.8 = 1.3524 \times 10^6\,\text{N} \approx 1.35\,\text{MN}"
              display
            />
          </div>
        ),
        warningBox: {
          title: '解説スライドの単位誤記に注意',
          content: (
            <>
              過去年度の解説スライドでは単位が <code>[GN]</code> と誤記されている回がありますが、
              <MathTex tex="1.35 \times 10^6\,\text{N} = 1.35\,\text{MN}" /> が正確です。
            </>
          ),
        },
      },
    ],
    answerContent: (
      <span>
        <MathTex tex="V_a \approx 46.6\,\text{m}^3" /> ／ <MathTex tex="F \approx 1.35\,\text{MN}" />
      </span>
    ),
  },
  {
    id: 'q1-5',
    numberBadge: '問 1-5',
    title: 'ガラス管のメニスカス上昇と最小管径（講義ノート指定例題）',
    typeTags: ['表面張力', 'メニスカス', '講義ノート注目'],
    sourceNote: '講義ノート p.9「P.25 ex6 やっておいて メニスカスよくでる」／教科書 第2章 Example 6',
    sourcePriority: 'lecture_handout',
    statement: (
      <p>
        内径 <MathTex tex="d" /> のガラス管を <MathTex tex="10^\circ\text{C}" /> の水中に垂直に立てたとき、
        表面張力によるメニスカス上昇高さ <MathTex tex="h" /> を{' '}
        <MathTex tex="3\,\text{mm}" /> 以内に抑えたい。ガラス管の直径{' '}
        <MathTex tex="d" /> をいくら以上に設定すればよいか。ただし水の表面張力{' '}
        <MathTex tex="\sigma = 7.4 \times 10^{-2}\,\text{N/m}" />、接触角{' '}
        <MathTex tex="\theta = 0^\circ" />、水の密度{' '}
        <MathTex tex="\rho_w = 1000\,\text{kg/m}^3" />、空気の密度{' '}
        <MathTex tex="\rho = 1.2\,\text{kg/m}^3" />、
        <MathTex tex="g = 9.8\,\text{m/s}^2" /> とする。
      </p>
    ),
    steps: [
      {
        stepLabel: 'STEP 1',
        title: '液柱に働く表面張力と重力・圧力のつり合い式を立てる',
        color: 'navy',
        content: (
          <div className="space-y-1.5">
            <p>
              管壁に沿って上向きに働く表面張力の鉛直成分は{' '}
              <MathTex tex="\pi d \sigma \cos\theta" />、液柱の重さと周囲空気圧の差し引き下向き力は{' '}
              <MathTex tex="\frac{\pi}{4} d^2 (\rho_w - \rho) g h" /> です。
            </p>
            <MathTex
              tex="\pi d \sigma \cos\theta = \frac{\pi}{4} d^2 (\rho_w - \rho) g h \;\Rightarrow\; h = \frac{4 \sigma \cos\theta}{(\rho_w - \rho) g d}"
              display
            />
          </div>
        ),
      },
      {
        stepLabel: 'STEP 2',
        title: 'h ≦ 3 mm の条件から最小管径 d を求める',
        color: 'blue',
        content: (
          <MathTex
            tex="d \ge \frac{4 \sigma \cos\theta}{(\rho_w - \rho) g h} = \frac{4 \times 7.4 \times 10^{-2} \times \cos 0^\circ}{(1000 - 1.2) \times 9.8 \times 3 \times 10^{-3}} \approx 1.008 \times 10^{-2}\,\text{m} \approx 10\,\text{mm}"
            display
          />
        ),
      },
    ],
    answerContent: <MathTex tex="d \ge 10\,\text{mm}\;\;(\text{詳細値 } 10.1\,\text{mm})" />,
  },
];
