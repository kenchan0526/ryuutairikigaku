/**
 * 科目・サイト固有の設定（単一ソース）
 */
export const SITE_CONFIG = {
  appName: '流体力学 ステップ解法＆試験対策問題集',
  shortName: '流体力学',
  badgeCode: 'FM',
  academicYearLabel: '2026年度 到達度評価試験 対応',
  headerSubtitle: '2026年度 到達度評価試験 対応 ／ オフラインPWA',
  footerTitle: '流体力学 ステップ解法＆試験対策問題集（2026年度 到達度評価試験対応）',
  /** 科目ごとに一意な英数字プレフィックス（localStorage・PWAイベント衝突防止） */
  storagePrefix: 'ryuutairikigaku',
  printTitles: {
    formulaSheet: '流体力学 全章横断 主要公式・基準値シート',
    stepGuide: '流体力学 再現性ステップ解法まとめ',
    referenceTables: '流体力学 頻出数表集（教科書・講義資料準拠）',
  },
} as const;

export const PWA_OFFLINE_READY_EVENT = `${SITE_CONFIG.storagePrefix}-pwa-offline-ready`;
export const REVIEW_MARKS_STORAGE_KEY = `${SITE_CONFIG.storagePrefix}_review_marks_v1`;
export const PRACTICE_MODE_STORAGE_KEY = `${SITE_CONFIG.storagePrefix}_practice_mode_v1`;
