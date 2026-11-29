# Nuxt × WordPress Headless Blog

[English](README.md) | **日本語**

Nuxt 3(TypeScript・Tailwind CSS)をフロントエンドに、WordPress をヘッドレス CMS として使ったブログです。
記事は WordPress の REST API(`/wp-json/wp/v2/posts`)から取得します。

| | 技術 |
|---|---|
| frontend | Nuxt 3 / Vue 3 / TypeScript / Tailwind CSS |
| CMS | WordPress(REST API) |

## ページ

| パス | 内容 |
|---|---|
| `/` | 最新の記事 |
| `/posts` | 記事一覧 |
| `/posts/[id]` | 記事詳細 |

## 起動方法

### 1. WordPress

1. 手元に WordPress を用意します(MAMP・Local・Docker など)。
2. [`wordpress/mu-plugins/rest-thumbnail-url.php`](wordpress/mu-plugins/rest-thumbnail-url.php) を `wp-content/mu-plugins/` にコピーします。
   REST API の各記事に、アイキャッチ画像の URL が `thumbnail_url` として入ります。
3. アイキャッチ画像つきの記事をいくつか作ります。

### 2. Nuxt

`.env` を作り、WordPress の記事の API の URL を書きます。

```bash
API_BASE_URL=http://localhost:8888/wp01/wp-json/wp/v2/posts
```

```bash
npm install
npm run dev   # http://localhost:3000
```
