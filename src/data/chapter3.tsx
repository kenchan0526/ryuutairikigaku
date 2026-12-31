import type { FlowchartStep, ProblemItem } from '../types/content';
import { MathTex } from '../components/common/MathTex';
import { ScrollableSvgBox } from '../components/common/ScrollableSvgBox';

export const CH3_FLOWCHART_STEPS: FlowchartStep[] = [
  {
    stepNumber: 1,
    title: '検査体積（検査面）と座標軸を決め、流入・流出の速度成分を整理する',
    accentColor: 'navy',
    description: (
      <p>
        講義ノート（p.18〜19）に従い、検査体積に流入する断面①・流出する断面②の速度成分{' '}
        <MathTex tex="(v_{1x}, v_{1y}),\; (v_{2x}, v_{2y})" /> と圧力{' '}
        <MathTex tex="p_1, p_2" /> を図示します。大気開放の自由噴流では圧力項が相殺して 0 になります。
      </p>
    ),
    formulas: [
      {
        label: '運動量保存則（x方向）',
        tex: '\\rho Q (v_{2x} - v_{1x}) = (p_1 A_1)_x - (p_2 A_2)_x + (\\tau S)_x + (\\rho g V)_x + F_x',
      },
      {
        label: '運動量保存則（y方向）',
        tex: '\\rho Q (v_{2y} - v_{1y}) = (p_1 A_1)_y - (p_2 A_2)_y + (\\tau S)_y + (\\rho g V)_y + F_y',
      },
    ],
  },
  {
    stepNumber: 2,
    title: '「流体が受ける力 F」と「板・管壁が受ける反作用 F′ (または f)」の符号を厳密に区別する',
    accentColor: 'blue',
    description: (
      <p>
        運動量保存則の右辺に入る <MathTex tex="F_x, F_y" /> は「<strong>流体が壁・物体から受ける力</strong>」です。
        試験で問われる「<strong>板・曲がり管・物体が流体から受ける力</strong>」は反作用となるため、最後に必ず符号を反転します。
      </p>
    ),
    formulas: [
      { label: '反作用（板・管壁・物体が受ける力）', tex: "F'_x = -F_x,\\qquad F'_y = -F_y\\quad(\\text{演習プリントでは } f_x = -F_x,\\; f_y = -F_y)" },
    ],
    checkPoints: [
      '「流出 − 流入 ＝ 外力の和」の符号順を崩さない',
      '大気に囲まれた曲がり管で「正味の力」を求める場合はゲージ圧を用いる（演習第5回 One Point）',
    ],
  },
  {
    stepNumber: 3,
    title: '回転体（スプリンクラー・ポンプ）は角運動量保存則、物体抗力は後流積分または C_D 式を使う',
    accentColor: 'emerald',
    description: (
      <p>
        回転スプリンクラーではノズル出口の<strong>絶対周方向速度</strong>{' '}
        <MathTex tex="v_\theta = v_{\mathrm{rel}}\cos\beta - R\omega" /> に注意します。
        一様流中の物体抗力・揚力は、講義ノート p.26 の無次元係数式を用います。
      </p>
    ),
    formulas: [
      { label: '角運動量（トルク）', tex: 'T = \\rho Q (r_2 v_2 \\cos\\theta_2 - r_1 v_1 \\cos\\theta_1)' },
      { label: '抗力 D・揚力 L', tex: 'D = C_D \\cdot \\frac{1}{2}\\rho V^2 S,\\qquad L = C_L \\cdot \\frac{1}{2}\\rho V^2 S' },
    ],
  },
];

const BendPipeSvg = () => (
  <ScrollableSvgBox minWidthClass="min-w-[400px]">
    <svg
      viewBox="0 0 420 200"
      className="w-full max-w-[420px] h-auto select-none mx-auto"
      role="img"
      aria-label="水平90度曲がり管（ベンド管）の検査体積と作用力の模式図"
    >
      {/* 曲がり管本体 */}
      <path
        d="M 70,130 L 180,130 A 55,55 0 0,0 235,75 L 235,35 L 285,35 L 285,75 A 105,105 0 0,1 180,180 L 70,180 Z"
        fill="#e0f2fe"
        stroke="#0369a1"
        strokeWidth="2"
      />
      {/* 検査面（破線） */}
      <line x1="90" y1="126" x2="90" y2="184" stroke="#dc2626" strokeWidth="2" strokeDasharray="4,3" />
      <line x1="231" y1="50" x2="289" y2="50" stroke="#dc2626" strokeWidth="2" strokeDasharray="4,3" />
      {/* 入口① */}
      <line x1="42" y1="155" x2="108" y2="155" stroke="#2563eb" strokeWidth="2.5" markerEnd="url(#arrow-blue)" />
      <text x="64" y="120" textAnchor="middle" fontSize="11" fontWeight="700" fill="#0c4a6e">
        ① <tspan className="math-var">V</tspan><tspan baselineShift="sub" fontSize="9">1</tspan>, <tspan className="math-var">p</tspan><tspan baselineShift="sub" fontSize="9">1</tspan>
      </text>
      {/* 出口② */}
      <line x1="260" y1="88" x2="260" y2="22" stroke="#2563eb" strokeWidth="2.5" markerEnd="url(#arrow-blue)" />
      <text x="334" y="45" textAnchor="middle" fontSize="11" fontWeight="700" fill="#0c4a6e">
        ② <tspan className="math-var">V</tspan><tspan baselineShift="sub" fontSize="9">2</tspan>, <tspan className="math-var">p</tspan><tspan baselineShift="sub" fontSize="9">2</tspan> (θ = 90°)
      </text>
      {/* 管が受ける合力 f */}
      <line x1="230" y1="125" x2="292" y2="178" stroke="#dc2626" strokeWidth="2.5" markerEnd="url(#arrow-red)" />
      <text x="342" y="168" textAnchor="middle" fontSize="11" fontWeight="700" fill="#dc2626">
        管が受ける力 <tspan className="math-var">f</tspan> = (−<tspan className="math-var">F</tspan>)
      </text>
      {/* 座標軸 */}
      <line x1="24" y1="45" x2="62" y2="45" stroke="#334e68" strokeWidth="1.5" markerEnd="url(#arrow-navy)" />
      <line x1="24" y1="45" x2="24" y2="15" stroke="#334e68" strokeWidth="1.5" markerEnd="url(#arrow-navy)" />
      <text x="68" y="49" fontSize="11" fontWeight="700" fill="#334e68">x</text>
      <text x="16" y="16" fontSize="11" fontWeight="700" fill="#334e68">y</text>
    </svg>
  </ScrollableSvgBox>
);

const WakeDragSvg = () => (
  <ScrollableSvgBox minWidthClass="min-w-[400px]">
    <svg
      viewBox="0 0 430 185"
      className="w-full max-w-[430px] h-auto select-none mx-auto"
      role="img"
      aria-label="円柱後流の速度欠損分布と検査体積（流線境界）の模式図"
    >
      {/* 上流一様流 V0 */}
      <line x1="25" y1="58" x2="72" y2="58" stroke="#0284c7" strokeWidth="2" markerEnd="url(#arrow-blue)" />
      <line x1="25" y1="92" x2="72" y2="92" stroke="#0284c7" strokeWidth="2" markerEnd="url(#arrow-blue)" />
      <line x1="25" y1="126" x2="72" y2="126" stroke="#0284c7" strokeWidth="2" markerEnd="url(#arrow-blue)" />
      <text x="48" y="44" textAnchor="middle" fontSize="12" fontWeight="700" fill="#0369a1">
        一様流 <tspan className="math-var">V</tspan><tspan baselineShift="sub" fontSize="9">0</tspan>
      </text>
      {/* 流線境界（検査体積） */}
      <path d="M 85,55 C 165,55 215,28 310,28 L 310,156 C 215,156 165,129 85,129 Z" fill="#f0f9ff" stroke="#0369a1" strokeWidth="1.8" strokeDasharray="5,3" />
      {/* 幅 D0 寸法 */}
      <text x="98" y="96" fontSize="11" fontWeight="700" fill="#0c4a6e">幅 D₀</text>
      {/* 円柱 */}
      <circle cx="170" cy="92" r="18" fill="#cbd5e1" stroke="#0f172a" strokeWidth="2" />
      <text x="170" y="96" textAnchor="middle" fontSize="11" fontWeight="700" fill="#0f172a">d</text>
      {/* 円柱に働く抗力 F' */}
      <line x1="188" y1="92" x2="232" y2="92" stroke="#dc2626" strokeWidth="2.5" markerEnd="url(#arrow-red)" />
      <text x="215" y="83" textAnchor="middle" fontSize="11" fontWeight="700" fill="#dc2626">
        抗力 <tspan className="math-var">F&apos;</tspan>
      </text>
      {/* 下流 V字型速度分布 */}
      <polygon points="310,28 375,28 310,92 375,156 310,156" fill="#38bdf8" fillOpacity="0.3" stroke="#0284c7" strokeWidth="1.8" />
      <text x="382" y="34" fontSize="11" fontWeight="700" fill="#0369a1">y = +2d (u = V₀)</text>
      <text x="322" y="96" fontSize="11" fontWeight="700" fill="#dc2626">y = 0 (u = 0)</text>
      <text x="382" y="158" fontSize="11" fontWeight="700" fill="#0369a1">y = −2d (u = V₀)</text>
    </svg>
  </ScrollableSvgBox>
);

export const CH3_PROBLEMS: ProblemItem[] = [
  {
    id: 'q3-1',
    numberBadge: '問 3-1',
    title: '噴流の衝突力（垂直平板・半球・円錐容器・傾斜平板の総整理）',
    typeTags: ['噴流衝突', '定期試験 問3 最頻出'],
    sourceNote: '講義ノート p.20〜21 ／ 定期試験 H18・H20・H21・H22・H26・H27 問3',
    sourcePriority: 'lecture_handout',
    statement: (
      <p>
        密度 <MathTex tex="\rho" />、断面積 <MathTex tex="A" />、流速 <MathTex tex="V" />（流量{' '}
        <MathTex tex="Q = AV" />）の水平噴流が固定物体に衝突するとき、物体が流体から受ける水平方向（<MathTex tex="+x" /> 方向）の力{' '}
        <MathTex tex="F'" /> を次の4ケースについて求めよ（摩擦・重力無視、圧力はすべて大気圧{' '}
        <MathTex tex="p_0" />）。
        <br />
        (a) 垂直平板 ／ (b) 半球容器の内面（<MathTex tex="180^\circ" /> 折り返し） ／ (c) 半頂角{' '}
        <MathTex tex="\theta" /> の円錐容器の内面 ／ (d) 流れから角度 <MathTex tex="\theta" /> 傾いた曲板
      </p>
    ),
    steps: [
      {
        stepLabel: 'STEP 1',
        title: 'ベルヌーイの定理より出口流速の大きさが V に等しいことを確認する',
        color: 'navy',
        content: (
          <p>
            摩擦・重力無視、入口・出口ともに大気圧 <MathTex tex="p_0" /> なので、ベルヌーイの定理より出口流速の大きさも{' '}
            <MathTex tex="v_2 = V" /> となります。
          </p>
        ),
      },
      {
        stepLabel: 'STEP 2',
        title: 'x 方向の運動量保存則と反作用 F′ = −F_x を各ケースに適用する',
        color: 'blue',
        content: (
          <div className="space-y-2">
            <p>
              一般に出口流速の <MathTex tex="x" /> 成分を <MathTex tex="v_{2x}" /> とすると、
              流体が受ける力 <MathTex tex="F_x = \rho Q (v_{2x} - V)" /> より、
              物体が流体から受ける力は <MathTex tex="F'_x = -F_x = \rho Q (V - v_{2x})" /> です。
            </p>
            <MathTex
              tex="\text{(a) 垂直平板 }(v_{2x} = 0):\quad F'_x = \rho Q V = \rho A V^2"
              display
            />
            <MathTex
              tex="\text{(b) 半球内面 }(v_{2x} = -V):\quad F'_x = \rho Q \{V - (-V)\} = 2 \rho Q V = 2 \rho A V^2"
              display
            />
            <MathTex
              tex="\text{(c) 円錐内面（半頂角 }\theta,\; v_{2x} = -V\cos\theta\text{）}:\quad F'_x = \rho Q V (1 + \cos\theta)"
              display
            />
            <MathTex
              tex="\text{(d) 角度 }\theta\text{ の曲板 }(v_{2x} = V\cos\theta):\quad F'_x = \rho Q V (1 - \cos\theta)"
              display
            />
          </div>
        ),
        warningBox: {
          title: '講義ノート p.21（傾斜平板）の合力と移動平板',
          content: (
            <>
              角度 <MathTex tex="\theta" /> の曲板（全流が1方向へ曲がる場合）では、
              <MathTex tex="F'_y = -\rho Q V \sin\theta" /> も加わり合力は{' '}
              <MathTex tex="F' = \rho Q V \sqrt{2(1 - \cos\theta)}" />。
              一方、傾斜平板で上下2方向に分流する場合は垂直力のみ{' '}
              <MathTex tex="F'_{\perp} = \rho Q V \sin\theta" />、板が速度 <MathTex tex="v_p" /> で右方移動すると{' '}
              <MathTex tex="F_p = \rho A (V - v_p)^2 \sin\theta" /> となります。
            </>
          ),
        },
      },
    ],
    answerContent: (
      <span>
        (a) <MathTex tex="\rho Q V" /> ／ (b) <MathTex tex="2\rho Q V" /> ／ (c){' '}
        <MathTex tex="\rho Q V(1+\cos\theta)" /> ／ (d) <MathTex tex="\rho Q V(1-\cos\theta)" />
      </span>
    ),
  },
  {
    id: 'q3-2',
    numberBadge: '問 3-2',
    title: '水平曲がり管（ベンド管）に働く力の導出と数値計算',
    typeTags: ['曲がり管', '定期試験・演習第5回'],
    sourceNote: '2020・2021年度 演習第5回問1／2021年定期試験[3]（講義ノート p.18〜19 準拠）',
    sourcePriority: 'lecture_handout',
    statement: (
      <p>
        内径 <MathTex tex="d = 250\,\text{mm}" /> の水平な <MathTex tex="90^\circ" /> 曲がり管（図のように入口①は{' '}
        <MathTex tex="+x" /> 方向、出口②は <MathTex tex="+y" /> 方向）に、空気（
        <MathTex tex="\rho_{\mathrm{air}} = 1.2\,\text{kg/m}^3" />）が体積流量{' '}
        <MathTex tex="Q = 18\,\text{m}^3/\text{min}" /> で流れている。
        入口と出口の静圧がともに <MathTex tex="p_1 = p_2 = 1.2 \times 10^5\,\text{Pa}" /> で等しいとき、
        曲がり管が流体から受ける力の大きさ <MathTex tex="|\boldsymbol{f}|" /> と方向を求めよ（摩擦・重力無視）。
      </p>
    ),
    diagram: <BendPipeSvg />,
    diagramCaption: '図3-1：水平90°曲がり管の検査体積と管が受ける力 f',
    steps: [
      {
        stepLabel: 'STEP 1',
        title: '断面積 A、体積流量 Q [m³/s]、流速 V を SI 単位で求める',
        color: 'navy',
        content: (
          <div className="space-y-1.5">
            <MathTex
              tex="A = \frac{\pi}{4} d^2 = \frac{\pi}{4}(0.250)^2 = 4.909 \times 10^{-2}\,\text{m}^2"
              display
            />
            <MathTex
              tex="Q = \frac{18}{60} = 0.30\,\text{m}^3/\text{s},\qquad V_1 = V_2 = V = \frac{Q}{A} \approx 6.11\,\text{m/s}"
              display
            />
          </div>
        ),
      },
      {
        stepLabel: 'STEP 2',
        title: 'x, y 方向の運動量保存則から反作用 (f_x, f_y) を求める',
        color: 'blue',
        content: (
          <div className="space-y-1.5">
            <p>
              入口①（<MathTex tex="v_{1x}=V, v_{1y}=0" />）、出口②（<MathTex tex="v_{2x}=0, v_{2y}=V" />）より、
              流体が管から受ける力 <MathTex tex="(F_x, F_y)" /> は次の通りです。
            </p>
            <MathTex
              tex="\rho_{\mathrm{air}} Q (0 - V) = p_1 A + F_x \;\Rightarrow\; f_x = -F_x = p_1 A + \rho_{\mathrm{air}} Q V"
              display
            />
            <MathTex
              tex="\rho_{\mathrm{air}} Q (V - 0) = -p_2 A + F_y \;\Rightarrow\; f_y = -F_y = -(p_2 A + \rho_{\mathrm{air}} Q V)"
              display
            />
            <MathTex
              tex="p A = 1.2 \times 10^5 \times 4.909 \times 10^{-2} \approx 5890.5\,\text{N},\qquad \rho_{\mathrm{air}} Q V = 1.2 \times 0.30 \times 6.112 \approx 2.20\,\text{N}"
              display
            />
            <MathTex
              tex="|\boldsymbol{f}| = \sqrt{f_x^2 + f_y^2} = \sqrt{2}\,(5890.5 + 2.20) \approx 8.33 \times 10^3\,\text{N} \approx 8.3\,\text{kN}"
              display
            />
          </div>
        ),
        warningBox: {
          title: 'ゲージ圧と絶対圧の注意（演習第5回 One Point）',
          content: (
            <>
              問題文の静圧 <MathTex tex="1.2 \times 10^5\,\text{Pa}" /> は演習解説スライドではそのまま代入して{' '}
              <MathTex tex="8.3 \times 10^3\,\text{N}" /> としていますが、
              大気圧が外側から作用する実配管で正味の支持力を求める場合は<strong>ゲージ圧</strong>を用います（絶対圧の指定時は{' '}
              <MathTex tex="p - p_0" /> を使用）。方向は管の曲がり外側（図の右下 <MathTex tex="-45^\circ" /> 方向）です。
            </>
          ),
        },
      },
    ],
    answerContent: (
      <span>
        <MathTex tex="|\boldsymbol{f}| \approx 8.3 \times 10^3\,\text{N}" />（曲がりの外側{' '}
        <MathTex tex="45^\circ" /> 方向）
      </span>
    ),
  },
  {
    id: 'q3-3',
    numberBadge: '問 3-3',
    title: '円柱後流の速度欠損分布から求める抗力（検査体積法）',
    typeTags: ['後流抗力', '講義ノート・定期試験'],
    sourceNote: '講義ノート p.22 ／ H19定期試験問3 ／ 2021・2023演習 頻出',
    sourcePriority: 'lecture_handout',
    statement: (
      <p>
        密度 <MathTex tex="\rho" />、流速 <MathTex tex="V_0" /> の一様流中に直径{' '}
        <MathTex tex="d" /> の円柱が置かれている。円柱下流の断面において、
        <MathTex tex="-2d \le y \le 2d" /> の範囲で速度が直線的に変化する速度欠損分布（
        <MathTex tex="y = 0" /> で <MathTex tex="u = 0" />、<MathTex tex="y = \pm 2d" /> で{' '}
        <MathTex tex="u = V_0" />）が観測された。上下境界を流線にとった検査体積（上流側入口幅{' '}
        <MathTex tex="D_0" />）を用い、(1) 入口幅 <MathTex tex="D_0" />、(2) 円柱に作用する単位奥行きあたりの抗力{' '}
        <MathTex tex="F'" /> を求めよ。
      </p>
    ),
    diagram: <WakeDragSvg />,
    diagramCaption: '図3-2：講義ノート p.22 の円柱後流速度欠損分布と流線検査体積',
    steps: [
      {
        stepLabel: 'STEP 1',
        title: '下流の速度分布 u(y) を数式で表し、連続の式から入口幅 D₀ を求める',
        color: 'navy',
        content: (
          <div className="space-y-1.5">
            <p>
              講義ノート p.22 より、下流の速度分布は <MathTex tex="u = \dfrac{V_0}{2d}|y|" />（
              <MathTex tex="y \ge 0" /> で <MathTex tex="u = \dfrac{V_0}{2d} y" />）です。
              上下境界は流線なので側面からの流出入はなく、連続の式より、
            </p>
            <MathTex
              tex="D_0 V_0 = \int_{-2d}^{2d} u\,dy = 2 \int_0^{2d} \frac{V_0}{2d} y\,dy = 2 \cdot \frac{V_0}{2d} \left[\frac{y^2}{2}\right]_0^{2d} = 2 V_0 d \;\Rightarrow\; D_0 = 2d"
              display
            />
          </div>
        ),
      },
      {
        stepLabel: 'STEP 2',
        title: 'x 方向の運動量保存則から抗力 F′ = −F を算出する',
        color: 'blue',
        content: (
          <div className="space-y-1.5">
            <p>上下流で静圧が等しい（圧力差 0）ため、流体が円柱から受ける力 <MathTex tex="F" /> は：</p>
            <MathTex
              tex="F = 2\rho \int_0^{2d} u^2\,dy - \rho D_0 V_0^2 = 2\rho \int_0^{2d} \frac{V_0^2}{4d^2} y^2\,dy - 2\rho d V_0^2"
              display
            />
            <MathTex
              tex="= \frac{\rho V_0^2}{2d^2}\left[\frac{y^3}{3}\right]_0^{2d} - 2\rho d V_0^2 = \frac{4}{3}\rho d V_0^2 - 2\rho d V_0^2 = -\frac{2}{3}\rho V_0^2 d"
              display
            />
            <MathTex
              tex="\therefore\; F' = -F = \frac{2}{3}\rho V_0^2 d"
              display
            />
          </div>
        ),
        warningBox: {
          title: '演習問題（幅 −d〜d）との係数比較',
          content: (
            <>
              演習（2023第4回問4）では後流幅が <MathTex tex="-d \le y \le d" />（半幅 <MathTex tex="d" />）のため{' '}
              <MathTex tex="D_0 = d,\; F' = \frac{1}{3}\rho V_0^2 d" /> になります。
              半幅を <MathTex tex="B" /> とおけば一般に <MathTex tex="D_0 = B,\; F' = \frac{1}{3}\rho V_0^2 B" />（講義ノートは{' '}
              <MathTex tex="B = 2d" /> のケース）と検算できます。
            </>
          ),
        },
      },
    ],
    answerContent: (
      <span>
        (1) <MathTex tex="D_0 = 2d" /> ／ (2) <MathTex tex="F' = \dfrac{2}{3}\rho V_0^2 d" />
      </span>
    ),
  },
  {
    id: 'q3-4',
    numberBadge: '問 3-4',
    title: '回転スプリンクラーのトルクと回転数（角運動量保存則）',
    typeTags: ['角運動量', '演習第4・5回 頻出'],
    sourceNote: '2020・2021年度第4回問4／2022年度第5回問1（講義ノート p.24〜25 準拠）',
    sourcePriority: 'lecture_handout',
    statement: (
      <p>
        腕の長さ <MathTex tex="R = 0.10\,\text{m}" />、先端に2つのノズル（各出口直径{' '}
        <MathTex tex="d = 4.5\,\text{mm}" />、接線からの傾き角{' '}
        <MathTex tex="\beta = 30^\circ" />）をもつ水平回転スプリンクラーに、
        水（<MathTex tex="\rho = 1000\,\text{kg/m}^3" />）が全流量{' '}
        <MathTex tex="Q = 0.010\,\text{m}^3/\text{min}" /> で供給されている。
        (1) 静止固定に必要なトルク <MathTex tex="T" />、(2) 無摩擦で自由回転するときの回転数{' '}
        <MathTex tex="n_0\,\text{[rpm]}" />、(3) 軸受け摩擦トルク{' '}
        <MathTex tex="T_f = 0.05\,\text{N}\cdot\text{m}" /> が作用するときの回転数{' '}
        <MathTex tex="n\,\text{[rpm]}" /> を求めよ。
      </p>
    ),
    steps: [
      {
        stepLabel: 'STEP 1',
        title: '全流量 Q [m³/s] とノズル1個あたりの相対噴出速度 v_rel を求める',
        color: 'navy',
        content: (
          <div className="space-y-1.5">
            <MathTex
              tex="Q = \frac{0.010}{60} = 1.667 \times 10^{-4}\,\text{m}^3/\text{s}"
              display
            />
            <MathTex
              tex="v_{\mathrm{rel}} = \frac{Q / 2}{\frac{\pi}{4} d^2} = \frac{8.333 \times 10^{-5}}{\frac{\pi}{4}(4.5 \times 10^{-3})^2} \approx 5.24\,\text{m/s}"
              display
            />
          </div>
        ),
      },
      {
        stepLabel: 'STEP 2',
        title: '角運動量保存則から静止トルク・自由回転数・摩擦時回転数を求める',
        color: 'blue',
        content: (
          <div className="space-y-1.5">
            <p>
              角速度 <MathTex tex="\omega" /> で回転しているとき、噴流の絶対周方向速度は{' '}
              <MathTex tex="v_\theta = v_{\mathrm{rel}}\cos\beta - R\omega" /> です。
              入口の角運動量は 0 なので、スプリンクラーに働く駆動トルクは{' '}
              <MathTex tex="T = \rho Q R (v_{\mathrm{rel}}\cos\beta - R\omega)" /> となります。
            </p>
            <MathTex
              tex="\text{(1) 静止時 }(\omega = 0):\quad T = \rho Q R v_{\mathrm{rel}}\cos\beta = 1000 \times (1.667 \times 10^{-4}) \times 0.10 \times 5.240 \times \cos 30^\circ \approx 0.076\,\text{N}\cdot\text{m}"
              display
            />
            <MathTex
              tex="\text{(2) 自由回転 }(T = 0):\quad \omega_0 = \frac{v_{\mathrm{rel}}\cos\beta}{R} = \frac{5.240 \times \cos 30^\circ}{0.10} \approx 45.38\,\text{rad/s} \;\Rightarrow\; n_0 = \frac{60\omega_0}{2\pi} \approx 433\,\text{rpm}"
              display
            />
            <MathTex
              tex="\text{(3) 摩擦時 }(T = T_f):\quad \omega = \omega_0 - \frac{T_f}{\rho Q R^2} = 45.38 - \frac{0.05}{1000 \times 1.667 \times 10^{-4} \times 0.01} \approx 15.38\,\text{rad/s} \;\Rightarrow\; n \approx 147\,\text{rpm}"
              display
            />
          </div>
        ),
        warningBox: {
          title: '講義ノート p.25 の表記補足',
          content: (
            <>
              講義ノート p.25 のスプリンクラー式では速度 <MathTex tex="V" /> が脱字していますが、
              次元と演習解答どおり角運動量フラックスには相対噴出速度 <MathTex tex="v_{\mathrm{rel}}" /> を掛けます。
            </>
          ),
        },
      },
    ],
    answerContent: (
      <span>
        (1) <MathTex tex="T = 0.076\,\text{N}\cdot\text{m}" /> ／ (2){' '}
        <MathTex tex="n_0 = 433\,\text{rpm}" /> ／ (3) <MathTex tex="n = 147\,\text{rpm}" />
      </span>
    ),
  },
];
