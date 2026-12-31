import type { FlowchartStep, ProblemItem } from '../types/content';
import { MathTex } from '../components/common/MathTex';
import { ScrollableSvgBox } from '../components/common/ScrollableSvgBox';

export const CH4_FLOWCHART_STEPS: FlowchartStep[] = [
  {
    stepNumber: 1,
    title: 'レイノルズの相似則：実機と模型の Re を等置して模型流速を求める',
    accentColor: 'navy',
    description: (
      <p>
        定期試験の問1にほぼ毎回出題されます。実機（添字 1）と模型（添字 2）でレイノルズ数が等しいとき力学的に相似になります。
        時速 <MathTex tex="\text{km/h}" /> は必ず <MathTex tex="\div 3.6" /> で <MathTex tex="\text{m/s}" /> へ換算します。
      </p>
    ),
    formulas: [
      { label: 'レイノルズの相似則', tex: '\\frac{\\rho_1 U_1 D_1}{\\mu_1} = \\frac{\\rho_2 U_2 D_2}{\\mu_2} \\iff \\frac{U_1 L_1}{\\nu_1} = \\frac{U_2 L_2}{\\nu_2}' },
    ],
    checkPoints: [
      '定期試験の標準値：空気 ν_a = 1.5×10⁻⁵ m²/s、水 ν_w = 1.0×10⁻⁶ m²/s（比 ν_w/ν_a = 1/15）',
      '講義ノート p.28 のフルード数定義は Fr = U²/(gL)（平方根なし）である点に注意',
    ],
  },
  {
    stepNumber: 2,
    title: '円管内層流（ポアズイユ流れ）：速度分布・流量・平均流速の関係を押さえる',
    accentColor: 'blue',
    description: (
      <p>
        講義ノート（p.31〜34）では管半径を <MathTex tex="a" />（管径 <MathTex tex="d = 2a" />）と置きます。
        圧力勾配 <MathTex tex="dp/dx = -\Delta p/l" /> により放物線分布となり、
        <strong>平均流速は最大流速のちょうど半分</strong>になります。
      </p>
    ),
    formulas: [
      { label: '速度分布と流量', tex: 'u(r) = \\frac{1}{4\\mu}\\left(\\frac{dp}{dx}\\right)(r^2 - a^2),\\qquad Q = \\frac{\\pi}{8\\mu}\\left(\\frac{\\Delta p}{l}\\right) a^4' },
      { label: '平均流速と管摩擦係数（層流）', tex: 'u_m = \\frac{1}{2} u_{\\max},\\qquad \\lambda = \\frac{64}{Re}\\text{（層流のみ）}' },
    ],
  },
  {
    stepNumber: 3,
    title: '管路損失を含むベルヌーイの定理：全ヘッド損失を右辺に足し合わせる',
    accentColor: 'emerald',
    description: (
      <p>
        講義ノート（p.34〜36, 41）の枠囲みルールどおり、各種局所損失は「<strong>損失係数 × 速度ヘッド</strong>」で統一的に記述し、
        管摩擦損失（ダルシー・ワイズバッハの式）と合算して拡張ベルヌーイの式に組み込みます。
      </p>
    ),
    formulas: [
      { label: '拡張ベルヌーイの式', tex: '\\frac{u_1^2}{2g} + \\frac{p_1}{\\rho g} + z_1 = \\frac{u_2^2}{2g} + \\frac{p_2}{\\rho g} + z_2 + h_f + \\sum h_{\\square}' },
      { label: 'ダルシー・ワイズバッハ式＆局所損失', tex: 'h_f = \\lambda \\frac{l}{d} \\frac{u_m^2}{2g},\\qquad h_{\\square} = \\zeta_{\\square} \\frac{u^2}{2g}' },
    ],
    checkPoints: [
      'ポンプ揚水問題では、管摩擦の全長 l = H₁ + L₁（鉛直部＋水平部）を忘れずに合算する',
      'ポンプ出口の速度ヘッド u₁²/(2g) を左辺に含めるか（水槽水面は u₂ = 0）を必ず確認する',
    ],
  },
];

const PumpPipeSvg = () => (
  <ScrollableSvgBox minWidthClass="min-w-[420px]">
    <svg
      viewBox="0 0 440 215"
      className="w-full max-w-[440px] h-auto select-none mx-auto"
      role="img"
      aria-label="ポンプ揚水配管系（管摩擦・弁・エルボ・急拡大損失）の模式図"
    >
      {/* ポンプ① */}
      <circle cx="65" cy="175" r="20" fill="#e0f2fe" stroke="#0369a1" strokeWidth="2.2" />
      <text x="65" y="179" textAnchor="middle" fontSize="11" fontWeight="700" fill="#0c4a6e">ポンプ</text>
      <text x="65" y="207" textAnchor="middle" fontSize="11" fontWeight="700" fill="#dc2626">① p₁, u₁</text>
      {/* 鉛直管 H1 */}
      <rect x="59" y="65" width="12" height="90" fill="#bae6fd" stroke="#0369a1" strokeWidth="1.8" />
      <text x="26" y="116" textAnchor="middle" fontSize="11" fontWeight="700" fill="#334e68">H₁=8m</text>
      {/* 弁 ζ_V */}
      <polygon points="52,120 78,120 65,132" fill="#f59e0b" stroke="#92400e" strokeWidth="1.2" />
      <polygon points="52,144 78,144 65,132" fill="#f59e0b" stroke="#92400e" strokeWidth="1.2" />
      <text x="96" y="136" fontSize="10" fontWeight="700" fill="#b45309">弁 ζ_V</text>
      {/* エルボ ζ_E */}
      <path d="M 59,65 A 14,14 0 0,1 73,51 L 235,51 L 235,63 L 71,63 L 71,65 Z" fill="#bae6fd" stroke="#0369a1" strokeWidth="1.8" />
      <text x="72" y="42" textAnchor="middle" fontSize="10" fontWeight="700" fill="#b45309">エルボ ζ_E</text>
      <text x="155" y="44" textAnchor="middle" fontSize="11" fontWeight="700" fill="#334e68">水平部 L₁=5m</text>
      {/* 開放タンク（水面②） */}
      <rect x="235" y="20" width="160" height="72" fill="#e0f2fe" stroke="#334e68" strokeWidth="2" />
      <line x1="235" y1="30" x2="395" y2="30" stroke="#0284c7" strokeWidth="2" />
      <text x="315" y="24" textAnchor="middle" fontSize="11" fontWeight="700" fill="#0369a1">② 水面 (p₀, u₂=0)</text>
      {/* 急拡大 ζ_A */}
      <text x="275" y="76" fontSize="10" fontWeight="700" fill="#b45309">急拡大 ζ_A</text>
      {/* 水面高さ H2 */}
      <line x1="404" y1="30" x2="404" y2="57" stroke="#475569" strokeWidth="1.5" />
      <text x="410" y="48" fontSize="10" fontWeight="700" fill="#334e68">H₂=2m</text>
      {/* 流れ矢印 */}
      <line x1="125" y1="57" x2="185" y2="57" stroke="#2563eb" strokeWidth="2" markerEnd="url(#arrow-blue)" />
    </svg>
  </ScrollableSvgBox>
);

export const CH4_PROBLEMS: ProblemItem[] = [
  {
    id: 'q4-1',
    numberBadge: '問 4-1',
    title: 'レイノルズの相似則（2022年 定期試験 [1]）',
    typeTags: ['相似則', '定期試験 問1 毎回出題'],
    sourceNote: '2022年1月19日 定期試験 [1]（H18〜H27 定期試験問1 と同型・講義ノート p.29 準拠）',
    sourcePriority: 'lecture_handout',
    statement: (
      <p>
        時速 <MathTex tex="U_1 = 90\,\text{km/h}" /> で大気中を走行する自動車の周りの流れを、
        <MathTex tex="1/6" /> 縮小模型を用いて水路（作動流体：水）で再現したい。
        水路の流速 <MathTex tex="U_2\,\text{[m/s]}" /> をいくらにすればよいか。
        ただし空気の動粘性係数を <MathTex tex="\nu_a = 1.5 \times 10^{-5}\,\text{m}^2/\text{s}" />、
        水の動粘性係数を <MathTex tex="\nu_w = 1.0 \times 10^{-6}\,\text{m}^2/\text{s}" /> とする。
      </p>
    ),
    steps: [
      {
        stepLabel: 'STEP 1',
        title: '実機の速度を m/s へ換算し、レイノルズの相似則を立てる',
        color: 'navy',
        content: (
          <div className="space-y-1.5">
            <MathTex
              tex="U_1 = 90\,\text{km/h} = \frac{90}{3.6} = 25.0\,\text{m/s},\qquad \frac{L_1}{L_2} = 6"
              display
            />
            <MathTex
              tex="Re_1 = Re_2 \;\Rightarrow\; \frac{U_1 L_1}{\nu_a} = \frac{U_2 L_2}{\nu_w}"
              display
            />
          </div>
        ),
      },
      {
        stepLabel: 'STEP 2',
        title: '模型流速 U₂ を解く',
        color: 'blue',
        content: (
          <MathTex
            tex="U_2 = U_1 \cdot \frac{L_1}{L_2} \cdot \frac{\nu_w}{\nu_a} = 25.0 \times 6 \times \frac{1.0 \times 10^{-6}}{1.5 \times 10^{-5}} = 25.0 \times 6 \times \frac{1}{15} = 10.0\,\text{m/s}"
            display
          />
        ),
        warningBox: {
          title: '風洞（空気）で実験する場合との比較',
          content: (
            <>
              同じ <MathTex tex="1/6" /> 模型を<strong>空気風洞</strong>で再現すると{' '}
              <MathTex tex="\nu_2 = \nu_1" /> のため <MathTex tex="U_2 = 6 U_1 = 150\,\text{m/s}" /> もの超高速が必要になります。
              水は動粘性係数が空気の <MathTex tex="1/15" /> のため、低い流速で高レイノルズ数を再現できます。
            </>
          ),
        },
      },
    ],
    answerContent: <MathTex tex="U_2 = 10.0\,\text{m/s}" />,
  },
  {
    id: 'q4-2',
    numberBadge: '問 4-2',
    title: 'バッキンガムの π 定理と円管内ポアズイユ流れの導出',
    typeTags: ['次元解析', 'ポアズイユ流れ', '講義 第8〜9回'],
    sourceNote: '講義ノート p.28, p.31〜34 準拠',
    sourcePriority: 'lecture_handout',
    statement: (
      <div className="space-y-2">
        <p>
          (1) 流速 <MathTex tex="U" />、代表長さ <MathTex tex="L" />、密度 <MathTex tex="\rho" />、粘性係数{' '}
          <MathTex tex="\mu" /> の4つの物理量から、バッキンガムの <MathTex tex="\pi" /> 定理を用いて無次元数{' '}
          <MathTex tex="\pi" /> を導け。
        </p>
        <p>
          (2) 半径 <MathTex tex="a" /> の円管内を十分発達した定常層流（ポアズイユ流れ）が流れるとき、
          速度分布 <MathTex tex="u(r)" />、体積流量 <MathTex tex="Q" />、平均流速 <MathTex tex="u_m" /> と最大流速{' '}
          <MathTex tex="u_{\max}" /> の比、および層流の管摩擦係数 <MathTex tex="\lambda" /> を示せ。
        </p>
      </div>
    ),
    steps: [
      {
        stepLabel: 'STEP 1',
        title: '(1) バッキンガムの π 定理：c = a − b で無次元数を決定する',
        color: 'navy',
        content: (
          <div className="space-y-1.5">
            <p>
              物理量 <MathTex tex="a_{\text{量}} = 4" />、基本次元（<MathTex tex="L, M, T" />）
              <MathTex tex="b_{\text{次元}} = 3" /> より、独立な無次元数は{' '}
              <MathTex tex="c = 4 - 3 = 1" /> 個です。
            </p>
            <MathTex
              tex="\pi = U^p L^q \rho^r \mu^s = \left[\frac{L}{T}\right]^p [L]^q \left[\frac{M}{L^3}\right]^r \left[\frac{M}{L T}\right]^s = L^{p+q-3r-s} M^{r+s} T^{-p-s}"
              display
            />
            <p>
              各指数を 0 とおき <MathTex tex="p = 1" /> とすると{' '}
              <MathTex tex="s = -1,\; r = 1,\; q = 1" /> となり、
              <MathTex tex="\pi = \dfrac{\rho U L}{\mu} = Re" /> が得られます。
            </p>
          </div>
        ),
      },
      {
        stepLabel: 'STEP 2',
        title: '(2) 円管内層流（ポアズイユ流れ）の微分方程式と境界条件',
        color: 'blue',
        content: (
          <div className="space-y-1.5">
            <p>
              講義ノート p.31〜32 より、微小円筒要素のせん断応力と圧力勾配のつり合いから、
            </p>
            <MathTex
              tex="\mu \frac{d}{dr}\left(r \frac{du}{dr}\right) = \frac{dp}{dx} r \;\Rightarrow\; u(r) = \frac{1}{4\mu}\left(\frac{dp}{dx}\right) r^2 + C_1 \ln r + C_2"
              display
            />
            <p>
              境界条件：<MathTex tex="r = 0" /> で <MathTex tex="du/dr = 0" /> より <MathTex tex="C_1 = 0" />、
              管壁 <MathTex tex="r = a" /> で滑りなし条件（Nonslip condition）<MathTex tex="u = 0" /> より{' '}
              <MathTex tex="C_2 = -\frac{1}{4\mu}\frac{dp}{dx} a^2" />。
            </p>
            <MathTex
              tex="u(r) = \frac{1}{4\mu}\left(\frac{dp}{dx}\right)(r^2 - a^2) = \frac{1}{4\mu}\left(\frac{\Delta p}{l}\right)(a^2 - r^2)"
              display
            />
            <MathTex
              tex="Q = \int_0^a 2\pi r u(r)\,dr = \frac{\pi}{8\mu}\left(\frac{\Delta p}{l}\right) a^4,\qquad u_m = \frac{Q}{\pi a^2} = \frac{1}{2} u_{\max}"
              display
            />
            <MathTex
              tex="h_f = \frac{\Delta p}{\rho g} = \frac{32 \mu l u_m}{\rho g d^2} = \frac{64}{Re}\frac{l}{d}\frac{u_m^2}{2g} \;\Rightarrow\; \lambda = \frac{64}{Re}"
              display
            />
          </div>
        ),
      },
    ],
    answerContent: (
      <span>
        (1) <MathTex tex="\pi = \dfrac{\rho U L}{\mu} = Re" /> ／ (2){' '}
        <MathTex tex="u_m = \frac{1}{2}u_{\max},\; \lambda = \frac{64}{Re}" />
      </span>
    ),
  },
  {
    id: 'q4-3',
    numberBadge: '問 4-3',
    title: '入口損失と管摩擦損失を含む斜め円管の流出速度（講義ノート p.41 例題）',
    typeTags: ['管路損失', '講義ノート例題'],
    sourceNote: '講義ノート 第11回 p.41 例題',
    sourcePriority: 'lecture_handout',
    statement: (
      <p>
        大気開放の水槽側壁（水面から深さ <MathTex tex="H = 2\,\text{m}" /> の位置）に、
        鉛直方向から <MathTex tex="60^\circ" /> 傾いた長さ <MathTex tex="l = 10\,\text{m}" />、内径{' '}
        <MathTex tex="d = 4\,\text{cm}" /> の円管が接続され、管出口は大気へ開放されている。
        管摩擦損失係数 <MathTex tex="\lambda = 0.02" />、入口損失係数 <MathTex tex="\zeta_e = 0.7" /> とするとき、
        管出口での流出速度 <MathTex tex="u\,\text{[m/s]}" /> と体積流量 <MathTex tex="Q\,\text{[m}^3/\text{s]}" /> を求めよ。
        ただし <MathTex tex="g = 9.8\,\text{m/s}^2" /> とする。
      </p>
    ),
    steps: [
      {
        stepLabel: 'STEP 1',
        title: '水槽水面と管出口の3つのヘッドを表で整理する',
        color: 'navy',
        content: (
          <div className="space-y-1.5">
            <p>
              管出口を位置ヘッドの基準（<MathTex tex="z_2 = 0" />）に取ると、水槽水面の高さは{' '}
              <MathTex tex="z_1 = H + l\cos 60^\circ = 2 + 10 \times 0.5 = 7.0\,\text{m}" /> です。
              水面・管出口とも大気圧（ゲージ圧 0）、水面速度は 0 となります。
            </p>
            <MathTex
              tex="0 + 0 + (H + l\cos 60^\circ) = \frac{u^2}{2g} + 0 + 0 + \zeta_e \frac{u^2}{2g} + \lambda \frac{l}{d} \frac{u^2}{2g}"
              display
            />
          </div>
        ),
      },
      {
        stepLabel: 'STEP 2',
        title: '流出速度 u と体積流量 Q を計算する',
        color: 'blue',
        content: (
          <div className="space-y-1.5">
            <MathTex
              tex="u = \sqrt{\frac{2g(H + l\cos 60^\circ)}{1 + \zeta_e + \lambda \dfrac{l}{d}}} = \sqrt{\frac{2 \times 9.8 \times 7.0}{1 + 0.7 + 0.02 \times \dfrac{10}{0.04}}} = \sqrt{\frac{137.2}{6.7}} \approx 4.53\,\text{m/s}"
              display
            />
            <MathTex
              tex="Q = \frac{\pi}{4} d^2 u = \frac{\pi}{4} (0.04)^2 \times 4.525 \approx 5.69 \times 10^{-3}\,\text{m}^3/\text{s}"
              display
            />
          </div>
        ),
      },
    ],
    answerContent: (
      <span>
        <MathTex tex="u = 4.53\,\text{m/s}" /> ／ <MathTex tex="Q \approx 5.69 \times 10^{-3}\,\text{m}^3/\text{s}" />
      </span>
    ),
  },
  {
    id: 'q4-4',
    numberBadge: '問 4-4',
    title: 'ポンプ揚水配管系の吐出圧力とポンプ動力（管路損失総まとめ）',
    typeTags: ['ポンプ配管', '2022定期試験[3]・演習頻出'],
    sourceNote: '2023年度演習第5回問5（2022年定期試験[3]・2020/2021/2022第6回と同型）',
    sourcePriority: 'lecture_handout',
    statement: (
      <p>
        内径 <MathTex tex="d = 10.0\,\text{cm}" /> の配管でポンプから上部の大気開放タンクへ水（
        <MathTex tex="\rho_w = 1000\,\text{kg/m}^3" />）を流量{' '}
        <MathTex tex="Q = 12.5 \times 10^{-3}\,\text{m}^3/\text{s}" /> で揚水している。
        鉛直管長 <MathTex tex="H_1 = 8.00\,\text{m}" />、水平管長 <MathTex tex="L_1 = 5.00\,\text{m}" />、
        管流入部からタンク水面までの高さ <MathTex tex="H_2 = 2.00\,\text{m}" />、
        管摩擦係数 <MathTex tex="\lambda = 0.0250" />、弁の損失係数 <MathTex tex="\zeta_V = 3.50" />、
        エルボの損失係数 <MathTex tex="\zeta_E = 1.20" />、タンク流入急拡大の損失係数{' '}
        <MathTex tex="\zeta_A = 1.00" /> とするとき、ポンプ出口ゲージ圧{' '}
        <MathTex tex="p_1 - p_0\,\text{[kPa]}" /> とポンプの理論動力{' '}
        <MathTex tex="L_t = (p_1 - p_0)Q\,\text{[kW]}" /> を求めよ。ただし{' '}
        <MathTex tex="g = 9.81\,\text{m/s}^2" /> とする。
      </p>
    ),
    diagram: <PumpPipeSvg />,
    diagramCaption: '図4-1：ポンプ出口①から大気開放タンク水面②までの揚水配管系',
    steps: [
      {
        stepLabel: 'STEP 1',
        title: '管内平均流速 u と全ヘッド損失 h_loss を求める',
        color: 'navy',
        content: (
          <div className="space-y-1.5">
            <MathTex
              tex="u = \frac{Q}{\frac{\pi}{4} d^2} = \frac{12.5 \times 10^{-3}}{\frac{\pi}{4}(0.100)^2} \approx 1.592\,\text{m/s}"
              display
            />
            <p>
              管の全長は <MathTex tex="L = H_1 + L_1 = 8.00 + 5.00 = 13.0\,\text{m}" /> なので、全損失ヘッドは：
            </p>
            <MathTex
              tex="h_{\mathrm{loss}} = \left(\lambda \frac{H_1 + L_1}{d} + \zeta_V + \zeta_E + \zeta_A\right)\frac{u^2}{2g} = \left(0.0250 \times \frac{13.0}{0.100} + 3.50 + 1.20 + 1.00\right)\frac{1.592^2}{2 \times 9.81}"
              display
            />
            <MathTex
              tex="= (3.25 + 5.70) \times 0.1291 \approx 1.155\,\text{m}"
              display
            />
          </div>
        ),
      },
      {
        stepLabel: 'STEP 2',
        title: 'ポンプ出口①とタンク水面②の間で拡張ベルヌーイの式を解く',
        color: 'blue',
        content: (
          <div className="space-y-1.5">
            <p>
              ポンプ出口①（<MathTex tex="z_1 = 0,\; u_1 = u" />）とタンク水面②（
              <MathTex tex="z_2 = H_1 + H_2 = 10.0\,\text{m},\; p_2 = p_0,\; u_2 = 0" />）に適用します。
            </p>
            <MathTex
              tex="\frac{u^2}{2g} + \frac{p_1}{\rho_w g} + 0 = 0 + \frac{p_0}{\rho_w g} + (H_1 + H_2) + h_{\mathrm{loss}}"
              display
            />
            <MathTex
              tex="p_1 - p_0 = \rho_w g (H_1 + H_2 + h_{\mathrm{loss}}) - \frac{1}{2}\rho_w u^2"
              display
            />
            <MathTex
              tex="= 1000 \times 9.81 \times (10.0 + 1.155) - \frac{1}{2} \times 1000 \times 1.592^2 \approx 109.44 - 1.27 = 108.2\,\text{kPa} \approx 108\,\text{kPa}"
              display
            />
            <MathTex
              tex="L_t = (p_1 - p_0) Q = 108.17 \times 10^3 \times 12.5 \times 10^{-3} \approx 1.35\,\text{kW}"
              display
            />
          </div>
        ),
        warningBox: {
          title: '2022年定期試験 [3] の記号解答の形',
          content: (
            <>
              記号問題（2022年定期試験 [3]）では{' '}
              <MathTex tex="p_1 = p_0 + \rho_w g (H_1 + H_2) + \frac{1}{2}\rho_w u^2 \left(\lambda\frac{H_1+L_1}{d} + \zeta_V + \zeta_E + \zeta_A - 1\right)" />{' '}
              （ここで <MathTex tex="u = \frac{4Q}{\pi d^2}" />）と整理できます。
            </>
          ),
        },
      },
    ],
    answerContent: (
      <span>
        <MathTex tex="p_1 - p_0 \approx 108\,\text{kPa}" /> ／{' '}
        <MathTex tex="L_t \approx 1.35\,\text{kW}" />
      </span>
    ),
  },
];
