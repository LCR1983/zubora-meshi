# 秒速ズボラめし

見た目は時短レシピアプリ、中身は「実在する激ムズ料理」しか提案しないネタWebアプリです。
外部APIは使わず、すべてブラウザの中だけで動きます（文字のフォントだけGoogle Fontsから読み込み、つながらないときは標準の丸ゴシックで表示します）。

## 動かし方

1. [Node.js](https://nodejs.org/ja) のLTS版（22.12以上）を入れる
2. zipを展開するか、リポジトリをダウンロードし、`package.json` があるフォルダーでターミナル（PowerShellなど）を開く
3. 次の2つを順に実行する

```
npm install
npm run dev
```

4. 表示された `http://localhost:5173/` をブラウザで開く

| コマンド | 内容 |
| --- | --- |
| `npm run dev` | 開発用に起動 |
| `npm run build` | 公開用ファイルを `dist/` に書き出す |
| `npm run preview` | `dist/` の表示を確認する |
| `npm test` | データとロジックのテスト |

`dist/` は静的ファイルだけなので、GitHub Pages・Netlify・Cloudflare Pagesなどにそのまま置けます。

## GitHub Pagesで公開する

1. リポジトリの Settings → General の一番下「Change repository visibility」で Public にする
2. Settings → Pages の「Source」で GitHub Actions を選ぶ
3. Actions →「GitHub Pages に公開」→ Run workflow を押す

数分で `https://<ユーザー名>.github.io/<リポジトリ名>/` に公開されます。以後は `main` に変更を入れるたびに、自動で更新されます。

## 中身

```
src/
  App.tsx                 画面の切り替えと状態管理
  types.ts                料理データの型
  data/recipes.ts         激ムズ料理50品
  data/ingredients.ts     冷蔵庫の定番食材35種類
  data/reward.ts          図鑑コンプリートのごほうびレシピ
  data/excuses.ts         こだわり条件の言い訳、ローディング文言
  lib/match.ts            食材から料理を選ぶロジックと再ガチャ
  lib/usage.ts            入力した食材を手順に組み込むロジック
  lib/zukan.ts            隠し機能「図鑑」の解放条件と記録
  lib/rank.ts             ズボラ称号と、昇格に必要な合計調理時間
  lib/cooking.ts          「作ってみる」の残り時間
  lib/card.ts             結果の画像カード（PNG）を描く
  lib/share.ts            Xのシェア文とGoogle画像検索のURL
  components/             画面の部品
```

## 料理を増やす

`src/data/recipes.ts` の配列に1件追加するだけです。

- `time` はすべて「約72時間」「約8,760時間」の形で書く（称号とタイマーの計算に使う）。寝かせる・漬ける日数は1日（一晩も）を24時間として、作業時間に足す
- `tags` は `src/data/ingredients.ts` の食材名と同じ表記にする
- `shopping` は先頭3つがXのシェア文に使われるので、ヤバい順に書く
- `addTo` は、入力された食材をSTEP 1〜3で料理に組み込む作業。「〜ます」で終える
- 図鑑の番号は並び順なので、新しい料理は配列の最後に足す
- `excuse` は言い訳の文に差し込まれる。書き方は `src/types.ts` のコメントを参照

追加したら `npm test` で、表記ゆれやシェア文の文字数オーバーを確認できます。

## 図鑑（隠し機能）

8種類の料理に出会うと解放されます。数は `src/lib/zukan.ts` の `UNLOCK_COUNT` で変えられます。
記録はブラウザの localStorage（キーは `zubora-meshi:zukan`）に残ります。最初から試したいときは、このキーを消してください。

称号が上がる合計時間は `src/lib/rank.ts` の `RANKS` で変えられます。料理を大きく増やしたら、最後の称号の時間も見直してください。
調理中のタイマーは `zubora-meshi:cooking` に残ります。
