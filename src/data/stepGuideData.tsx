import type { ReactNode } from 'react';
import { MathTex } from '../components/common/MathTex';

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
 * 再現性ステップ解法まとめ（流体力学 全8分野・講義ノート＆定期試験過去問準拠）
 * すべての数式は <MathTex /> で描画（生テキスト数式不使用）。
 */
export const STEP_GUIDE_FIELDS: StepGuideField[] = [
  {
    id: 'sg-1',
    circleNumber: '①',
    shortLabel: '粘性・斜面滑走',
    title: '平行平板・斜面滑走の粘性抵抗計算',
    badgeBgClass: 'bg-sky-700',
    borderClass: 'border-sky-700',
    softBgClass: 'bg-sky-50/50',
    accentTextClass: 'text-sky-950',
    applicableScenes: '平行平板間の油膜、斜面を一定速度で滑る平板、軸受の終端速度を求める問題。',
    references: ['講義ノート 第2回 p.1〜2', '演習第1回 問3〜5'],
    symbolNote: (
      <>
        記号整理：粘性係数は <MathTex tex="\mu\,[\text{Pa}\cdot\text{s}]" />、動粘性係数は{' '}
        <MathTex tex="\nu = \mu/\rho\,[\text{m}^2/\text{s}]" />。
      </>
    ),
    steps: [
      {
        stepLabel: 'STEP 1',
        title: 'SI 単位への統一と粘性係数 μ の確定',
        inputsAndRefs: (
          <>
            液膜厚 <MathTex tex="h\,[\text{mm}] \to \times 10^{-3}\,\text{m}" />、動粘性係数{' '}
            <MathTex tex="\nu\,[\text{mm}^2/\text{s}] \to \times 10^{-6}\,\text{m}^2/\text{s}" />。
          </>
        ),
        formulas: <MathTex tex="\rho = s \rho_w,\qquad \mu = \rho \nu" display />,
        output: <MathTex tex="\mu\,[\text{Pa}\cdot\text{s}]" />,
      },
      {
        stepLabel: 'STEP 2',
        title: 'ニュートンの粘性法則と力のつり合い',
        inputsAndRefs: '速度分布を線形とみなし、駆動力（重力斜面成分や牽引力）と粘性力を等置する。',
        formulas: <MathTex tex="\tau = \mu \frac{U}{h},\qquad mg\sin\theta = \mu \frac{U}{h} A" display />,
        output: <>せん断応力 <MathTex tex="\tau" />、終端速度 <MathTex tex="U" />、または粘性係数 <MathTex tex="\mu" />。</>,
        caution: '2板が逆向きに動く場合は相対速度 |U₁ − U₂| を使う。',
      },
    ],
  },
  {
    id: 'sg-2',
    circleNumber: '②',
    shortLabel: '静水圧・水門・メニスカス',
    title: 'マノメータ・長方形水門・毛細管（メニスカス）',
    badgeBgClass: 'bg-cyan-700',
    borderClass: 'border-cyan-700',
    softBgClass: 'bg-cyan-50/50',
    accentTextClass: 'text-cyan-950',
    applicableScenes: 'U字管／傾斜マノメータの差圧、水門の固定力・圧力中心、ガラス管のメニスカス上昇。',
    references: ['講義ノート 第3〜4回 p.5〜9', '教科書 P.25 Example 6', '2021定期試験 [1]'],
    steps: [
      {
        stepLabel: 'STEP 1',
        title: 'マノメータ：同一静止流体の界面に基準水平面を引く',
        inputsAndRefs: '傾斜管では体積保存 AΔh = al を併用する。',
        formulas: <MathTex tex="p_1 - p_2 = (\rho' - \rho)gH,\qquad p_1 - p_2 = \rho g l\!\left(\sin\theta + \frac{a}{A}\right)" display />,
        output: <>圧力差 <MathTex tex="p_1 - p_2\,[\text{Pa}]" />。</>,
      },
      {
        stepLabel: 'STEP 2',
        title: '水門：図心 y_G で全水圧 F、断面二次モーメント I_x で圧力中心 y_c',
        inputsAndRefs: '水面から下向きに座標 y をとる（大気圧は表裏で相殺）。',
        formulas: <MathTex tex="F = \rho g y_G A,\qquad y_c = y_G + \frac{I_x}{A y_G},\qquad I_x = \frac{b h^3}{12}" display />,
        output: <>全水圧 <MathTex tex="F" />、圧力中心 <MathTex tex="y_c" />、ピン回りモーメントからの固定力。</>,
        caution: 'メニスカス（講義ノート p.9 注目）は h = 4σ cosθ / ((ρ_w − ρ)gd) で管径 d を求める。',
      },
    ],
  },
  {
    id: 'sg-3',
    circleNumber: '③',
    shortLabel: 'ピトー管・ベンチュリ管',
    title: 'ピトー静圧管・水平／鉛直ベンチュリ管の流量測定',
    badgeBgClass: 'bg-blue-700',
    borderClass: 'border-blue-700',
    softBgClass: 'bg-blue-50/50',
    accentTextClass: 'text-blue-950',
    applicableScenes: '定期試験 問2（ピトー管）および 問4（水平／鉛直ベンチュリ管＋水銀U字管）の毎回出題パターン。',
    references: ['講義ノート 第5〜6回 p.15〜18', '定期試験 H18〜2022 問2・問4'],
    steps: [
      {
        stepLabel: 'STEP 1',
        title: 'ピトー管：総圧孔(v₁=0)と静圧孔にベルヌーイ＋マノメータ',
        inputsAndRefs: '流れ流体密度 ρ、マノメータ液密度 ρ_w（または s_Hg ρ_w）、液柱差 h。',
        formulas: <MathTex tex="v_2 = \sqrt{2 g h \left(\frac{\rho_w}{\rho} - 1\right)}" display />,
        output: <>流速 <MathTex tex="v_2\,[\text{m/s}]" />。</>,
        caution: '水中＋水銀では −1 を省略しないこと。',
      },
      {
        stepLabel: 'STEP 2',
        title: 'ベンチュリ管：連続の式とマノメータを連立（鉛直高低差は相殺）',
        inputsAndRefs: '上流径 d₁、絞り径 d₂、水銀柱差 h。鉛直管でも管高低差は式連立で消える。',
        formulas: <MathTex tex="v_2 = \frac{1}{\sqrt{1 - (d_2/d_1)^4}}\sqrt{2 g h \left(\frac{\rho_w}{\rho} - 1\right)},\qquad Q = \frac{\pi}{4} d_2^2 v_2" display />,
        output: <>絞り流速 <MathTex tex="v_2" /> と体積流量 <MathTex tex="Q\,[\text{m}^3/\text{s}]" />。</>,
      },
    ],
  },
  {
    id: 'sg-4',
    circleNumber: '④',
    shortLabel: '運動量・噴流・曲がり管',
    title: '噴流衝突・曲がり管・後流速度欠損による抗力',
    badgeBgClass: 'bg-indigo-700',
    borderClass: 'border-indigo-700',
    softBgClass: 'bg-indigo-50/50',
    accentTextClass: 'text-indigo-950',
    applicableScenes: '定期試験 問3（半球・円錐・曲板の噴流衝突、水平ベンド管、円柱後流の抗力積分）。',
    references: ['講義ノート 第6〜7回 p.18〜23', '定期試験 H18〜2021 問3'],
    symbolNote: (
      <>
        符号厳守：<MathTex tex="F_x, F_y" /> は流体が受ける力、求める「物体・板・管が受ける力」は反作用{' '}
        <MathTex tex="F'_x = -F_x" />（演習では <MathTex tex="f_x = -F_x" />）。
      </>
    ),
    steps: [
      {
        stepLabel: 'STEP 1',
        title: '検査体積を設定し「流出 − 流入 ＝ 外力の和」を立てる',
        inputsAndRefs: '大気開放の噴流は圧力項 0、ベルヌーイより出口流速の大きさは V のまま。',
        formulas: <MathTex tex="\rho Q (v_{2x} - v_{1x}) = (p_1 A_1)_x - (p_2 A_2)_x + F_x \;\Rightarrow\; F'_x = -F_x" display />,
        output: <>物体・管壁が受ける力 <MathTex tex="(F'_x, F'_y)" />。</>,
      },
      {
        stepLabel: 'STEP 2',
        title: '円柱後流の速度欠損分布では連続の式で入口幅 D₀ を先に求める',
        inputsAndRefs: '上下境界を流線にとる（側面流出入なし）。',
        formulas: <MathTex tex="D_0 V_0 = \int_{-B}^{B} u(y)\,dy,\qquad F' = \rho D_0 V_0^2 - \rho \int_{-B}^{B} u(y)^2\,dy" display />,
        output: <>入口幅 <MathTex tex="D_0" /> と単位奥行き抗力 <MathTex tex="F'" />。</>,
      },
    ],
  },
  {
    id: 'sg-5',
    circleNumber: '⑤',
    shortLabel: '角運動量・スプリンクラー',
    title: '回転スプリンクラーのトルクと回転数（角運動量保存則）',
    badgeBgClass: 'bg-violet-700',
    borderClass: 'border-violet-700',
    softBgClass: 'bg-violet-50/50',
    accentTextClass: 'text-violet-950',
    applicableScenes: '2本ノズルの回転スプリンクラーの固定トルク、無摩擦回転数、摩擦トルク作用時の回転数。',
    references: ['講義ノート 第7回 p.24〜25', '演習第4〜5回 頻出'],
    steps: [
      {
        stepLabel: 'STEP 1',
        title: 'ノズル1個あたりの相対噴出速度 v_rel を求める',
        inputsAndRefs: '全流量 Q [m³/min] は ÷60 で m³/s に換算し、ノズル本数（2本）で割る。',
        formulas: <MathTex tex="v_{\mathrm{rel}} = \frac{Q / 2}{\frac{\pi}{4} d^2}" display />,
        output: <MathTex tex="v_{\mathrm{rel}}\,[\text{m/s}]" />,
      },
      {
        stepLabel: 'STEP 2',
        title: '絶対周方向速度 v_θ = v_rel cosβ − Rω を角運動量式へ代入',
        inputsAndRefs: '固定時 ω = 0、自由回転時 T = 0、摩擦時 T = T_f。',
        formulas: <MathTex tex="T = \rho Q R (v_{\mathrm{rel}}\cos\beta - R\omega),\qquad n\,[\text{rpm}] = \frac{60\omega}{2\pi}" display />,
        output: <>固定トルク <MathTex tex="T" />、回転数 <MathTex tex="n\,[\text{rpm}]" />。</>,
      },
    ],
  },
  {
    id: 'sg-6',
    circleNumber: '⑥',
    shortLabel: '相似則・π定理',
    title: 'レイノルズの相似則とバッキンガムの π 定理',
    badgeBgClass: 'bg-teal-700',
    borderClass: 'border-teal-700',
    softBgClass: 'bg-teal-50/50',
    accentTextClass: 'text-teal-950',
    applicableScenes: '定期試験 問1（自動車・航空機の縮小模型の風洞・水路流速換算）、無次元数の次元解析。',
    references: ['講義ノート 第8回 p.27〜29', '定期試験 H18〜2022 問1'],
    steps: [
      {
        stepLabel: 'STEP 1',
        title: '実機速度を m/s へ換算し Re₁ = Re₂ を解く',
        inputsAndRefs: '空気 ν_a = 1.5×10⁻⁵ m²/s、水 ν_w = 1.0×10⁻⁶ m²/s（比 1/15）。',
        formulas: <MathTex tex="U_2 = U_1 \cdot \frac{L_1}{L_2} \cdot \frac{\nu_2}{\nu_1}" display />,
        output: <>模型実験の必要流速 <MathTex tex="U_2\,[\text{m/s}]" />。</>,
        caution: 'km/h → m/s（÷3.6）の換算忘れと、縮尺 1/6 のときの L₁/L₂ = 6 の逆数ミスに注意。',
      },
      {
        stepLabel: 'STEP 2',
        title: 'バッキンガムの π 定理で無次元数 c = a − b を導出する',
        inputsAndRefs: '関与物理量 a 個・基本次元（L, M, T）b 個を数え、指数連立方程式を解く。',
        formulas: <MathTex tex="\pi = U^p L^q \rho^r \mu^s = L^{p+q-3r-s} M^{r+s} T^{-p-s} \;\Rightarrow\; \pi = \frac{\rho U L}{\mu} = Re" display />,
        output: <>独立な無次元数 <MathTex tex="\pi" />（レイノルズ数・フルード数 <MathTex tex="Fr = U^2/(gL)" /> 等）。</>,
        caution: '講義ノート p.28 のフルード数定義は平方根なしの U²/(gL) である点に注意。',
      },
    ],
  },
  {
    id: 'sg-7',
    circleNumber: '⑦',
    shortLabel: '管路損失・ポンプ配管',
    title: 'ダルシー・ワイズバッハ式とポンプ揚水配管系の圧力計算',
    badgeBgClass: 'bg-emerald-700',
    borderClass: 'border-emerald-700',
    softBgClass: 'bg-emerald-50/50',
    accentTextClass: 'text-emerald-950',
    applicableScenes: '2022年定期試験 [3]、H23定期試験問4、講義ノート p.41、演習第5〜6回のポンプ揚水系。',
    references: ['講義ノート 第9〜11回 p.34〜36, 41', '2022定期試験 [3]', '演習第5〜6回'],
    steps: [
      {
        stepLabel: 'STEP 1',
        title: '管内平均流速 u と全損失ヘッド h_loss を合算する',
        inputsAndRefs: '管摩擦は全長 l = H₁ + L₁ を使い、弁・エルボ・急拡大・入口などの ζ をすべて足す。',
        formulas: <MathTex tex="u = \frac{4Q}{\pi d^2},\qquad h_{\mathrm{loss}} = \left(\lambda \frac{l}{d} + \sum \zeta_{\square}\right)\frac{u^2}{2g}" display />,
        output: <>全損失ヘッド <MathTex tex="h_{\mathrm{loss}}\,[\text{m}]" />。</>,
      },
      {
        stepLabel: 'STEP 2',
        title: 'ポンプ出口①とタンク水面②で拡張ベルヌーイの式を解く',
        inputsAndRefs: 'タンク水面は u₂ = 0, p₂ = p₀, z₂ = H₁ + H₂。',
        formulas: <MathTex tex="p_1 - p_0 = \rho_w g (H_1 + H_2 + h_{\mathrm{loss}}) - \frac{1}{2}\rho_w u^2,\qquad L_t = (p_1 - p_0)Q" display />,
        output: <>吐出ゲージ圧 <MathTex tex="p_1 - p_0\,[\text{Pa}]" /> と理論動力 <MathTex tex="L_t\,[\text{W}]" />。</>,
      },
    ],
  },
  {
    id: 'sg-8',
    circleNumber: '⑧',
    shortLabel: '渦判定・φ/ψ・複素流',
    title: '渦なし判定・速度ポテンシャル φ 導出・複素ポテンシャル',
    badgeBgClass: 'bg-purple-700',
    borderClass: 'border-purple-700',
    softBgClass: 'bg-purple-50/50',
    accentTextClass: 'text-purple-950',
    applicableScenes: '定期試験 問5（渦なし判定と φ 導出）、流れ関数 ψ からの流量・圧力、円柱まわり流れ。',
    references: ['講義ノート 第11〜14回 p.43〜56', '定期試験 H18〜H26 問5'],
    steps: [
      {
        stepLabel: 'STEP 1',
        title: '連続の式と渦度 w_z = ∂v/∂x − ∂u/∂y を計算する',
        inputsAndRefs: 'w_z ≠ 0 なら「渦あり（φ は存在しない）」で終了。',
        formulas: <MathTex tex="\frac{\partial u}{\partial x} + \frac{\partial v}{\partial y} = 0,\qquad w_z = \frac{\partial v}{\partial x} - \frac{\partial u}{\partial y} = 0" display />,
        output: '流れ成立・渦なしの判定。',
      },
      {
        stepLabel: 'STEP 2',
        title: 'u = ∂φ/∂x を積分し C(y) を v = ∂φ/∂y で決定する',
        inputsAndRefs: '複素ポテンシャル W(z) が与えられた場合は dW/dz = u − iv の係数比較が最速（講義 p.50）。',
        formulas: <MathTex tex="\phi = \int u\,dx + C(y),\qquad \frac{\partial \phi}{\partial y} = v \;\Rightarrow\; C(y)" display />,
        output: <>速度ポテンシャル <MathTex tex="\phi(x,y)" />（またはよどみ点 <MathTex tex="dW/dz = 0" />）。</>,
      },
    ],
  },
];
