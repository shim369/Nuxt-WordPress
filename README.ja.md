# SW. — Nuxt × WordPress Journal

[English](./README.md) | **日本語**

Nuxt 4 で構築した、WordPress 向けのエディトリアルなレスポンシブサイトです。

![トップページのプレビュー](./assets/images/homepage-preview.jpg)

<sub>トップページのスクリーンショット</sub>

## 主な機能

- WordPress REST API 経由で記事を取得します。
- ホーム、記事一覧、記事詳細ページを備えています。
- レスポンシブなエディトリアルレイアウトを採用し、デスクトップではスクロール連動のヒーロー演出を表示します。
- ユーザーの視差効果を減らす設定に対応します。

## 技術スタック

Nuxt 4 · Vue 3 · TypeScript · Tailwind CSS 3 · WordPress REST API

## はじめ方

### 必要な環境

- Node.js と npm
- REST API が利用可能な WordPress サイト

### 依存関係をインストール

```bash
npm install
```

### WordPress API を設定

[`wordpress/mu-plugins/rest-thumbnail-url.php`](./wordpress/mu-plugins/rest-thumbnail-url.php) を WordPress の `wp-content/mu-plugins/` にコピーします（ディレクトリがなければ作成してください）。REST API の記事データに、アイキャッチ画像の URL が `thumbnail_url` として追加されます。

プロジェクトのルートに `.env` ファイルを作成し、`API_BASE_URL` に WordPress の投稿エンドポイントを設定します。

```env
API_BASE_URL=https://your-wordpress.example/wp-json/wp/v2/posts
```

上記の例を、ご自身のサイトの `/wp-json/wp/v2/posts` エンドポイントに置き換えてください。
記事カードを表示するには、WordPress にアイキャッチ画像つきの記事を追加してください。

### 開発サーバーを起動

```bash
npm run dev
```

[http://localhost:3000](http://localhost:3000) を開きます。

### ビルドとプレビュー

```bash
npm run build
npm run preview
```

## ページ

- `/` — ホーム
- `/posts` — 記事一覧
- `/posts/:id` — 記事詳細
