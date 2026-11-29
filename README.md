# Nuxt × WordPress Headless Blog

**English** | [日本語](README.ja.md)

A blog built with Nuxt 3 (TypeScript, Tailwind CSS) as the frontend and WordPress as a headless CMS.
Posts are fetched from the WordPress REST API (`/wp-json/wp/v2/posts`).

| | Stack |
|---|---|
| frontend | Nuxt 3 / Vue 3 / TypeScript / Tailwind CSS |
| CMS | WordPress (REST API) |

## Pages

| Path | Content |
|---|---|
| `/` | Latest posts |
| `/posts` | Post list |
| `/posts/[id]` | Post detail |

## Getting started

### 1. WordPress

1. Set up WordPress locally (for example with MAMP, Local or Docker).
2. Copy [`wordpress/mu-plugins/rest-thumbnail-url.php`](wordpress/mu-plugins/rest-thumbnail-url.php) to `wp-content/mu-plugins/`.
   It adds the featured image URL to each post in the REST API as `thumbnail_url`.
3. Add a few posts with featured images.

### 2. Nuxt

Create `.env` and point it at the posts endpoint of your WordPress site.

```bash
API_BASE_URL=http://localhost:8888/wp01/wp-json/wp/v2/posts
```

```bash
npm install
npm run dev   # http://localhost:3000
```
