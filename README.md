# babeneko

「バベ猫の塔」の公式ページ（作品紹介・発売予定・プライバシーポリシー・利用規約・バグ報告窓口）を
GitHub Pages でホストするリポジトリです。

- 公開URL: https://akioka-dev.github.io/babeneko/
- ゲーム内（OptionsScene・初回起動同意画面）から本ページへのリンクを掲載しています
- 本ディレクトリ（本リポジトリの `website/`）が正本。`npm run website:publish` で公開先リポジトリへ push まで自動反映する（→ [docs/tech/dev-scripts.md](../docs/tech/dev-scripts.md)）

## ファイル構成

| ファイル | 内容 |
|---|---|
| `index.html` | トップページ。本文は日本語（他の言語は `home.js` が書き換える） |
| `home.css` | トップページ専用スタイル |
| `home.js` | トップページの言語の判定・切り替えと、日本語以外の訳文 |
| `privacy-policy.html` | プライバシーポリシー（対応言語ごとの節を1ページに置く。正文は日本語） |
| `terms.html` | 利用規約（同上） |
| `legal.js` | 規約・ポリシーで読んでいる言語を、トップへ戻るリンクに引き継ぐ |
| `style.css` | 3ページ共通スタイル |
| `images/` | トップページの画像（→ 下記「使用素材」） |

言語の判定・切り替えの仕様 → [docs/tech/i18n-spec.md §トップページの言語切り替え](../docs/tech/i18n-spec.md#トップページの言語切り替え)

## トップページの構成

| 順 | 区画 | 内容 |
|---|---|---|
| 1 | キービジュアル | ロゴを重ねる。横版は左右中央・高さ20%（ゲームのタイトル画面と同じ）。幅640px以下は縦版の絵に切り替える |
| 2 | 紹介 | 主人公の立ち絵と、ゲームの会話シーンの形のテキストボックス |
| 3 | ゲーム内容 | 漫画のコマ割り（大きいコマ1つ＋小さいコマ2つ） |
| 4 | 発売予定・サポート | 時期は [release-brief.md](../docs/release/release-brief.md) に合わせる |
| 5 | フッター | 上辺を労働猫が歩く。「視差効果を減らす」設定の端末では止める |

- 言語の選択欄は画面の右上に置く
- 配色はキービジュアルから採る（空の青・ヘルメットの黄・ロゴの縁の濃茶）。OS のダークモードには追従しない（規約・ポリシーは追従する）
- 角丸の枠カード・錠剤型のバッジ・グラデーションは使わない
- 外部のフォント・スクリプト・解析ツールは読み込まない

## 使用素材

`public/assets/images/` のファイルを改変せずに複製する。元の絵を差し替えたら、こちらも複製し直す。

| `images/` のファイル | 複製元（`public/assets/images/`） |
|---|---|
| `keyvisual.webp`・`keyvisual_portrait.webp`・`logo_<言語ID>.svg`・`logo_emblem.webp` | `title/` |
| `protagonist_normal.webp` | `chars/` |
| `pa_natural_collapse_normal.webp` | `prestige/natural_collapse/` |
| `lure_group_01.webp`・`hunt_group_01.webp` | `cutin/` |
| `worker_walk.png` | `sprites/` |
| `paw-wallpaper.svg` | `bg/` |

素材を足すときは、ネタバレ方針（→ [store-listing/README.md §1.2](../docs/release/store-listing/README.md#12-ネタバレ方針)）で伏せる範囲の絵を使わない。権利条件 → [legal-ledger.md §9](../docs/release/legal-ledger.md#9-プロモーション素材)
