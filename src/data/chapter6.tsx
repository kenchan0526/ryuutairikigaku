import type { GlossaryItem } from '../types/content';
import { MathTex } from '../components/common/MathTex';

export interface ExamTrendRow {
  slot: string;
  theme: string;
  frequency: string;
  years: string;
  keyFormula: string;
  chapterRef: string;
}

/**
 * 定期試験（H18〜H27・2021・2022年、石川仁／福留担当・60分）の出題傾向分析データ
 */
export const EXAM_TREND_ROWS: ExamTrendRow[] = [
  {
    slot: '問1（定番）',
    theme: 'レイノルズの相似則（自動車・航空機模型の流速換算）',
    frequency: 'ほぼ毎回（9/10回）',
    years: 'H18, H19, H20, H21, H22, H23, H26, H27, 2022',
    keyFormula: 'U_2 = U_1 (L_1 / L_2)(\\nu_2 / \\nu_1)',
    chapterRef: '第4章 問4-1',
  },
  {
    slot: '問2（定番）',
    theme: 'ピトー静圧管＋マノメータ（または傾斜マノメータ／抗力）',
    frequency: '超頻出（8/10回）',
    years: 'H18, H19, H20, H21, H22, H23（H26抗力, 2021傾斜マノ）',
    keyFormula: 'v_2 = \\sqrt{2 g h (\\rho_w / \\rho - 1)}',
    chapterRef: '第2章 問2-1',
  },
  {
    slot: '問3（定番）',
    theme: '運動量保存則（半球・円錐・曲板の噴流衝突／曲がり管／後流抗力）',
    frequency: '超頻出（9/10回）',
    years: 'H18, H19, H20, H21, H22, H26, H27, 2021（H23・2022は管路損失）',
    keyFormula: "F'_x = \\rho Q (V - v_{2x})",
    chapterRef: '第3章 問3-1〜3-3',
  },
  {
    slot: '問4（定番）',
    theme: 'ベンチュリ管（鉛直／水平）＋水銀U字管マノメータの流量',
    frequency: '毎回（10/10回）',
    years: 'H18, H19, H20, H21, H22, H23, H26, H27, 2021, 2022',
    keyFormula: 'Q = \\frac{\\pi d_2^2}{4\\sqrt{1-(d_2/d_1)^4}}\\sqrt{2gh(\\rho_{\\mathrm{Hg}}/\\rho_w - 1)}',
    chapterRef: '第2章 問2-2〜2-3',
  },
  {
    slot: '問5 / [3]',
    theme: '2次元流れの渦なし判定＆速度ポテンシャル φ ／ ポンプ配管損失',
    frequency: '超頻出（8/10回）',
    years: '渦判定・φ：H18〜H23, H26 ／ 管路損失：H23, 2022',
    keyFormula: 'w_z = \\frac{\\partial v}{\\partial x} - \\frac{\\partial u}{\\partial y} = 0',
    chapterRef: '第5章 問5-1／第4章 問4-4',
  },
  {
    slot: '最終大問',
    theme: '重要用語の簡潔な説明（4〜5語選択・記述）',
    frequency: '毎回（10/10回）',
    years: '全年度（連続体・Re数・流線系・層流乱流・粘性・完全流体 等）',
    keyFormula: '\\tau = \\mu\\frac{du}{dy},\\; Re = \\frac{UL}{\\nu}',
    chapterRef: '第6章 一問一答',
  },
];

export const CH6_GLOSSARY_ITEMS: GlossaryItem[] = [
  {
    id: 'g6-1',
    code: '[6-1]',
    unitTag: '定期試験 7回出題',
    itemKind: 'glossary',
    question: '「連続体（連続体の仮定）」とは何か、講義ノートの定義に沿って簡潔に説明せよ。',
    answer: (
      <>
        分子・原子を1つ1つ扱わず、取り扱う代表長さ <MathTex tex="L" /> が平均分子間距離より十分大きい領域において、
        <strong>密度・速度・圧力などの物理量が空間的に連続（急激に変化しない）と仮定した物質</strong>のこと。
      </>
    ),
    keywords: ['連続体', '平均分子間距離', '物理量が連続', 'かたまり'],
    explanation: '講義ノート第2回 p.1 の☆印定義。定期試験 H18〜H22・H27・2021年で出題。',
    sourceRef: '講義ノート 第2回 p.1 ／ 定期試験 H18〜H22, H27, 2021',
  },
  {
    id: 'g6-2',
    code: '[6-2]',
    unitTag: '定期試験 5回出題',
    itemKind: 'glossary',
    question: '「せん断応力と粘性係数の関係（ニュートンの粘性法則）」と、ニュートン流体・非ニュートン流体の違いを説明せよ。',
    answer: (
      <>
        運動する流体では、せん断応力 <MathTex tex="\tau" /> が速度勾配（ひずみ速度）
        <MathTex tex="du/dy" /> に比例し、
        <MathTex tex="\tau = \mu \dfrac{du}{dy}" /> と表される（ニュートンの粘性法則）。
        比例定数 <MathTex tex="\mu\,\text{[Pa}\cdot\text{s]}" /> が粘性係数であり、この線形関係が成り立つ流体を<strong>ニュートン流体</strong>（水・空気など）、成り立たない流体を<strong>非ニュートン流体</strong>という。
      </>
    ),
    keywords: ['ニュートンの粘性法則', '速度勾配', '粘性係数 μ', '線形関係'],
    explanation: '温度上昇に対し、液体は分子間引力の低下により μ が減少、気体は分子の熱運動・衝突増加により μ が増加する点も演習第1〜2回で頻出。',
    sourceRef: '講義ノート 第2回 p.1〜2 ／ 定期試験 H18, H22, H26, H27, 2022',
  },
  {
    id: 'g6-3',
    code: '[6-3]',
    unitTag: '定期試験 8回出題',
    itemKind: 'glossary',
    question: '「流線」「流脈線」「流跡線」のそれぞれの定義と、これら3つが一致する条件を述べよ。',
    answer: (
      <div className="space-y-1">
        <p>
          <strong>・流線（stream line）：</strong>ある瞬間において、各点の接線が流体粒子の速度方向と一致する線（流線同士は交差・折れ曲がりしない）。
        </p>
        <p>
          <strong>・流脈線（streak line）：</strong>流れの中の固定した1点から連続的に放出された流体粒子の連なり。
        </p>
        <p>
          <strong>・流跡線（path line）：</strong>ある1つの流体粒子が時間とともに移動した軌跡（道筋）。
        </p>
        <p>
          <strong>一致条件：</strong>流れが<strong>定常流れ</strong>の場合、これら3つの線は完全に一致する。
        </p>
      </div>
    ),
    keywords: ['接線', '1点から連続放出', '1粒子の道筋', '定常流れで一致'],
    explanation: '講義ノート第4回 p.10 の最重要ポイント。ほぼ毎回の定期試験で記述出題されている。',
    sourceRef: '講義ノート 第4回 p.10 ／ 定期試験 H19, H20, H22, H23, H26, H27, 2021, 2022',
  },
  {
    id: 'g6-4',
    code: '[6-4]',
    unitTag: '定期試験 5回出題',
    itemKind: 'glossary',
    question: '「層流」と「乱流」の違いを説明し、円管内流れにおける遷移レイノルズ数の目安を答えよ。',
    answer: (
      <>
        <strong>層流：</strong>流体粒子が規則正しく層状に滑らかに流れる状態（粘性力が支配的）。
        <br />
        <strong>乱流：</strong>流体粒子が不規則に混合・変動し、大小の渦を伴って乱れながら流れる状態（慣性力が支配的）。
        <br />
        円管内流れではレイノルズ数が臨界値（過去問解答メモの目安：<MathTex tex="Re \approx 2340" />、一般に約 2300）を超えると層流から乱流へ遷移する。
      </>
    ),
    keywords: ['規則的・層状', '不規則・渦・混合', '遷移', '臨界レイノルズ数'],
    sourceRef: '講義ノート 第8回 p.27 ／ 定期試験 H18, H19, H23, H26, 2022',
  },
  {
    id: 'g6-5',
    code: '[6-5]',
    unitTag: '定期試験 8回出題',
    itemKind: 'glossary',
    question: '「レイノルズ数」の定義式と物理的意味、および「レイノルズの相似則」を説明せよ。',
    answer: (
      <>
        <strong>レイノルズ数：</strong>非圧縮性流体における<strong>慣性力と粘性力の比</strong>を表す無次元数で、
        <MathTex tex="Re = \dfrac{\rho U L}{\mu} = \dfrac{U L}{\nu}" />（<MathTex tex="U" />：代表速度、<MathTex tex="L" />：代表長さ）。
        <br />
        <strong>レイノルズの相似則：</strong>幾何学的に相似な2つの物体まわりの流れにおいてレイノルズ数が等しいとき、慣性力と粘性力の比が等しくなり、2つの流れは<strong>力学的に相似</strong>となる法則。
      </>
    ),
    keywords: ['慣性力と粘性力の比', '無次元数', '幾何学的相似', '力学的相似'],
    sourceRef: '講義ノート 第8回 p.27, 29 ／ 定期試験 H18〜H23, H27, 2021',
  },
  {
    id: 'g6-6',
    code: '[6-6]',
    unitTag: '定期試験・講義',
    itemKind: 'glossary',
    question: '「完全流体（理想流体）」の定義と、「ダランベールの背理定理」とは何か説明せよ。',
    answer: (
      <>
        <strong>完全流体（理想流体）：</strong>粘性を無視した流体であり、接線応力（せん断応力）が働かず、垂直応力（圧力{' '}
        <MathTex tex="-p" />）のみが作用する流体（<MathTex tex="\tau_{xy}=\tau_{yz}=\tau_{zx}=0,\; \sigma_{xx}=\sigma_{yy}=\sigma_{zz}=-p" />）。
        <br />
        <strong>ダランベールの背理定理：</strong>一様な完全流体（非粘性・非圧縮）中に置かれた物体は、前後の圧力分布が対称になり<strong>抗力が 0</strong> になるという理論上の逆説。
      </>
    ),
    keywords: ['粘性を無視', 'せん断応力0', '垂直応力のみ', '抗力0の逆説'],
    sourceRef: '講義ノート p.39, 第13回無番号 ／ 定期試験 H26, 2022',
  },
  {
    id: 'g6-7',
    code: '[6-7]',
    unitTag: '定期試験 2回出題',
    itemKind: 'glossary',
    question: '「圧縮性流体」と「非圧縮性流体」の違い、および体積弾性率 E_v と圧縮率 β の関係を述べよ。',
    answer: (
      <>
        圧力を加えたときの体積変化のしにくさを体積弾性率{' '}
        <MathTex tex="E_v = -\dfrac{dp}{dV/V}" />、その逆数を圧縮率 <MathTex tex="\beta = 1/E_v" /> という。
        運動において <MathTex tex="\beta" />（密度変化）を考慮する必要がある流体を<strong>圧縮性流体</strong>（気体など）、
        <MathTex tex="\beta \fallingdotseq 0" />（密度一定）とみなせる流体を<strong>非圧縮性流体</strong>（水などの液体、および低マッハ数の気体）という。
      </>
    ),
    keywords: ['体積弾性率 E_v', '圧縮率 β=1/E_v', '密度一定', '気体・液体'],
    sourceRef: '講義ノート 第2回 p.3 ／ 定期試験 H21, H23',
  },
  {
    id: 'g6-8',
    code: '[6-8]',
    unitTag: '定期試験 2回出題',
    itemKind: 'glossary',
    question: '「浮力（アルキメデスの原理）」の大きさと、船体の転覆安定性に関わる用語を答えよ。',
    answer: (
      <>
        流体中の物体には、<strong>物体が押しのけた体積分の流体の重さに等しい上向きの力（浮力 <MathTex tex="\rho_{\text{流体}} g V_{\text{沈}}" />）</strong>が作用する。
        浮体（船体）の傾きに対する復原性・転覆の安定判定に関わる点を<strong>メタセンタ</strong>という。
      </>
    ),
    keywords: ['押しのけた流体の重さ', 'アルキメデスの原理', 'メタセンタ'],
    sourceRef: '講義ノート 第4回 p.9 ／ 定期試験 H20, H21',
  },
  {
    id: 'g6-9',
    code: '[6-9]',
    unitTag: '定期試験・講義',
    itemKind: 'glossary',
    question: '「渦度 w_z」「循環 Γ」「クッタ・ジューコフスキーの定理」を講義ノートの符号規則に沿って説明せよ。',
    answer: (
      <>
        <strong>渦度：</strong>流体粒子の回転の強さを表し、2次元では{' '}
        <MathTex tex="w_z = \dfrac{\partial v}{\partial x} - \dfrac{\partial u}{\partial y}" />（角速度の2倍）。
        <br />
        <strong>循環：</strong>任意の閉曲線に沿った速度の接線成分の線積分{' '}
        <MathTex tex="\Gamma = \oint v_s'\,ds = \iint_A w_z\,dA" />（<strong>反時計回りが正</strong>）。
        <br />
        <strong>クッタ・ジューコフスキーの定理：</strong>一様流 <MathTex tex="U" /> 中の物体まわりの循環が <MathTex tex="\Gamma" /> のとき、単位幅あたりの揚力は{' '}
        <MathTex tex="L = -\rho U \Gamma" /> で与えられる。
      </>
    ),
    keywords: ['渦度 w_z', '閉曲線の線積分', '反時計回り正', 'L = -ρUΓ'],
    sourceRef: '講義ノート 第11回 p.45〜46 ／ 定期試験 2021',
  },
  {
    id: 'g6-10',
    code: '[6-10]',
    unitTag: '定期試験・講義',
    itemKind: 'glossary',
    question: '「流れ関数 ψ」と「速度ポテンシャル φ」の存在条件と、それぞれの等値線の幾何学的関係を説明せよ。',
    answer: (
      <>
        <strong>流れ関数 <MathTex tex="\psi" />：</strong>2次元非圧縮の連続の式を常に満たし（<MathTex tex="u = \partial\psi/\partial y,\; v = -\partial\psi/\partial x" />）、<MathTex tex="\psi = \text{const.}" /> は流線、差 <MathTex tex="\psi_2 - \psi_1" /> は流線間の流量を表す。
        <br />
        <strong>速度ポテンシャル <MathTex tex="\phi" />：</strong><strong>渦なし流れ（<MathTex tex="w_z = 0" />）</strong>のときにのみ定義可能（<MathTex tex="u = \partial\phi/\partial x,\; v = \partial\phi/\partial y" />）。
        <br />
        <strong>関係：</strong>流線（<MathTex tex="\psi = \text{const.}" />）と等ポテンシャル線（<MathTex tex="\phi = \text{const.}" />）は至る所で<strong>直交</strong>する。
      </>
    ),
    keywords: ['連続の式', '渦なし条件 w_z=0', 'コーシー・リーマン', '直交'],
    sourceRef: '講義ノート 第11〜12回 p.43〜48 ／ 定期試験 H27',
  },
  {
    id: 'g6-11',
    code: '[6-11]',
    unitTag: '演習第6回 頻出',
    itemKind: 'glossary',
    question: (
      <>
        1次元非圧縮性粘性流れの運動方程式{' '}
        <MathTex tex="\dfrac{\partial u}{\partial t} + u\dfrac{\partial u}{\partial x} = -\dfrac{1}{\rho}\dfrac{\partial p}{\partial x} + \dfrac{\mu}{\rho}\dfrac{\partial^2 u}{\partial x^2} + F" />{' '}
        の各項の名称と物理的意味を答えよ。
      </>
    ),
    answer: (
      <ul className="list-disc pl-4 space-y-0.5">
        <li><MathTex tex="\partial u/\partial t" />：<strong>時間変化項</strong>（ある固定点での速度の時間変化・局所加速度）</li>
        <li><MathTex tex="u\,\partial u/\partial x" />：<strong>移流項</strong>（速度の空間変化によって流体粒子が受ける加速度）</li>
        <li><MathTex tex="-\frac{1}{\rho}\partial p/\partial x" />：<strong>圧力勾配項</strong>（圧力の空間勾配によって働く力）</li>
        <li><MathTex tex="\frac{\mu}{\rho}\partial^2 u/\partial x^2" />：<strong>粘性項（拡散項）</strong>（粘性によるせん断力）</li>
        <li><MathTex tex="F" />：<strong>体積力項</strong>（重力・浮力など体積に比例する外力）</li>
      </ul>
    ),
    keywords: ['時間変化項', '移流項', '圧力勾配項', '粘性項', '体積力項'],
    sourceRef: '2020・2023年度 流体力学演習 第6回（略解準拠）',
  },
  {
    id: 'g6-12',
    code: '[6-12]',
    unitTag: '基礎計算',
    itemKind: 'calculation',
    question: (
      <>
        試験で頻出する次の値を SI 基本単位へ換算せよ：
        (1) <MathTex tex="90\,\text{km/h}" /> → <MathTex tex="\text{m/s}" />、
        (2) <MathTex tex="18\,\text{m}^3/\text{min}" /> → <MathTex tex="\text{m}^3/\text{s}" />、
        (3) <MathTex tex="4.6\,\text{mm}^2/\text{s}" /> → <MathTex tex="\text{m}^2/\text{s}" />、
        (4) <MathTex tex="90\,\text{L/s}" /> → <MathTex tex="\text{m}^3/\text{s}" />
      </>
    ),
    answer: (
      <MathTex tex="\text{(1)}\;25\,\text{m/s},\quad \text{(2)}\;0.30\,\text{m}^3/\text{s},\quad \text{(3)}\;4.6\times 10^{-6}\,\text{m}^2/\text{s},\quad \text{(4)}\;0.090\,\text{m}^3/\text{s}" />
    ),
    keywords: ['km/h', '3.6', 'm³/min', 'mm²/s', 'L/s'],
    explanation: 'km/h は ÷3.6、/min は ÷60、mm² は ×10⁻⁶、L は ×10⁻³ m³。代入前の SI 統一でケアレスミスを防げます。',
    sourceRef: '定期試験・演習 全回共通',
  },
];
