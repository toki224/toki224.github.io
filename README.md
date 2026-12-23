# toki224.github.io

Astroで作ったポートフォリオサイトです。

## 起動

```sh
npm install
npm run dev
```

`npm run build` で型チェックと本番用の書き出し（`dist/`）を行います。

## 更新する場所

| 内容 | ファイル |
|---|---|
| 作品の追加・編集 | `src/content/works/*.md`（ファイル名がURLになる） |
| 作品の画面画像 | `src/assets/` に置き、作品の `image` に `../../assets/ファイル名` を書く |
| スキル・経歴 | `src/data/profile.ts` |
| 自己紹介・トップの文章 | `src/pages/index.astro` |
| 色・フォント | `src/styles/global.css` |

未確定の文章には `【仮】` を付けています。公開前に検索して、残っていないことを確認してください。

## 公開

`main` にpushすると、GitHub Actionsがビルドして https://toki224.github.io/ に公開します。リポジトリが非公開の間は実行されません。

## アイコン

`public/icons/` のアイコンは [skill-icons](https://github.com/tandpfun/skill-icons)（MIT License）を使っています。ライセンス文は `public/icons/LICENSE.txt` にあります。
