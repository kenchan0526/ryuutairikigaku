import type { FlowchartStep, ProblemItem } from '../types/content';
import { MathTex } from '../components/common/MathTex';
import { ScrollableSvgBox } from '../components/common/ScrollableSvgBox';

export const CH2_FLOWCHART_STEPS: FlowchartStep[] = [
  {
    stepNumber: 1,
    title: '連続の式（質量保存則）で断面間の流速比を確定する',
    accentColor: 'navy',
    description: (
      <p>
        非圧縮性（<MathTex tex="\rho = \text{const.}" />）の管路では、体積流量{' '}
        <MathTex tex="Q = A_1 v_1 = A_2 v_2" /> より、円管なら径の2乗比で流速比が決まります。
      </p>
    ),
    formulas: [
      { label: '連続の式', tex: '\\rho_1 A_1 v_1 = \\rho_2 A_2 v_2,\\qquad \\frac{v_1}{v_2} = \\frac{A_2}{A_1} = \\left(\\frac{d_2}{d_1}\\right)^2' },
    ],
  },
  {
    stepNumber: 2,
    title: '同一流線上の2点にベルヌーイの定理を適用する',
    accentColor: 'blue',
    description: (
      <p>
        定常・非圧縮・非粘性（損失なし）の流れで、圧力形式・エネルギー形式・ヘッド形式の3つを使い分けます。
        講義ノート（p.14）の呼称（速度エネルギー／速度ヘッド等）も押さえておきます。
      </p>
    ),
    formulas: [
      { label: '圧力形式 [Pa]', tex: '\\frac{1}{2}\\rho v_1^2 + \\rho g h_1 + p_1 = \\frac{1}{2}\\rho v_2^2 + \\rho g h_2 + p_2' },
      { label: 'ヘッド形式 [m]', tex: '\\frac{v_1^2}{2g} + z_1 + \\frac{p_1}{\\rho g} = \\frac{v_2^2}{2g} + z_2 + \\frac{p_2}{\\rho g}' },
    ],
    checkPoints: [
      'トリチェリの定理：水面大面積 (d₁ ≫ d₂) → v₁ ≈ 0、p₁ = p₂ = p₀ より v₂ = √(2gh)',
      'ピトー管：総圧孔（よどみ点）で v₁ = 0、静圧孔で v₂ を求める',
    ],
  },
  {
    stepNumber: 3,
    title: 'マノメータの静水圧つり合い式を連立する（鉛直ベンチュリに注意！）',
    accentColor: 'emerald',
    description: (
      <p>
        鉛直ベンチュリ管では管の高低差 <MathTex tex="h_2 - h_1" /> がベルヌーイの式にもマノメータの式にも現れますが、
        <strong>両式を連立すると管の高低差項はきれいに相殺</strong>し、水平管と全く同じ公式になります。
      </p>
    ),
    formulas: [
      { label: 'ピトー管＋マノメータ', tex: 'v_2 = \\sqrt{2 g h \\left(\\frac{\\rho_w}{\\rho} - 1\\right)}' },
      { label: 'ベンチュリ管流量', tex: 'Q = \\frac{\\pi}{4} \\frac{d_2^2}{\\sqrt{1 - (d_2/d_1)^4}} \\sqrt{2 g h \\left(\\frac{\\rho_w}{\\rho} - 1\\right)}' },
    ],
    checkPoints: [
      '記号注意：講義ノート p.16〜18 ではマノメータ液密度を ρ_w（一般には ρ′ や s_Hg ρ_w）と表記',
      '空気流＋水/水銀マノメータなど ρ_w ≫ ρ のときは (ρ_w/ρ − 1) ≈ ρ_w/ρ の近似も可',
    ],
  },
];

const PitotTubeSvg = () => (
  <ScrollableSvgBox minWidthClass="min-w-[400px]">
    <svg
      viewBox="0 0 440 200"
      className="w-full max-w-[440px] h-auto select-none mx-auto"
      role="img"
      aria-label="ピトー静圧管とU字管マノメータの模式図"
    >
      {/* 流れ矢印 */}
      <line x1="25" y1="52" x2="88" y2="52" stroke="#0284c7" strokeWidth="2.5" markerEnd="url(#arrow-blue)" />
      <line x1="25" y1="78" x2="88" y2="78" stroke="#0284c7" strokeWidth="2.5" markerEnd="url(#arrow-blue)" />
      <text x="55" y="42" textAnchor="middle" fontSize="12" fontWeight="700" fill="#0369a1">
        流速 <tspan className="math-var">v</tspan><tspan baselineShift="sub" fontSize="9">2</tspan> (密度 <tspan className="math-var">ρ</tspan>)
      </text>
      {/* ピトー管外管・内管 */}
      <path d="M 110,65 C 110,55 125,53 145,53 L 230,53 L 230,110 L 210,110 L 210,77 L 145,77 C 125,77 110,75 110,65 Z" fill="#e2e8f0" stroke="#334e68" strokeWidth="2" />
      <line x1="112" y1="65" x2="218" y2="65" stroke="#0f172a" strokeWidth="2" />
      {/* 総圧孔① */}
      <circle cx="110" cy="65" r="4" fill="#dc2626" />
      <text x="112" y="102" textAnchor="middle" fontSize="11" fontWeight="700" fill="#dc2626">
        ① 総圧孔 (v₁=0, p₁)
      </text>
      {/* 静圧孔② */}
      <circle cx="170" cy="53" r="3.5" fill="#2563eb" />
      <text x="178" y="38" textAnchor="middle" fontSize="11" fontWeight="700" fill="#1d4ed8">
        ② 静圧孔 (p₂)
      </text>
      {/* U字管マノメータ */}
      <path d="M 218,110 L 218,165 A 22,22 0 0,0 262,165 L 262,110" fill="none" stroke="#334e68" strokeWidth="10" />
      <path d="M 218,110 L 218,165 A 22,22 0 0,0 262,165 L 262,110" fill="none" stroke="#f8fafc" strokeWidth="6" />
      {/* マノメータ液（水色） */}
      <path d="M 218,155 L 218,165 A 22,22 0 0,0 262,165 L 262,126" fill="none" stroke="#0284c7" strokeWidth="6" />
      {/* 液柱差 h */}
      <line x1="274" y1="126" x2="310" y2="126" stroke="#475569" strokeWidth="1" strokeDasharray="3,2" />
      <line x1="274" y1="155" x2="310" y2="155" stroke="#475569" strokeWidth="1" strokeDasharray="3,2" />
      <line x1="296" y1="126" x2="296" y2="155" stroke="#dc2626" strokeWidth="2" />
      <text x="306" y="145" fontSize="12" fontWeight="700" fill="#dc2626">
        液柱差 <tspan className="math-var">h</tspan>
      </text>
      <text x="320" y="176" fontSize="11" fontWeight="600" fill="#334e68">
        マノメータ液（密度 <tspan className="math-var">ρ</tspan><tspan baselineShift="sub" fontSize="9">w</tspan>）
      </text>
    </svg>
  </ScrollableSvgBox>
);

const VerticalVenturiSvg = () => (
  <ScrollableSvgBox minWidthClass="min-w-[400px]">
    <svg
      viewBox="0 0 420 225"
      className="w-full max-w-[420px] h-auto select-none mx-auto"
      role="img"
      aria-label="鉛直上向きベンチュリ管と水銀U字管マノメータの模式図"
    >
      {/* 鉛直ベンチュリ管 */}
      <path
        d="M 80,210 L 80,150 L 98,105 L 98,65 L 80,20 L 160,20 L 142,65 L 142,105 L 160,150 L 160,210 Z"
        fill="#e0f2fe"
        stroke="#0369a1"
        strokeWidth="2"
      />
      {/* 上向き流れ矢印 */}
      <line x1="120" y1="198" x2="120" y2="158" stroke="#0284c7" strokeWidth="2.5" markerEnd="url(#arrow-blue)" />
      <line x1="120" y1="108" x2="120" y2="70" stroke="#0284c7" strokeWidth="2.5" markerEnd="url(#arrow-blue)" />
      <text x="120" y="178" textAnchor="middle" fontSize="11" fontWeight="700" fill="#0c4a6e">① d₁=0.3m</text>
      <text x="120" y="92" textAnchor="middle" fontSize="11" fontWeight="700" fill="#0c4a6e">② d₂=0.2m</text>
      {/* タップ①②とU字管 */}
      <path d="M 160,170 L 230,170 L 230,198 A 24,24 0 0,0 278,198 L 278,85 L 142,85" fill="none" stroke="#334e68" strokeWidth="8" />
      <path d="M 160,170 L 230,170 L 230,198 A 24,24 0 0,0 278,198 L 278,85 L 142,85" fill="none" stroke="#e0f2fe" strokeWidth="4.5" />
      {/* 水銀柱 */}
      <path d="M 230,185 L 230,198 A 24,24 0 0,0 278,198 L 278,132" fill="none" stroke="#64748b" strokeWidth="4.5" />
      {/* 水銀差 h = 0.4 m */}
      <line x1="286" y1="132" x2="335" y2="132" stroke="#475569" strokeWidth="1" strokeDasharray="3,2" />
      <line x1="286" y1="185" x2="335" y2="185" stroke="#475569" strokeWidth="1" strokeDasharray="3,2" />
      <line x1="316" y1="132" x2="316" y2="185" stroke="#dc2626" strokeWidth="2" />
      <text x="326" y="162" fontSize="12" fontWeight="700" fill="#dc2626">
        水銀差 <tspan className="math-var">h</tspan> = 0.4 m
      </text>
      <text x="292" y="90" fontSize="11" fontWeight="600" fill="#334e68">水（ρ_w）</text>
      <text x="292" y="214" fontSize="11" fontWeight="600" fill="#475569">水銀（ρ_Hg）</text>
    </svg>
  </ScrollableSvgBox>
);

export const CH2_PROBLEMS: ProblemItem[] = [
  {
    id: 'q2-1',
    numberBadge: '問 2-1',
    title: 'ピトー静圧管＋マノメータによる流速測定（定期試験 問2 パターン）',
    typeTags: ['ピトー管', '定期試験 問2 超頻出'],
    sourceNote: '平成20・22年 定期試験 問2（講義ノート p.15〜16 準拠）',
    sourcePriority: 'lecture_handout',
    statement: (
      <p>
        密度 <MathTex tex="\rho = 1.2\,\text{kg/m}^3" /> の一様空気流中にピトー静圧管を置き、
        水（<MathTex tex="\rho_w = 1.0 \times 10^3\,\text{kg/m}^3" />）を入れたU字管マノメータに接続したところ、
        水柱の液面差が <MathTex tex="h = 25\,\text{mm}" /> であった。
        流れの流速 <MathTex tex="v_2\,\text{[m/s]}" /> を求めよ。ただし{' '}
        <MathTex tex="g = 9.8\,\text{m/s}^2" /> とする。
      </p>
    ),
    diagram: <PitotTubeSvg />,
    diagramCaption: '図2-1：ピトー静圧管（①総圧孔・②静圧孔）とU字管マノメータ',
    steps: [
      {
        stepLabel: 'STEP 1',
        title: '総圧孔①と静圧孔②のベルヌーイの定理を立てる',
        color: 'navy',
        content: (
          <div className="space-y-1.5">
            <p>
              <MathTex tex="h_1 = h_2" />、よどみ点（総圧孔①）で <MathTex tex="v_1 = 0" /> より、
            </p>
            <MathTex
              tex="p_1 = p_2 + \frac{1}{2}\rho v_2^2 \;\Rightarrow\; v_2 = \sqrt{\frac{2(p_1 - p_2)}{\rho}}"
              display
            />
          </div>
        ),
      },
      {
        stepLabel: 'STEP 2',
        title: 'マノメータの静水圧つり合い式を代入する',
        color: 'blue',
        content: (
          <div className="space-y-1.5">
            <p>
              講義ノート p.16 の式 <MathTex tex="p_1 - p_2 = (\rho_w - \rho) g h" /> を代入します。
            </p>
            <MathTex
              tex="v_2 = \sqrt{2 g h \left(\frac{\rho_w}{\rho} - 1\right)} = \sqrt{2 \times 9.8 \times 0.025 \times \left(\frac{1000}{1.2} - 1\right)} = \sqrt{407.84} \approx 20.2\,\text{m/s}"
              display
            />
          </div>
        ),
        warningBox: {
          title: '水中測定（H18定期試験）との違い',
          content: (
            <>
              空気流＋水柱では <MathTex tex="\rho_w \gg \rho" /> のため{' '}
              <MathTex tex="v_2 \approx \sqrt{2 g h (\rho_w / \rho)} = 20.2\,\text{m/s}" /> でも同値ですが、
              <strong>水中の流れ＋水銀マノメータ</strong>では <MathTex tex="-1" /> を省略できないため、常に厳密式{' '}
              <MathTex tex="(\rho_{\text{液}}/\rho - 1)" /> を使うのが安全です。
            </>
          ),
        },
      },
    ],
    answerContent: <MathTex tex="v_2 \approx 20.2\,\text{m/s}" />,
  },
  {
    id: 'q2-2',
    numberBadge: '問 2-2',
    title: '水平ベンチュリ管＋水銀U字管マノメータの差圧・流量・流速',
    typeTags: ['ベンチュリ管', '演習第4回・定期試験'],
    sourceNote: '2020・2021年度 流体力学演習 第4回 問3（講義ノート p.17〜18 準拠）',
    sourcePriority: 'lecture_handout',
    statement: (
      <p>
        内径 <MathTex tex="d_1 = 50.0\,\text{mm}" /> から{' '}
        <MathTex tex="d_2 = 30.0\,\text{mm}" /> へ絞られた水平管路に水（
        <MathTex tex="\rho = 1000\,\text{kg/m}^3" />）が流れている。
        両断面間に接続した水銀U字管マノメータ（比重 <MathTex tex="s_{\mathrm{Hg}} = 13.6" />）の液柱差が{' '}
        <MathTex tex="\Delta h = 5.00\,\text{cm}" /> のとき、(1) 圧力差{' '}
        <MathTex tex="p_1 - p_2" />、(2) 体積流量 <MathTex tex="Q" />、(3) 各断面流速{' '}
        <MathTex tex="u_1, u_2" /> を求めよ。ただし損失なし、
        <MathTex tex="g = 9.8\,\text{m/s}^2" /> とする。
      </p>
    ),
    steps: [
      {
        stepLabel: 'STEP 1',
        title: '水銀U字管から圧力差 p₁ − p₂ を求める',
        color: 'navy',
        content: (
          <MathTex
            tex="p_1 - p_2 = \rho g (s_{\mathrm{Hg}} - 1)\Delta h = 1000 \times 9.8 \times (13.6 - 1) \times 0.0500 = 6.174 \times 10^3\,\text{Pa} \approx 6.17\,\text{kPa}"
            display
          />
        ),
      },
      {
        stepLabel: 'STEP 2',
        title: 'ベンチュリ管の流速式・流量式（講義ノート p.18）へ代入する',
        color: 'blue',
        content: (
          <div className="space-y-1.5">
            <MathTex
              tex="\frac{d_2}{d_1} = \frac{30.0}{50.0} = 0.60,\qquad 1 - \left(\frac{d_2}{d_1}\right)^4 = 1 - 0.1296 = 0.8704"
              display
            />
            <MathTex
              tex="u_2 = \frac{1}{\sqrt{1 - (d_2/d_1)^4}}\sqrt{2 g \Delta h (s_{\mathrm{Hg}} - 1)} = \frac{\sqrt{2 \times 9.8 \times 0.0500 \times 12.6}}{\sqrt{0.8704}} \approx 3.77\,\text{m/s}"
              display
            />
            <MathTex
              tex="Q = \frac{\pi}{4} d_2^2 u_2 = \frac{\pi}{4}(0.0300)^2 \times 3.767 \approx 2.66 \times 10^{-3}\,\text{m}^3/\text{s}"
              display
            />
            <MathTex
              tex="u_1 = \left(\frac{d_2}{d_1}\right)^2 u_2 = 0.36 \times 3.767 \approx 1.36\,\text{m/s}"
              display
            />
          </div>
        ),
      },
    ],
    answerContent: (
      <span>
        <MathTex tex="p_1 - p_2 = 6.17\,\text{kPa}" /> ／{' '}
        <MathTex tex="Q = 2.66 \times 10^{-3}\,\text{m}^3/\text{s}" /> ／{' '}
        <MathTex tex="u_1 = 1.36\,\text{m/s},\; u_2 = 3.77\,\text{m/s}" />
      </span>
    ),
    answerNote: 'g = 9.81 m/s² を使うと p₁ − p₂ ≈ 6.18 kPa となります。',
  },
  {
    id: 'q2-3',
    numberBadge: '問 2-3',
    title: '鉛直ベンチュリ管＋水銀U字管の流量（2022年 定期試験 [2]）',
    typeTags: ['鉛直ベンチュリ', '定期試験 最頻出'],
    sourceNote: '2022年1月19日 定期試験 [2]（H18・H19・H21・H26・H27 と同型）',
    sourcePriority: 'lecture_handout',
    statement: (
      <p>
        内径 <MathTex tex="d_1 = 0.3\,\text{m}" /> から{' '}
        <MathTex tex="d_2 = 0.2\,\text{m}" /> へ絞られた鉛直上向きベンチュリ管に水（
        <MathTex tex="\rho_w = 1.0 \times 10^3\,\text{kg/m}^3" />）が流れている。
        断面①と②の間に接続した水銀U字管マノメータ（
        <MathTex tex="\rho_{\mathrm{Hg}} = 13.6 \times 10^3\,\text{kg/m}^3" />）の水銀柱差が{' '}
        <MathTex tex="h = 0.4\,\text{m}" /> であるとき、管内を流れる水の体積流量{' '}
        <MathTex tex="Q\,\text{[m}^3/\text{s]}" /> を求めよ。ただし損失なし、
        <MathTex tex="g = 9.8\,\text{m/s}^2" /> とする。
      </p>
    ),
    diagram: <VerticalVenturiSvg />,
    diagramCaption: '図2-2：鉛直上向きベンチュリ管と水銀U字管マノメータ（高低差 z₂−z₁ は相殺）',
    steps: [
      {
        stepLabel: 'STEP 1',
        title: '鉛直高低差 Δz = z₂ − z₁ が相殺されることを確認する',
        color: 'navy',
        content: (
          <div className="space-y-1.5">
            <p>
              断面①と②の高低差を <MathTex tex="\Delta z = z_2 - z_1" />、
              断面①から左水銀界面までの距離を <MathTex tex="a" /> とすると、
            </p>
            <MathTex
              tex="\text{ベルヌーイ：}\;\frac{1}{2}\rho_w (v_2^2 - v_1^2) = (p_1 - p_2) - \rho_w g \Delta z"
              display
            />
            <MathTex
              tex="\text{マノメータ：}\;p_1 + \rho_w g a = p_2 + \rho_w g (\Delta z + a - h) + \rho_{\mathrm{Hg}} g h"
              display
            />
            <MathTex
              tex="\therefore\;(p_1 - p_2) - \rho_w g \Delta z = (\rho_{\mathrm{Hg}} - \rho_w) g h"
              display
            />
          </div>
        ),
        warningBox: {
          title: '定期試験での最強の検算ポイント',
          content: (
            <>
              鉛直ベンチュリ管の図に与えられた <MathTex tex="0.3\,\text{m}" /> や <MathTex tex="0.2\,\text{m}" /> などの配置寸法は、
              左右の水柱高さのつり合いで<strong>すべて相殺</strong>され、最終的に残るのは水銀柱の差{' '}
              <MathTex tex="h = 0.4\,\text{m}" /> だけです。
            </>
          ),
        },
      },
      {
        stepLabel: 'STEP 2',
        title: '絞り部流速 v₂ と体積流量 Q を計算する',
        color: 'blue',
        content: (
          <div className="space-y-1.5">
            <MathTex
              tex="\frac{d_2}{d_1} = \frac{0.2}{0.3} = \frac{2}{3},\qquad 1 - \left(\frac{2}{3}\right)^4 = 1 - \frac{16}{81} = \frac{65}{81} \approx 0.8025"
              display
            />
            <MathTex
              tex="v_2 = \frac{1}{\sqrt{65/81}}\sqrt{2 \times 9.8 \times 0.4 \times (13.6 - 1)} = \frac{\sqrt{98.784}}{0.8958} \approx 11.10\,\text{m/s}"
              display
            />
            <MathTex
              tex="Q = \frac{\pi}{4} d_2^2 v_2 = \frac{\pi}{4} (0.2)^2 \times 11.095 \approx 0.349\,\text{m}^3/\text{s}"
              display
            />
          </div>
        ),
      },
    ],
    answerContent: <MathTex tex="Q \approx 0.349\,\text{m}^3/\text{s}" />,
  },
  {
    id: 'q2-4',
    numberBadge: '問 2-4',
    title: '流線の方程式と非定常2次元流れの流線・流跡線・流脈線',
    typeTags: ['流線方程式', '演習第3・4回 頻出'],
    sourceNote: '2020年度第4回問1／2021年度第3回問3（講義ノート p.10〜11 準拠）',
    sourcePriority: 'lecture_handout',
    statement: (
      <div className="space-y-2">
        <p>
          (1) 2次元流れ <MathTex tex="u = \dfrac{Ay}{x^2 + y^2},\; v = -\dfrac{Ax}{x^2 + y^2}" />（
          <MathTex tex="A > 0" />）の流線の方程式を求めよ。
        </p>
        <p>
          (2) 2次元一様流が <MathTex tex="0 \le t < 3\,\text{s}" /> で <MathTex tex="+x" /> 方向{' '}
          <MathTex tex="1\,\text{m/s}" />、<MathTex tex="3 \le t < 5\,\text{s}" /> で反時計回り{' '}
          <MathTex tex="45^\circ" /> 方向 <MathTex tex="1.41\,\text{m/s}" />（
          <MathTex tex="u=v=1\,\text{m/s}" />）、<MathTex tex="5 \le t < 8\,\text{s}" /> で{' '}
          <MathTex tex="+y" /> 方向 <MathTex tex="1\,\text{m/s}" /> と変化するとき、
          <MathTex tex="t = 0" /> に原点を出た粒子の <MathTex tex="t = 8\,\text{s}" /> における最終座標（流跡線の終点）を求めよ。
        </p>
      </div>
    ),
    steps: [
      {
        stepLabel: 'STEP 1',
        title: '(1) 流線の方程式 dx/u = dy/v を変数分離して積分する',
        color: 'navy',
        content: (
          <div className="space-y-1.5">
            <MathTex
              tex="\frac{dx}{u} = \frac{dy}{v} \;\Rightarrow\; \frac{x^2 + y^2}{A y}\,dx = \frac{x^2 + y^2}{-A x}\,dy \;\Rightarrow\; x\,dx + y\,dy = 0"
              display
            />
            <MathTex
              tex="\frac{1}{2}x^2 + \frac{1}{2}y^2 = C' \;\Rightarrow\; x^2 + y^2 = C\;\;(\text{原点中心の同心円・時計回り})"
              display
            />
          </div>
        ),
      },
      {
        stepLabel: 'STEP 2',
        title: '(2) 各時間帯の変位ベクトルを足し合わせる',
        color: 'blue',
        content: (
          <div className="space-y-1.5">
            <p>
              流跡線（path line）は1つの粒子が通った道筋なので、各区間の変位を順に足します。
            </p>
            <MathTex
              tex="0 \le t < 3\,\text{s}:\;(0,0) \to (3,0)"
              display
            />
            <MathTex
              tex="3 \le t < 5\,\text{s}:\;(3,0) + (2,2) = (5,2)\;\;(\text{距離 } 1.41 \times 2 \approx 2.82\,\text{m})"
              display
            />
            <MathTex
              tex="5 \le t < 8\,\text{s}:\;(5,2) + (0,3) = (5,5)"
              display
            />
          </div>
        ),
        warningBox: {
          title: '流脈線（streak line）との違い',
          content: (
            <>
              同じ時刻 <MathTex tex="t = 8\,\text{s}" /> における<strong>流脈線</strong>は、
              直近に出た粒子ほど原点近くで <MathTex tex="+y" /> 方向へ伸び、早く出た粒子ほど遠くへ運ばれるため、
              原点から「上（3 m）→ 斜め右上（2.82 m）→ 右（3 m）」と<strong>流跡線とは折れ曲がり順が逆</strong>になります。
            </>
          ),
        },
      },
    ],
    answerContent: (
      <span>
        (1) <MathTex tex="x^2 + y^2 = C" />（同心円・時計回り） ／ (2) 終点{' '}
        <MathTex tex="(5\,\text{m},\, 5\,\text{m})" />
      </span>
    ),
  },
];
