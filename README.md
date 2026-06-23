# 色のないマカロン

マカロンを「香りを運ぶメディア」と捉え、香りから生まれる場所・温度・時間・感情・記憶を記録する官能評価Webアプリです。回答は「香りと記憶のアーカイブ」として3D表示されます。

## 起動方法

```bash
npm install
npm run dev
```

ブラウザで [http://localhost:3000](http://localhost:3000) を開いてください。

本番ビルドは次のコマンドで確認できます。

```bash
npm run build
npm start
```

## ページ

- `/` — スタート画面、マカロン選択、10問の官能評価
- `/survey` — `/` と同じ評価フロー
- `/visualize` — 回答データを反映した「香りと記憶のアーカイブ」
  - Collective View：平均人格の3D柱と、個人差を表す粒子
  - Map View：都市性×距離感の2D散布図
  - Words View：自由記述の検索・並び替え・カード一覧

回答はブラウザの `localStorage` に `macaron-sensory-answers` というキーで保存されます。外部サーバーには送信しません。回答がない場合、ビジュアライズページではサンプルデータを表示します。

## 主要ファイル

```text
app/
  page.tsx                 評価フロー全体
  survey/page.tsx          評価ページの別パス
  visualize/page.tsx       3Dビジュアライズページ
  globals.css              UI・レスポンシブスタイル
components/
  StartScreen.tsx          スタート画面
  MacaronSelect.tsx        マカロン選択
  QuestionStep.tsx         1問ずつの質問UI
  ProgressBar.tsx          進捗表示
  SurveyComplete.tsx       回答完了アニメーション
  VisualizationScene.tsx  集合人格のReact Three Fiberシーン
  CollectiveView.tsx       集合人格ビュー
  CollectivePersonaColumn.tsx 平均値から生成する3D柱
  ParticipantParticle.tsx  個人差の3D粒子
  CollectiveSummaryPanel.tsx 平均・最多値の集計パネル
  MapView.tsx              2D回答分布
  WordsView.tsx            自由記述カード・絞り込み・ソート
  DetailSidePanel.tsx      参加者回答の詳細パネル
  ViewTabs.tsx             3ビューの切り替え
  MacaronFilter.tsx        共通マカロンフィルター
  LayerDisk.tsx            個別の感覚レイヤー
lib/
  aggregateAnswers.ts      平均・最多値・個人差の集計
  macarons.ts              3種類のマカロン定義
  questions.ts             10問の質問定義
  sampleData.ts            24件のサンプル回答
  storage.ts               localStorage操作
  visualizationMapping.ts 回答と色・形・背景の対応
store/
  surveyStore.ts           Zustandによる回答中の状態管理
types/
  survey.ts                回答データの型定義
```

## ビジュアルへの反映

- 密度：各レイヤーの厚み
- 都市性：有機的な円盤／幾何学的な角丸板
- 親密さ：カメラからの奥行き
- 感情：Emotion Layerの色
- 時間帯：シーン背景の色調
- 記憶・香りの名前：画面下のフィールドノート
