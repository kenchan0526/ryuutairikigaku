export type ChangeCategory = 'feature' | 'improve' | 'fix';

export interface ChangelogChangeItem {
  category: ChangeCategory;
  text: string;
}

export interface ChangelogEntry {
  version: string;
  date: string;
  title: string;
  changes: ChangelogChangeItem[];
}

/**
 * バージョン変更履歴（最新順）
 * 各種修正時は必ず package.json（および package-lock.json）の version 更新とセットで先頭に追加すること。
 * 先頭エントリの version と package.json の一致は src/__tests__/changelog.test.ts で自動検証される。
 */
export const CHANGELOG: ChangelogEntry[] = [
  {
    version: '1.3.0',
    date: '2026-12-31',
    title: '講義ノートまとめ(Section 1)追加・演習モード完全対応・UI/検索/復習/スマホ表示の全面改善',
    changes: [
      {
        category: 'feature',
        text: '第1〜5章に Section 1「講義ノートまとめ」（第2〜14回の板書・公式・注記を網羅）を新設し、Section 2「解法マニュアル」・Section 3「頻出演習・過去問」の3部構成へ整理',
      },
      {
        category: 'improve',
        text: '演習モードで講義ノートまとめ・解法フロー・図キャプションもぼかし／折りたたみ＋「ヒントとして表示」に対応し、ネタバレ漏れを解消',
      },
      {
        category: 'improve',
        text: '他科目由来の文言（設計条件／設計分野／Excel等）を流体力学向け表記へ統一し、全問の目次タイトルと本文タイトル、図番号と問題番号、用語表記（よどみ点・問1-1等）を完全統一',
      },
      {
        category: 'improve',
        text: '本文・用語解説・講義ノートまで全文検索を拡大し空欄フォーカス時におすすめ候補を表示。公式シートへ第6章要点と各問題への相互リンクを追加、解法分野⑥にSTEP 2と印刷無効理由注記を補完、復習リストに章別集計と「未復習のみ」絞り込みを追加',
      },
      {
        category: 'fix',
        text: '章遷移直後に左目次ハイライトが章末へ飛ぶ不具合を修正し、問2-1等のSVG図右端切れ・スマホ375px幅ヘッダー表示を改善。フッター・更新履歴に最終更新日とPWAオフライン対応範囲を明記',
      },
    ],
  },
  {
    version: '1.2.0',
    date: '2026-12-31',
    title: '流体力学 講義ノート・教科書・過去問準拠の全6章＋横断4ビューを本実装',
    changes: [
      {
        category: 'feature',
        text: '講義ノート（第2回〜第14回）の記号・表記・考え方を最優先に全6章（性質と静止流体／連続・ベルヌーイ／運動量・角運動量・揚抗力／相似則・管路損失／ポテンシャル流れ／定期試験出題傾向＆頻出用語一問一答）を実装',
      },
      {
        category: 'feature',
        text: '定期試験（H18〜2022）および演習（H29〜2023）169枚の過去問を分析し、毎回出題のレイノルズ相似則・ピトー管・水平／鉛直ベンチュリ管・噴流衝突・曲がり管・ポンプ配管損失・渦なし判定＆速度ポテンシャルとSVG図解を収録',
      },
      {
        category: 'feature',
        text: '全章横断の公式シート（第1〜5章）、再現性ステップ解法まとめ（全8分野）、頻出数表（物理定数・物性値・管路損失・複素ポテンシャル・SI換算）、検索カタログおよび自動数値検算テストを追加',
      },
    ],
  },
  {
    version: '1.1.0',
    date: '2026-12-29',
    title: '流体力学バージョンの初期構築（準備中構成・アプリアイコン刷新）',
    changes: [
      {
        category: 'feature',
        text: 'サイト設定・PWA マニフェスト・メタデータ・アプリアイコン（SVG / PNG 3サイズ）を流体力学バージョンへ刷新',
      },
      {
        category: 'feature',
        text: '全章（第1章・第2章）・公式シート・ステップ解法・頻出表を「準備中」構成へ差し替え（_materials/ 資料投入後に順次公開予定）',
      },
      {
        category: 'improve',
        text: '検索カタログ・クイック検索ヒント・README・自動テストを流体力学構成へ同期更新',
      },
    ],
  },
  {
    version: '1.0.2',
    date: '2026-12-29',
    title: 'GitHubテンプレート運用マニュアルPDFを追加',
    changes: [
      {
        category: 'feature',
        text: 'パターンA（GitHub Template方式）専用の作成・公開マニュアル MANUAL.pdf（全5ページ・A4印刷対応）および編集用ソース docs/manual.html を追加',
      },
      {
        category: 'improve',
        text: 'README.md に MANUAL.pdf / docs/manual.html の案内を追記',
      },
    ],
  },
  {
    version: '1.0.1',
    date: '2026-12-29',
    title: 'Gemini用原稿作成プロンプトと_materials除外設定を追加',
    changes: [
      {
        category: 'improve',
        text: 'PROMPTS.md に Gemini 用の教材原稿（Markdown）作成プロンプト（プロンプト 0）とハイブリッド運用手順を追記',
      },
      {
        category: 'improve',
        text: '.gitignore にローカル資料用フォルダ _materials/ を追加し、README.md にも利用案内を追記',
      },
    ],
  },
  {
    version: '1.0.0',
    date: '2026-12-29',
    title: '初回リリース（テンプレート初期構築）',
    changes: [
      {
        category: 'feature',
        text: 'サンプル2章（計算・図解・条件分岐・一問一答）、演習モード、復習リスト、インクリメンタル検索を収録',
      },
      {
        category: 'feature',
        text: '全章公式シート、再現性ステップ解法まとめ、頻出表（検索・ハイライト・先頭列固定・A4印刷・iOS PWAガイド対応）を標準搭載',
      },
    ],
  },
];
