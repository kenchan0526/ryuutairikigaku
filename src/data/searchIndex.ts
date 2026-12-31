import type { SearchCatalogEntry } from '../types/content';
import { CHAPTERS_META } from './chaptersMeta';

const LECTURE_NOTES_BODY: Record<string, string> = {
  'ch1-notes':
    '連続体 平均分子間距離 密度 比重量 粘性係数 動粘性係数 グリセリン サザーランドの式 温度 応力 静止流体 ニュートンの粘性法則 ニュートン流体 非ニュートン流体 圧縮性 体積弾性率 圧縮率 音速 マッハ数 絶対圧 ゲージ圧 真空度 パスカルの原理 マノメータ 示差マノメータ 長方形水門 全水圧 断面二次モーメント 圧力中心 図心 浮力 メタセンタ 表面張力 ラプラスの式 メニスカス',
  'ch2-notes':
    '定常流れ 非定常流れ 2次元流れ 流線 流脈線 流跡線 流線の方程式 連続の式 質量保存則 体積流量 質量流量 ベルヌーイの定理 速度エネルギー 位置エネルギー 圧力エネルギー 速度ヘッド 位置ヘッド 圧力ヘッド トリチェリの定理 ピトー管 総圧孔 静圧孔 よどみ点 ベンチュリ管 マノメータ',
  'ch3-notes':
    '運動量保存則 検査体積 検査面 反作用 垂直平板 傾斜平板 噴流衝突 円柱後流 速度欠損 抗力 ジェットエンジン 推力 角運動量保存則 曲がり管 ポンプ羽根車 速度三角形 スプリンクラー 揚力 抗力係数 揚力係数 迎え角 失速角',
  'ch4-notes':
    '層流 乱流 遷移 レイノルズ数 慣性力 粘性力 マッハ数 弾性力 フルード数 重力 ウェーバー数 表面張力 クヌッセン数 平均自由行程 バッキンガムのπ定理 次元解析 レイノルズの相似則 円管内流れ ポアズイユ流れ 滑りなし条件 粘着条件 Nonslip 平均流速 最大流速 管摩擦損失 ダルシー・ワイズバッハの式 ムーディ線図 急拡大管 急縮小管 収縮係数 拡がり管 入口損失 ベンド管 エルボ管',
  'ch5-notes':
    'ラグランジュの方法 ラグランジュ微分 完全流体 理想流体 オイラーの運動方程式 並進 伸縮 せん断ひずみ 回転 渦度 渦ありの渦 渦なしの渦 連続の式 流れ関数 流線間の流量 循環 ストークスの定理 クッタ・ジューコフスキーの定理 速度ポテンシャル 非回転 ポテンシャル流れ ラプラス方程式 等ポテンシャル線 直交 コーシー・リーマンの関係 複素速度ポテンシャル 複素速度 絶対速度 わき出し 吸い込み 一様流 よどみ点 渦 二重わき出し doublet 円柱まわり ダランベールの背理定理 揚力',
};

function buildManualEntries(): SearchCatalogEntry[] {
  const entries: SearchCatalogEntry[] = [];
  for (const ch of CHAPTERS_META) {
    for (const item of ch.toc.notesItems ?? []) {
      entries.push({
        id: item.id,
        chapterId: ch.id,
        chapterLabel: ch.numberLabel,
        chapterShortTitle: ch.shortTitle ?? ch.title,
        badgeBgClass: ch.badgeBgClass,
        numberLabel: item.shortLabel,
        title: item.label,
        kind: 'manual',
        tags: ['講義ノートまとめ'],
        keywords: [ch.title, item.label, item.shortLabel, '流体力学', '講義ノート'],
        bodyText: LECTURE_NOTES_BODY[item.id] ?? '',
        isReviewable: false,
      });
    }
    for (const item of ch.toc.manualItems) {
      entries.push({
        id: item.id,
        chapterId: ch.id,
        chapterLabel: ch.numberLabel,
        chapterShortTitle: ch.shortTitle ?? ch.title,
        badgeBgClass: ch.badgeBgClass,
        numberLabel: item.shortLabel,
        title: item.label,
        kind: 'manual',
        tags: ['解法マニュアル'],
        keywords: [ch.title, item.label, item.shortLabel, '流体力学'],
        bodyText: ch.description,
        isReviewable: false,
      });
    }
  }
  return entries;
}

/**
 * 全章横断インクリメンタル検索 ＆ 復習リスト用カタログ
 * 問題文・解説・用語カード本文まで全文検索できるよう bodyText を収録しています。
 */
export const SEARCH_CATALOG: SearchCatalogEntry[] = [
  ...buildManualEntries(),
  // 第1章
  {
    id: 'q1-1',
    chapterId: 'ch1',
    chapterLabel: '第1章',
    chapterShortTitle: '性質・静止流体',
    badgeBgClass: 'bg-sky-700',
    numberLabel: '問1-1',
    title: '斜面を滑る平板の終端速度（ニュートンの粘性法則）',
    kind: 'problem',
    tags: ['粘性', '斜面滑走'],
    keywords: ['粘性係数', '動粘性係数', 'ニュートンの粘性法則', 'せん断応力', '終端速度', '油膜'],
    bodyText: '水平面 角度 30度 斜面 厚さ 油 液膜 質量 平板 一定速度 終端速度 動粘性係数 比重 粘性抵抗力 単位換算 mm2/s',
    isReviewable: true,
  },
  {
    id: 'q1-2',
    chapterId: 'ch1',
    chapterLabel: '第1章',
    chapterShortTitle: '性質・静止流体',
    badgeBgClass: 'bg-sky-700',
    numberLabel: '問1-2',
    title: '傾斜マノメータの差圧導出（2021年 定期試験 [1]）',
    kind: 'problem',
    tags: ['静水圧', '定期試験'],
    keywords: ['傾斜マノメータ', 'U字管', '差圧', '静水圧', 'パスカル'],
    bodyText: '液槽 ガラス管 傾斜マノメータ 基準線 液面降下 体積保存 静水圧 つり合い 感度向上 測定精度',
    isReviewable: true,
  },
  {
    id: 'q1-3',
    chapterId: 'ch1',
    chapterLabel: '第1章',
    chapterShortTitle: '性質・静止流体',
    badgeBgClass: 'bg-sky-700',
    numberLabel: '問1-3',
    title: '長方形水門の全水圧と圧力中心・固定力',
    kind: 'problem',
    tags: ['静水圧', '水門'],
    keywords: ['水門', '全水圧', '圧力中心', '図心', '断面二次モーメント'],
    bodyText: '幅 奥行 高さ 鉛直 長方形水門 ピン固定 水平力 固定力 図心深さ モーメントつり合い',
    isReviewable: true,
  },
  {
    id: 'q1-4',
    chapterId: 'ch1',
    chapterLabel: '第1章',
    chapterShortTitle: '性質・静止流体',
    badgeBgClass: 'bg-sky-700',
    numberLabel: '問1-4',
    title: '死海に浮かぶ氷山（浮力と水面上の体積）',
    kind: 'problem',
    tags: ['浮力', '演習頻出'],
    keywords: ['浮力', '氷山', '死海', '比重', 'アルキメデス'],
    bodyText: '比重 0.92 氷山 全体積 死海 海水 浮力 水面上 体積 重力 押しのけた海水',
    isReviewable: true,
  },
  {
    id: 'q1-5',
    chapterId: 'ch1',
    chapterLabel: '第1章',
    chapterShortTitle: '性質・静止流体',
    badgeBgClass: 'bg-sky-700',
    numberLabel: '問1-5',
    title: 'ガラス管のメニスカス上昇と最小管径（講義ノート指定例題）',
    kind: 'problem',
    tags: ['表面張力', 'メニスカス'],
    keywords: ['メニスカス', '表面張力', 'ラプラス', '毛細管', 'ガラス管'],
    bodyText: '内径 ガラス管 10℃ 水中 表面張力 メニスカス上昇高さ 3mm 接触角 最小管径 P.25 ex6',
    isReviewable: true,
  },
  // 第2章
  {
    id: 'q2-1',
    chapterId: 'ch2',
    chapterLabel: '第2章',
    chapterShortTitle: '連続・ベルヌーイ',
    badgeBgClass: 'bg-blue-700',
    numberLabel: '問2-1',
    title: 'ピトー静圧管＋マノメータによる流速測定（定期試験 問2 パターン）',
    kind: 'problem',
    tags: ['ピトー管', '定期試験 問2'],
    keywords: ['ピトー管', '総圧孔', '静圧孔', 'よどみ点', 'ベルヌーイ', '流速'],
    bodyText: '空気流 ピトー静圧管 水柱 液面差 25mm 総圧孔 よどみ点 静圧孔 マノメータ 水中測定',
    isReviewable: true,
  },
  {
    id: 'q2-2',
    chapterId: 'ch2',
    chapterLabel: '第2章',
    chapterShortTitle: '連続・ベルヌーイ',
    badgeBgClass: 'bg-blue-700',
    numberLabel: '問2-2',
    title: '水平ベンチュリ管＋水銀U字管マノメータの差圧・流量・流速',
    kind: 'problem',
    tags: ['ベンチュリ管', '定期試験 問4'],
    keywords: ['ベンチュリ管', '水平', '絞り管', '水銀', '流量', 'ベルヌーイ'],
    bodyText: '内径 50mm 30mm 水平管路 水銀U字管マノメータ 比重 13.6 液柱差 差圧 体積流量 断面流速',
    isReviewable: true,
  },
  {
    id: 'q2-3',
    chapterId: 'ch2',
    chapterLabel: '第2章',
    chapterShortTitle: '連続・ベルヌーイ',
    badgeBgClass: 'bg-blue-700',
    numberLabel: '問2-3',
    title: '鉛直ベンチュリ管＋水銀U字管の流量（2022年 定期試験 [2]）',
    kind: 'problem',
    tags: ['鉛直ベンチュリ', '最頻出'],
    keywords: ['鉛直ベンチュリ管', 'ベンチュリ', '高低差相殺', '水銀', '定期試験'],
    bodyText: '鉛直上向き ベンチュリ管 0.3m 0.2m 水銀柱差 0.4m 高低差 相殺 絞り部流速 体積流量',
    isReviewable: true,
  },
  {
    id: 'q2-4',
    chapterId: 'ch2',
    chapterLabel: '第2章',
    chapterShortTitle: '連続・ベルヌーイ',
    badgeBgClass: 'bg-blue-700',
    numberLabel: '問2-4',
    title: '流線の方程式と非定常2次元流れの流線・流跡線・流脈線',
    kind: 'problem',
    tags: ['流線方程式', '非定常'],
    keywords: ['流線', '流跡線', '流脈線', 'dx/u=dy/v', '同心円'],
    bodyText: '変数分離 積分 同心円 時計回り 非定常 2次元一様流 変位ベクトル 折れ曲がり順',
    isReviewable: true,
  },
  // 第3章
  {
    id: 'q3-1',
    chapterId: 'ch3',
    chapterLabel: '第3章',
    chapterShortTitle: '運動量・揚抗力',
    badgeBgClass: 'bg-indigo-700',
    numberLabel: '問3-1',
    title: '噴流の衝突力（垂直平板・半球・円錐容器・傾斜平板の総整理）',
    kind: 'problem',
    tags: ['噴流衝突', '定期試験 問3'],
    keywords: ['噴流', '半球', '円錐', '傾斜平板', '運動量保存則', '反作用'],
    bodyText: '水平噴流 固定物体 垂直平板 半球容器 180度 折り返し 円錐容器 半頂角 曲板 移動平板 分流',
    isReviewable: true,
  },
  {
    id: 'q3-2',
    chapterId: 'ch3',
    chapterLabel: '第3章',
    chapterShortTitle: '運動量・揚抗力',
    badgeBgClass: 'bg-indigo-700',
    numberLabel: '問3-2',
    title: '水平曲がり管（ベンド管）に働く力の導出と数値計算',
    kind: 'problem',
    tags: ['曲がり管', 'ベンド管'],
    keywords: ['曲がり管', 'ベンド管', '検査体積', '運動量', 'ゲージ圧'],
    bodyText: '内径 250mm 90度 曲がり管 空気 体積流量 18 m3/min 静圧 反作用 ゲージ圧 絶対圧',
    isReviewable: true,
  },
  {
    id: 'q3-3',
    chapterId: 'ch3',
    chapterLabel: '第3章',
    chapterShortTitle: '運動量・揚抗力',
    badgeBgClass: 'bg-indigo-700',
    numberLabel: '問3-3',
    title: '円柱後流の速度欠損分布から求める抗力（検査体積法）',
    kind: 'problem',
    tags: ['後流抗力', '検査体積'],
    keywords: ['円柱後流', '速度欠損', '抗力', '検査体積', '2/3'],
    bodyText: '一様流 円柱 下流断面 直線的 速度欠損分布 流線 入口幅 単位奥行き 抗力 1/3 2/3',
    isReviewable: true,
  },
  {
    id: 'q3-4',
    chapterId: 'ch3',
    chapterLabel: '第3章',
    chapterShortTitle: '運動量・揚抗力',
    badgeBgClass: 'bg-indigo-700',
    numberLabel: '問3-4',
    title: '回転スプリンクラーのトルクと回転数（角運動量保存則）',
    kind: 'problem',
    tags: ['角運動量', 'スプリンクラー'],
    keywords: ['スプリンクラー', '角運動量', 'トルク', 'rpm', '相対速度'],
    bodyText: '腕の長さ ノズル 水平回転スプリンクラー 固定トルク 無摩擦 自由回転 軸受け摩擦トルク 絶対周方向速度 角速度',
    isReviewable: true,
  },
  // 第4章
  {
    id: 'q4-1',
    chapterId: 'ch4',
    chapterLabel: '第4章',
    chapterShortTitle: '相似則・管路損失',
    badgeBgClass: 'bg-teal-700',
    numberLabel: '問4-1',
    title: 'レイノルズの相似則（2022年 定期試験 [1]）',
    kind: 'problem',
    tags: ['相似則', '定期試験 問1'],
    keywords: ['レイノルズ数', 'レイノルズの相似則', '模型実験', '水路', '風洞', '動粘性係数'],
    bodyText: '自動車 90km/h 縮小模型 1/6 水路 風洞 空気 動粘性係数 1.5e-5 水 1.0e-6 1/15 力学的相似',
    isReviewable: true,
  },
  {
    id: 'q4-2',
    chapterId: 'ch4',
    chapterLabel: '第4章',
    chapterShortTitle: '相似則・管路損失',
    badgeBgClass: 'bg-teal-700',
    numberLabel: '問4-2',
    title: 'バッキンガムの π 定理と円管内ポアズイユ流れの導出',
    kind: 'problem',
    tags: ['π定理', 'ポアズイユ流れ'],
    keywords: ['バッキンガム', 'π定理', '次元解析', 'ポアズイユ', '64/Re', '滑りなし'],
    bodyText: '基本次元 L M T 無次元数 半径 円管 定常層流 ポアズイユ流れ 速度分布 体積流量 平均流速 最大流速 滑りなし条件 Nonslip 管摩擦係数',
    isReviewable: true,
  },
  {
    id: 'q4-3',
    chapterId: 'ch4',
    chapterLabel: '第4章',
    chapterShortTitle: '相似則・管路損失',
    badgeBgClass: 'bg-teal-700',
    numberLabel: '問4-3',
    title: '入口損失と管摩擦損失を含む斜め円管の流出速度（講義ノート p.41 例題）',
    kind: 'problem',
    tags: ['管路損失', '講義例題'],
    keywords: ['入口損失', '管摩擦損失', 'ダルシー', 'ワイズバッハ', '斜め管'],
    bodyText: '大気開放 水槽側壁 60度 傾いた 斜め円管 管摩擦損失係数 入口損失係数 流出速度 体積流量 位置ヘッド',
    isReviewable: true,
  },
  {
    id: 'q4-4',
    chapterId: 'ch4',
    chapterLabel: '第4章',
    chapterShortTitle: '相似則・管路損失',
    badgeBgClass: 'bg-teal-700',
    numberLabel: '問4-4',
    title: 'ポンプ揚水配管系の吐出圧力とポンプ動力（管路損失総まとめ）',
    kind: 'problem',
    tags: ['ポンプ配管', '2022定期試験[3]'],
    keywords: ['ポンプ', '揚水', '管摩擦係数', '弁', 'エルボ', '急拡大', '動力'],
    bodyText: '大気開放タンク 鉛直管長 水平管長 管摩擦係数 弁損失係数 エルボ損失係数 急拡大損失係数 ポンプ出口ゲージ圧 理論動力 拡張ベルヌーイ',
    isReviewable: true,
  },
  // 第5章
  {
    id: 'q5-1',
    chapterId: 'ch5',
    chapterLabel: '第5章',
    chapterShortTitle: 'ポテンシャル流れ',
    badgeBgClass: 'bg-purple-700',
    numberLabel: '問5-1',
    title: '2次元流れの連続式・渦なし判定と速度ポテンシャル φ の導出（定期試験 問5）',
    kind: 'problem',
    tags: ['渦なし判定', '定期試験 問5'],
    keywords: ['渦なし', '渦度', '速度ポテンシャル', 'φ', '連続の式'],
    bodyText: '2次元速度場 非圧縮性流れ 渦なし流れ 渦あり流れ 偏微分 積分定数 C(y) 2x+4y x2-y2',
    isReviewable: true,
  },
  {
    id: 'q5-2',
    chapterId: 'ch5',
    chapterLabel: '第5章',
    chapterShortTitle: 'ポテンシャル流れ',
    badgeBgClass: 'bg-purple-700',
    numberLabel: '問5-2',
    title: '流れ関数 ψ からの流速・流量・渦度・静圧の算出',
    kind: 'problem',
    tags: ['流れ関数', '演習第6回'],
    keywords: ['流れ関数', 'ψ', '流量', '静圧', '渦度'],
    bodyText: '2次元流れ 単位奥行き 流量 同一流線上 ベルヌーイの定理 ゲージ圧 静圧 重力',
    isReviewable: true,
  },
  {
    id: 'q5-3',
    chapterId: 'ch5',
    chapterLabel: '第5章',
    chapterShortTitle: 'ポテンシャル流れ',
    badgeBgClass: 'bg-purple-700',
    numberLabel: '問5-3',
    title: '複素速度ポテンシャル（一様流＋わき出し・よどみ点）',
    kind: 'problem',
    tags: ['複素ポテンシャル', 'ランキン半体'],
    keywords: ['複素速度ポテンシャル', 'わき出し', '吸い込み', 'よどみ点', '淀み点', 'W(z)'],
    bodyText: '一様流 わき出し ランキン半体 実部 虚部 複素速度 係数比較 よどみ点 Stagnation point',
    isReviewable: true,
  },
  {
    id: 'q5-4',
    chapterId: 'ch5',
    chapterLabel: '第5章',
    chapterShortTitle: 'ポテンシャル流れ',
    badgeBgClass: 'bg-purple-700',
    numberLabel: '問5-4',
    title: '円柱まわりのポテンシャル流れと循環による揚力・よどみ点分類',
    kind: 'problem',
    tags: ['円柱まわり流れ', 'クッタ・ジューコフスキー'],
    keywords: ['円柱', '二重わき出し', '循環', 'クッタ', 'ジューコフスキー', 'ダランベール', '4πaU'],
    bodyText: '時計回り 循環 表面速度 表面圧力分布 ダランベールの背理定理 抗力0 遠方静圧 30度 揚力 よどみ点 3分類 負の虚軸',
    isReviewable: true,
  },
  // 第6章（一問一答）
  {
    id: 'g6-1',
    chapterId: 'ch6',
    chapterLabel: '第6章',
    chapterShortTitle: '傾向・用語集',
    badgeBgClass: 'bg-amber-700',
    numberLabel: '[6-1]',
    title: '連続体（連続体の仮定）',
    kind: 'glossary',
    tags: ['語句・超頻出'],
    keywords: ['連続体', '平均分子間距離', '用語'],
    bodyText: '分子 原子 代表長さ 平均分子間距離 密度 速度 圧力 物理量 空間的に連続 かたまり',
    isReviewable: true,
  },
  {
    id: 'g6-2',
    chapterId: 'ch6',
    chapterLabel: '第6章',
    chapterShortTitle: '傾向・用語集',
    badgeBgClass: 'bg-amber-700',
    numberLabel: '[6-2]',
    title: 'せん断応力と粘性係数の関係（ニュートンの粘性法則）',
    kind: 'glossary',
    tags: ['語句・超頻出'],
    keywords: ['せん断応力', '粘性係数', 'ニュートン流体', '非ニュートン流体'],
    bodyText: '速度勾配 ひずみ速度 ニュートンの粘性法則 線形関係 温度上昇 液体 分子間引力 減少 気体 分子の熱運動 衝突 増加 熱',
    isReviewable: true,
  },
  {
    id: 'g6-3',
    chapterId: 'ch6',
    chapterLabel: '第6章',
    chapterShortTitle: '傾向・用語集',
    badgeBgClass: 'bg-amber-700',
    numberLabel: '[6-3]',
    title: '流線・流脈線・流跡線の違いと一致条件',
    kind: 'glossary',
    tags: ['語句・毎回級'],
    keywords: ['流線', '流脈線', '流跡線', '定常流れ'],
    bodyText: 'stream line 接線 速度方向 交差 折れ曲がり streak line 1点 連続放出 path line 軌跡 道筋 定常流れ 一致',
    isReviewable: true,
  },
  {
    id: 'g6-4',
    chapterId: 'ch6',
    chapterLabel: '第6章',
    chapterShortTitle: '傾向・用語集',
    badgeBgClass: 'bg-amber-700',
    numberLabel: '[6-4]',
    title: '層流と乱流（遷移レイノルズ数）',
    kind: 'glossary',
    tags: ['語句・頻出'],
    keywords: ['層流', '乱流', '遷移', '2340'],
    bodyText: '規則的 層状 粘性力 不規則 混合 変動 渦 慣性力 臨界レイノルズ数 2300 2340 円管内流れ',
    isReviewable: true,
  },
  {
    id: 'g6-5',
    chapterId: 'ch6',
    chapterLabel: '第6章',
    chapterShortTitle: '傾向・用語集',
    badgeBgClass: 'bg-amber-700',
    numberLabel: '[6-5]',
    title: 'レイノルズ数とレイノルズの相似則',
    kind: 'glossary',
    tags: ['語句・超頻出'],
    keywords: ['レイノルズ数', '相似則', '慣性力', '粘性力'],
    bodyText: '非圧縮性流体 慣性力と粘性力の比 無次元数 代表速度 代表長さ 幾何学的相似 力学的相似',
    isReviewable: true,
  },
  {
    id: 'g6-6',
    chapterId: 'ch6',
    chapterLabel: '第6章',
    chapterShortTitle: '傾向・用語集',
    badgeBgClass: 'bg-amber-700',
    numberLabel: '[6-6]',
    title: '完全流体（理想流体）とダランベールの背理定理',
    kind: 'glossary',
    tags: ['語句・頻出'],
    keywords: ['完全流体', '理想流体', 'ダランベール', '背理定理'],
    bodyText: '粘性を無視 接線応力 せん断応力0 垂直応力 圧力のみ 前後対称 抗力0 逆説',
    isReviewable: true,
  },
  {
    id: 'g6-7',
    chapterId: 'ch6',
    chapterLabel: '第6章',
    chapterShortTitle: '傾向・用語集',
    badgeBgClass: 'bg-amber-700',
    numberLabel: '[6-7]',
    title: '圧縮性流体と非圧縮性流体・体積弾性率',
    kind: 'glossary',
    tags: ['語句・頻出'],
    keywords: ['圧縮性', '非圧縮性', '体積弾性率', '圧縮率'],
    bodyText: '体積変化 体積弾性率 圧縮率 密度変化 密度一定 気体 液体 低マッハ数',
    isReviewable: true,
  },
  {
    id: 'g6-8',
    chapterId: 'ch6',
    chapterLabel: '第6章',
    chapterShortTitle: '傾向・用語集',
    badgeBgClass: 'bg-amber-700',
    numberLabel: '[6-8]',
    title: '浮力（アルキメデスの原理）とメタセンタ',
    kind: 'glossary',
    tags: ['語句・頻出'],
    keywords: ['浮力', 'アルキメデス', 'メタセンタ'],
    bodyText: '押しのけた体積 流体の重さ 上向きの力 船体 浮体 傾き 復原性 転覆 安定判定',
    isReviewable: true,
  },
  {
    id: 'g6-9',
    chapterId: 'ch6',
    chapterLabel: '第6章',
    chapterShortTitle: '傾向・用語集',
    badgeBgClass: 'bg-amber-700',
    numberLabel: '[6-9]',
    title: '渦度と循環・クッタ・ジューコフスキーの定理',
    kind: 'glossary',
    tags: ['語句・頻出'],
    keywords: ['渦度', '循環', 'クッタ', 'ジューコフスキー', '揚力'],
    bodyText: '回転の強さ 角速度の2倍 閉曲線 接線成分 線積分 反時計回りが正 単位幅 揚力',
    isReviewable: true,
  },
  {
    id: 'g6-10',
    chapterId: 'ch6',
    chapterLabel: '第6章',
    chapterShortTitle: '傾向・用語集',
    badgeBgClass: 'bg-amber-700',
    numberLabel: '[6-10]',
    title: '流れ関数と速度ポテンシャル（存在条件と直交性）',
    kind: 'glossary',
    tags: ['語句・頻出'],
    keywords: ['流れ関数', '速度ポテンシャル', '直交', 'コーシー・リーマン'],
    bodyText: '2次元非圧縮 連続の式 流線 流量 渦なし流れ 定義可能 等ポテンシャル線 直交',
    isReviewable: true,
  },
  {
    id: 'g6-11',
    chapterId: 'ch6',
    chapterLabel: '第6章',
    chapterShortTitle: '傾向・用語集',
    badgeBgClass: 'bg-amber-700',
    numberLabel: '[6-11]',
    title: '1次元非圧縮性ナビエ・ストークス式の各項の物理的意味',
    kind: 'glossary',
    tags: ['演習第6回頻出'],
    keywords: ['ナビエ・ストークス', '移流項', '時間変化項', '圧力勾配項', '粘性項'],
    bodyText: '局所加速度 空間変化 流体粒子 圧力勾配 拡散項 せん断力 体積力項 重力 浮力',
    isReviewable: true,
  },
  {
    id: 'g6-12',
    chapterId: 'ch6',
    chapterLabel: '第6章',
    chapterShortTitle: '傾向・用語集',
    badgeBgClass: 'bg-amber-700',
    numberLabel: '[6-12]',
    title: '速度・流量・動粘性係数の頻出SI単位換算',
    kind: 'glossary',
    tags: ['基礎計算'],
    keywords: ['SI単位', '換算', 'km/h', 'm3/min', 'mm2/s'],
    bodyText: '90km/h 25m/s 18m3/min 4.6mm2/s 90L/s 3.6 60 10^-6 10^-3 ケアレスミス',
    isReviewable: true,
  },
];

export function findCatalogEntryById(
  id: string
): SearchCatalogEntry | undefined {
  return SEARCH_CATALOG.find((entry) => entry.id === id);
}

export function getReviewableEntriesByIds(ids: string[]): SearchCatalogEntry[] {
  const byId = new Map(
    SEARCH_CATALOG.filter((e) => e.isReviewable).map((e) => [e.id, e])
  );
  const result: SearchCatalogEntry[] = [];
  for (const id of ids) {
    const found = byId.get(id);
    if (found) result.push(found);
  }
  return result;
}

export function normalizeSearchText(raw: string): string {
  return raw.normalize('NFKC').toLowerCase().trim();
}

export function searchCatalog(
  rawQuery: string,
  limit = 20
): SearchCatalogEntry[] {
  const normalized = normalizeSearchText(rawQuery);
  if (!normalized) return [];

  const tokens = normalized.split(/\s+/).filter(Boolean);
  const scored: { entry: SearchCatalogEntry; score: number }[] = [];

  for (const entry of SEARCH_CATALOG) {
    const numLower = entry.numberLabel.normalize('NFKC').toLowerCase();
    const titleLower = entry.title.normalize('NFKC').toLowerCase();
    const haystack = [
      numLower,
      titleLower,
      entry.chapterLabel,
      entry.chapterShortTitle,
      ...entry.tags,
      ...entry.keywords,
      entry.bodyText ?? '',
    ]
      .join(' ')
      .normalize('NFKC')
      .toLowerCase();

    if (!tokens.every((t) => haystack.includes(t))) continue;

    let score = 0;
    if (numLower === normalized) score += 100;
    else if (numLower.includes(normalized)) score += 60;
    if (titleLower.includes(normalized)) score += 40;
    if (entry.isReviewable) score += 5;

    scored.push({ entry, score });
  }

  return scored
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map((item) => item.entry);
}
