# 流体力学 ステップ解法＆試験対策問題集（ryuutairikigaku）

大学の「流体力学」到達度評価試験向けの学習 Web アプリです（オフライン完全対応 PWA・KaTeX 数式描画・演習モード・A4 印刷最適化対応）。

> **現在のステータス：準備中（v1.1.0）**  
> `_materials/` に講義資料・過去問がまだ投入されていないため、各章・公式シート・ステップ解法・頻出表は「準備中」として構成されています。

## 主な機能

- **オフライン完全対応 PWA：** `vite-plugin-pwa` + ローカル同梱 KaTeX（`woff2` のみプリキャッシュ）
- **演習モード：** 解答・ステップ解説・キーワードをぼかし表示（タップ / Enter で個別開示）
- **復習リスト＆インクリメンタル検索：** `localStorage` 保存の苦手マーク管理＋全章横断検索
- **4つの横断ビュー：** 復習リスト ／ 公式シート ／ 再現性ステップ解法 ／ 頻出表（検索・ハイライト・先頭列固定）
- **A4 印刷最適化：** 章ごと／分野ごと改ページ、大規模表の見出し行自動繰り返し、iOS ホーム画面 PWA 向け Safari 印刷 URL 連携ガイド
- **変更履歴モーダル & Vitest 自動検証：** バージョン一致・検索カタログ整合性・生テキスト数式混入チェック

## コンテンツ追加手順

1. 講義スライド・配布プリント・過去問 PDF などを `_materials/` フォルダに配置します（Git 管理対象外）。
2. **`PROMPTS.md`** のプロンプトを使って、教授指定の記号・係数・丸め規則に準拠した各章データ（`src/data/chapter1.tsx` 等）・公式シート・ステップ解法・頻出表を追加します。
3. `src/data/chaptersMeta.ts` と `src/data/searchIndex.ts`、`src/data/changelog.ts`（および `package.json` / `package-lock.json` の `version`）を同期更新します。
4. 検証コマンドを実行して公開します：
   ```bash
   npm run lint
   npm run test
   npm run build
   ```

## 開発コマンド

- `npm run dev`：開発サーバー起動
- `npm run lint`：ESLint チェック
- `npm run test`：Vitest 自動テスト実行
- `npm run build`：TypeScript 型チェック＋本番ビルド＋PWA 生成
- `npm run preview`：ビルド成果物のプレビュー
