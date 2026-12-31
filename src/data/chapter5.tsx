import type { FlowchartStep, ProblemItem } from '../types/content';
import { MathTex } from '../components/common/MathTex';
import { ScrollableSvgBox } from '../components/common/ScrollableSvgBox';

export const CH5_FLOWCHART_STEPS: FlowchartStep[] = [
  {
    stepNumber: 1,
    title: '連続の式（非圧縮）と渦なし条件（w_z = 0）を確認する',
    accentColor: 'navy',
    description: (
      <p>
        定期試験の問5に頻出する速度場 <MathTex tex="(u, v)" /> の解析では、まず非圧縮連続の式で流れが成立するかを確認し、
        次に渦度 <MathTex tex="w_z = 0" /> かどうかで速度ポテンシャル <MathTex tex="\phi" /> の存在を判定します（講義ノート p.47, 51）。
      </p>
    ),
    formulas: [
      { label: '非圧縮連続の式', tex: '\\frac{\\partial u}{\\partial x} + \\frac{\\partial v}{\\partial y} = 0' },
      { label: '渦度（渦なし判定）', tex: 'w_z = \\frac{\\partial v}{\\partial x} - \\frac{\\partial u}{\\partial y} = 0\\;\\text{（渦なしなら }\\phi\\text{ が存在）}' },
    ],
  },
  {
    stepNumber: 2,
    title: 'コーシー・リーマンの関係から φ または ψ を積分して求める',
    accentColor: 'blue',
    description: (
      <p>
        <MathTex tex="u = \partial\phi/\partial x" /> を <MathTex tex="x" /> で積分する際、積分定数は{' '}
        <MathTex tex="y" /> の関数 <MathTex tex="C(y)" /> として残し、
        <MathTex tex="v = \partial\phi/\partial y" /> と比較して <MathTex tex="C(y)" /> を決定します。
      </p>
    ),
    formulas: [
      {
        label: 'コーシー・リーマンの関係（直交座標）',
        tex: 'u = \\frac{\\partial \\phi}{\\partial x} = \\frac{\\partial \\psi}{\\partial y},\\qquad v = \\frac{\\partial \\phi}{\\partial y} = -\\frac{\\partial \\psi}{\\partial x}',
      },
      {
        label: 'コーシー・リーマンの関係（極座標）',
        tex: 'v_r = \\frac{\\partial \\phi}{\\partial r} = \\frac{\\partial \\psi}{r\\partial \\theta},\\qquad v_\\theta = \\frac{\\partial \\phi}{r\\partial \\theta} = -\\frac{\\partial \\psi}{\\partial r}',
      },
    ],
    checkPoints: [
      '流線 ψ = const と等ポテンシャル線 φ = const は常に直交する',
      '2つの流線間の単位奥行き流量は Q = ψ₂ − ψ₁（講義ノート p.44）',
    ],
  },
  {
    stepNumber: 3,
    title: '複素速度ポテンシャル W(z) = φ + iψ と円柱まわりの流れ・循環',
    accentColor: 'purple',
    description: (
      <p>
        講義ノート p.50 の赤星印「一番簡単なやり方」どおり、複素速度{' '}
        <MathTex tex="dW/dz = u - iv" /> の実部・虚部比較で流速とよどみ点（<MathTex tex="dW/dz = 0" />）を一発で求めます。
        循環 <MathTex tex="\Gamma" /> は<strong>反時計回りが正</strong>（講義ノート p.45〜46）。
      </p>
    ),
    formulas: [
      { label: '複素速度・絶対速度', tex: '\\frac{dW}{dz} = u - iv,\\qquad q = \\left|\\frac{dW}{dz}\\right| = \\sqrt{u^2 + v^2}' },
      { label: 'クッタ・ジューコフスキーの定理', tex: 'L = -\\rho U \\Gamma\\quad(\\text{反時計回りの循環を正})' },
    ],
  },
];

const CylinderStagnationSvg = () => (
  <ScrollableSvgBox minWidthClass="min-w-[520px]">
    <svg
      viewBox="0 0 540 165"
      className="w-full max-w-[540px] h-auto select-none mx-auto"
      role="img"
      aria-label="循環 Γ の大きさによる円柱まわりのよどみ点3パターンの分類図"
    >
      {/* パターン1: Γ < 4πaU */}
      <g transform="translate(90, 82)">
        <circle cx="0" cy="0" r="30" fill="#e0f2fe" stroke="#0369a1" strokeWidth="2" />
        <path d="M -72,18 C -48,18 -36,16 -24,18" fill="none" stroke="#0284c7" strokeWidth="1.6" />
        <path d="M 24,18 C 36,16 48,18 72,18" fill="none" stroke="#0284c7" strokeWidth="1.6" />
        <path d="M -72,-28 C -30,-48 30,-48 72,-28" fill="none" stroke="#0284c7" strokeWidth="1.4" />
        <circle cx="-24" cy="18" r="4" fill="#dc2626" />
        <circle cx="24" cy="18" r="4" fill="#dc2626" />
        <text x="0" y="-56" textAnchor="middle" fontSize="11" fontWeight="700" fill="#0c4a6e">
          (1) Γ &lt; 4πaU
        </text>
        <text x="0" y="64" textAnchor="middle" fontSize="10" fill="#475569">
          円柱下側表面に2点
        </text>
      </g>
      {/* パターン2: Γ = 4πaU */}
      <g transform="translate(270, 82)">
        <circle cx="0" cy="0" r="30" fill="#e0f2fe" stroke="#0369a1" strokeWidth="2" />
        <path d="M -72,30 C -35,30 -15,30 0,30 C 15,30 35,30 72,30" fill="none" stroke="#0284c7" strokeWidth="1.6" />
        <path d="M -72,-28 C -30,-52 30,-52 72,-28" fill="none" stroke="#0284c7" strokeWidth="1.4" />
        <circle cx="0" cy="30" r="4.5" fill="#dc2626" />
        <text x="0" y="-56" textAnchor="middle" fontSize="11" fontWeight="700" fill="#0c4a6e">
          (2) Γ = 4πaU
        </text>
        <text x="0" y="64" textAnchor="middle" fontSize="10" fill="#475569">
          円柱最下端で1点に合体
        </text>
      </g>
      {/* パターン3: Γ > 4πaU */}
      <g transform="translate(450, 82)">
        <circle cx="0" cy="0" r="30" fill="#e0f2fe" stroke="#0369a1" strokeWidth="2" />
        <ellipse cx="0" cy="5" rx="40" ry="42" fill="none" stroke="#0284c7" strokeWidth="1.5" strokeDasharray="3,2" />
        <path d="M -72,47 C -30,47 -10,47 0,47 C 10,47 30,47 72,47" fill="none" stroke="#0284c7" strokeWidth="1.6" />
        <circle cx="0" cy="47" r="4.5" fill="#dc2626" />
        <text x="0" y="-56" textAnchor="middle" fontSize="11" fontWeight="700" fill="#0c4a6e">
          (3) Γ &gt; 4πaU
        </text>
        <text x="0" y="68" textAnchor="middle" fontSize="10" fill="#475569">
          円柱外の負の虚軸上に1点
        </text>
      </g>
    </svg>
  </ScrollableSvgBox>
);

export const CH5_PROBLEMS: ProblemItem[] = [
  {
    id: 'q5-1',
    numberBadge: '問5-1',
    title: '2次元流れの連続式・渦なし判定と速度ポテンシャル φ の導出（定期試験 問5）',
    typeTags: ['渦なし判定', '速度ポテンシャル', '定期試験 問5 超頻出'],
    sourceNote: '講義ノート p.51 例題 ／ 定期試験 H18〜H26 問5（頻出パターン）',
    sourcePriority: 'lecture_handout',
    statement: (
      <div className="space-y-2">
        <p>次の2つの2次元速度場について、非圧縮性流れとして成立するか、渦なし流れか判定し、渦なし流れであれば速度ポテンシャル <MathTex tex="\phi" /> を求めよ。</p>
        <p>
          (1) <MathTex tex="u = -\dfrac{3}{2} y,\quad v = x" />（H21・H23定期試験 問5(1)）
        </p>
        <p>
          (2) <MathTex tex="u = 2x + 4y,\quad v = 4x - 2y" />（講義ノート 第13回 p.51 例題）
        </p>
      </div>
    ),
    steps: [
      {
        stepLabel: 'STEP 1',
        title: '(1) の連続式・渦度 w_z を判定する',
        color: 'navy',
        content: (
          <div className="space-y-1.5">
            <MathTex
              tex="\frac{\partial u}{\partial x} + \frac{\partial v}{\partial y} = 0 + 0 = 0\quad(\text{連続式成立})"
              display
            />
            <MathTex
              tex="w_z = \frac{\partial v}{\partial x} - \frac{\partial u}{\partial y} = 1 - \left(-\frac{3}{2}\right) = \frac{5}{2} \neq 0\quad(\text{渦あり流れ：}\phi\text{ は存在しない})"
              display
            />
          </div>
        ),
      },
      {
        stepLabel: 'STEP 2',
        title: '(2) の連続式・渦度判定ののち、偏微分を積分して φ を求める',
        color: 'blue',
        content: (
          <div className="space-y-1.5">
            <MathTex
              tex="\frac{\partial u}{\partial x} + \frac{\partial v}{\partial y} = 2 + (-2) = 0\;\text{（成立）},\qquad w_z = \frac{\partial v}{\partial x} - \frac{\partial u}{\partial y} = 4 - 4 = 0\;\text{（渦なし）}"
              display
            />
            <p>
              <MathTex tex="\dfrac{\partial \phi}{\partial x} = u = 2x + 4y" /> を <MathTex tex="x" /> で積分すると、
            </p>
            <MathTex
              tex="\phi(x, y) = x^2 + 4xy + C(y)"
              display
            />
            <p>
              これを <MathTex tex="y" /> で偏微分して <MathTex tex="v" /> と比較します。
            </p>
            <MathTex
              tex="\frac{\partial \phi}{\partial y} = 4x + \frac{dC}{dy} = 4x - 2y \;\Rightarrow\; \frac{dC}{dy} = -2y \;\Rightarrow\; C(y) = -y^2 + C_0"
              display
            />
            <MathTex
              tex="\therefore\;\phi = x^2 + 4xy - y^2\;\;(+ C_0)"
              display
            />
          </div>
        ),
        warningBox: {
          title: 'もう1つの超頻出形（H20・H26・演習第6回）',
          content: (
            <>
              <MathTex tex="u = x^2 - y^2,\; v = -2xy" /> も定番です。同じ手順で{' '}
              <MathTex tex="w_z = -2y - (-2y) = 0" />、
              <MathTex tex="\phi = \frac{1}{3}x^3 - xy^2 + C_0" /> となります。
            </>
          ),
        },
      },
    ],
    answerContent: (
      <span>
        (1) 渦あり（<MathTex tex="w_z = 5/2 \neq 0" />、<MathTex tex="\phi" /> なし） ／ (2) 渦なし、
        <MathTex tex="\phi = x^2 + 4xy - y^2 + C_0" />
      </span>
    ),
  },
  {
    id: 'q5-2',
    numberBadge: '問5-2',
    title: '流れ関数 ψ からの流速・流量・渦度・静圧の算出',
    typeTags: ['流れ関数', '演習第6回'],
    sourceNote: '2023年度 流体力学演習 第6回 問2（講義ノート p.43〜44 準拠）',
    sourcePriority: 'lecture_handout',
    statement: (
      <p>
        2次元流れの流れ関数が <MathTex tex="\psi = 2x^2 - 4y" /> で与えられている。
        (1) 速度成分 <MathTex tex="(u, v)" />、(2) 点 <MathTex tex="(0,0)" /> と点{' '}
        <MathTex tex="(3,1)" /> の間を通過する単位奥行きあたりの流量 <MathTex tex="Q" />、
        (3) 渦度 <MathTex tex="w_z" />、(4) 空気流（<MathTex tex="\rho_{\mathrm{air}} = 1.2\,\text{kg/m}^3" />、重力無視）で点{' '}
        <MathTex tex="(0,0)" /> の静圧が <MathTex tex="50\,\text{Pa}" />（ゲージ圧）のとき、点{' '}
        <MathTex tex="(2,2)" /> の静圧 <MathTex tex="p_2" /> を求めよ。
      </p>
    ),
    steps: [
      {
        stepLabel: 'STEP 1',
        title: '流れ関数の定義式から速度 (u, v)・流量 Q・渦度 w_z を求める',
        color: 'navy',
        content: (
          <div className="space-y-1.5">
            <MathTex
              tex="u = \frac{\partial \psi}{\partial y} = -4,\qquad v = -\frac{\partial \psi}{\partial x} = -4x"
              display
            />
            <MathTex
              tex="Q = \psi(3,1) - \psi(0,0) = (2 \cdot 3^2 - 4 \cdot 1) - 0 = 14\,\text{m}^2/\text{s}\;\;(\text{単位奥行きあたり})"
              display
            />
            <MathTex
              tex="w_z = \frac{\partial v}{\partial x} - \frac{\partial u}{\partial y} = -4 - 0 = -4"
              display
            />
          </div>
        ),
      },
      {
        stepLabel: 'STEP 2',
        title: '2点が同一流線上にあることを確認し、ベルヌーイの定理で静圧 p₂ を求める',
        color: 'blue',
        content: (
          <div className="space-y-1.5">
            <p>
              <MathTex tex="\psi(0,0) = 0" /> かつ <MathTex tex="\psi(2,2) = 2(4) - 4(2) = 0" /> なので、
              2点は<strong>同一流線上</strong>にあり（渦あり流れでも同一流線上ならベルヌーイの式が成立）、
            </p>
            <MathTex
              tex="V_1^2 = (-4)^2 + 0^2 = 16,\qquad V_2^2 = (-4)^2 + (-8)^2 = 80"
              display
            />
            <MathTex
              tex="p_2 = p_1 + \frac{1}{2}\rho_{\mathrm{air}}(V_1^2 - V_2^2) = 50 + \frac{1}{2}(1.2)(16 - 80) = 50 - 38.4 = 11.6\,\text{Pa} \approx 12\,\text{Pa}"
              display
            />
          </div>
        ),
      },
    ],
    answerContent: (
      <span>
        (1) <MathTex tex="u=-4,\; v=-4x" /> ／ (2) <MathTex tex="Q=14\,\text{m}^2/\text{s}" /> ／ (3){' '}
        <MathTex tex="w_z=-4" /> ／ (4) <MathTex tex="p_2 \approx 12\,\text{Pa}" />
      </span>
    ),
    answerNote: '重力あり（y軸上向き、g=9.81 m/s²）で計算すると p₂ = 11.6 − 1.2×9.81×2 ≈ −12 Pa（演習略解では両方正解扱い）。',
  },
  {
    id: 'q5-3',
    numberBadge: '問5-3',
    title: '複素速度ポテンシャル（一様流＋わき出し・よどみ点）',
    typeTags: ['複素ポテンシャル', 'ランキン半体', '講義 第13回'],
    sourceNote: '講義ノート p.53〜54 ／ 2023年度 演習第6回 問3',
    sourcePriority: 'lecture_handout',
    statement: (
      <p>
        一様流（速度 <MathTex tex="U > 0" />）と原点にある強さ <MathTex tex="m > 0" /> のわき出しを重ね合わせた
        複素速度ポテンシャル <MathTex tex="W(z) = Uz + \dfrac{m}{2\pi}\ln z" /> について、
        (1) 速度ポテンシャル <MathTex tex="\phi" /> と流れ関数 <MathTex tex="\psi" />、
        (2) 速度成分 <MathTex tex="(u, v)" />、(3) よどみ点（Stagnation point）の座標を求めよ。
      </p>
    ),
    steps: [
      {
        stepLabel: 'STEP 1',
        title: 'z = r e^{iθ} を代入し、実部 φ と虚部 ψ に分離する',
        color: 'navy',
        content: (
          <div className="space-y-1.5">
            <MathTex
              tex="W(z) = U r e^{i\theta} + \frac{m}{2\pi}\ln(r e^{i\theta}) = \left(Ur\cos\theta + \frac{m}{2\pi}\ln r\right) + i\left(Ur\sin\theta + \frac{m}{2\pi}\theta\right)"
              display
            />
            <MathTex
              tex="\phi = Ux + \frac{m}{2\pi}\ln\sqrt{x^2 + y^2},\qquad \psi = Uy + \frac{m}{2\pi}\tan^{-1}\!\left(\frac{y}{x}\right)"
              display
            />
          </div>
        ),
      },
      {
        stepLabel: 'STEP 2',
        title: '複素速度 dW/dz = u − iv から速度成分とよどみ点を求める',
        color: 'blue',
        content: (
          <div className="space-y-1.5">
            <MathTex
              tex="\frac{dW}{dz} = U + \frac{m}{2\pi z} = U + \frac{m}{2\pi}\frac{x - iy}{x^2 + y^2} = u - iv"
              display
            />
            <MathTex
              tex="\therefore\; u = U + \frac{m}{2\pi}\frac{x}{x^2 + y^2},\qquad v = \frac{m}{2\pi}\frac{y}{x^2 + y^2}"
              display
            />
            <p>
              よどみ点（<MathTex tex="u = 0,\; v = 0" />）は <MathTex tex="y = 0" /> より：
            </p>
            <MathTex
              tex="U + \frac{m}{2\pi x} = 0 \;\Rightarrow\; x = -\frac{m}{2\pi U},\quad y = 0"
              display
            />
          </div>
        ),
      },
    ],
    answerContent: (
      <span>
        よどみ点：<MathTex tex="(x, y) = \left(-\dfrac{m}{2\pi U},\, 0\right)" />
      </span>
    ),
  },
  {
    id: 'q5-4',
    numberBadge: '問5-4',
    title: '円柱まわりのポテンシャル流れと循環による揚力・よどみ点分類',
    typeTags: ['円柱まわり流れ', 'クッタ・ジューコフスキー', '講義 第13〜14回'],
    sourceNote: '講義ノート p.56〜無番号（第13〜14回）／ 2021・2022年度 演習第6回',
    sourcePriority: 'lecture_handout',
    statement: (
      <p>
        速度 <MathTex tex="U" /> の一様流中に置かれた半径 <MathTex tex="a" /> の円柱まわりの流れに、
        時計回りの循環 <MathTex tex="-\Gamma" />（<MathTex tex="\Gamma > 0" />）を重ね合わせた流れ
        <MathTex tex="W(z) = U\left(z + \dfrac{a^2}{z}\right) - \dfrac{\Gamma}{2\pi i}\ln z" /> を考える。
        (1) 循環なし（<MathTex tex="\Gamma = 0" />）の円柱表面速度 <MathTex tex="v_\theta" /> と表面圧力分布{' '}
        <MathTex tex="p_s - p_0" />、(2) 循環 <MathTex tex="-\Gamma" /> ありのときの揚力 <MathTex tex="L" />、
        (3) <MathTex tex="\Gamma" /> と <MathTex tex="4\pi a U" /> の大小によるよどみ点の位置分類を示せ。
      </p>
    ),
    diagram: <CylinderStagnationSvg />,
    diagramCaption: '図5-4：循環 Γ の大きさによる円柱まわりのよどみ点位置3パターン（講義ノート第14回）',
    steps: [
      {
        stepLabel: 'STEP 1',
        title: '(1) 循環なし（Γ = 0）の表面速度と圧力分布・ダランベールの背理定理',
        color: 'navy',
        content: (
          <div className="space-y-1.5">
            <p>
              一様流＋二重わき出し（<MathTex tex="k = Ua^2" />）より <MathTex tex="r = a" /> で <MathTex tex="v_r = 0" /> となり、
            </p>
            <MathTex
              tex="v_\theta\big|_{r=a} = -2 U \sin\theta"
              display
            />
            <MathTex
              tex="p_s - p_0 = \frac{1}{2}\rho U^2 (1 - 4\sin^2\theta)"
              display
            />
            <p className="text-xs text-slate-600">
              ※前後対称の圧力分布となるため抗力は 0（<strong>ダランベールの背理定理</strong>）。
              遠方静圧と等しくなる点（<MathTex tex="p_s = p_0" />）は <MathTex tex="\sin\theta = \pm 1/2" /> より{' '}
              <MathTex tex="\theta = 30^\circ, 150^\circ, 210^\circ, 330^\circ" /> の4点。
            </p>
          </div>
        ),
      },
      {
        stepLabel: 'STEP 2',
        title: '(2)(3) 循環 −Γ ありの表面速度・揚力 L・よどみ点条件',
        color: 'purple',
        content: (
          <div className="space-y-1.5">
            <MathTex
              tex="v_{\theta s} = -2U\sin\theta - \frac{\Gamma}{2\pi a},\qquad L = -\int_0^{2\pi}(p_s - p_0)\sin\theta\cdot a\,d\theta = \rho U \Gamma = -\rho U(-\Gamma)"
              display
            />
            <p>
              円柱表面のよどみ点条件 <MathTex tex="v_{\theta s} = 0" /> より <MathTex tex="\sin\theta_{\mathrm{stag}} = -\dfrac{\Gamma}{4\pi a U}" />、
              複素速度 <MathTex tex="dW/dz = 0" /> を解くと：
            </p>
            <MathTex
              tex="z = \pm\sqrt{a^2 - \frac{\Gamma^2}{16\pi^2 U^2}} - i\frac{\Gamma}{4\pi U}"
              display
            />
            <p>
              根号内の符号から、(1) <MathTex tex="\Gamma < 4\pi a U" />：円柱下側表面に2点、
              (2) <MathTex tex="\Gamma = 4\pi a U" />：円柱最下端（<MathTex tex="\theta = -\pi/2" />）に1点、
              (3) <MathTex tex="\Gamma > 4\pi a U" />：円柱外の負の虚軸上に1点となります。
            </p>
          </div>
        ),
      },
    ],
    answerContent: (
      <span>
        (1) <MathTex tex="p_s - p_0 = \frac{1}{2}\rho U^2(1-4\sin^2\theta)" /> ／ (2){' '}
        <MathTex tex="L = \rho U \Gamma" /> ／ (3) 境界 <MathTex tex="\Gamma = 4\pi a U" /> で3分類
      </span>
    ),
  },
];
