# SW. — Nuxt × WordPress Journal

**English** | [日本語](./README.ja.md)

An editorial-style, responsive frontend for WordPress, built with Nuxt 4.

![Homepage preview](./assets/images/homepage-preview.jpg)

<sub>Homepage screenshot</sub>

## Features

- Fetches WordPress posts through the WordPress REST API.
- Includes a homepage, article index, and article detail pages.
- Responsive editorial layouts with desktop scroll-linked hero motion.
- Respects the user's reduced-motion preference.

## Tech stack

Nuxt 4 · Vue 3 · TypeScript · Tailwind CSS 3 · WordPress REST API

## Getting started

### Prerequisites

- Node.js and npm
- A WordPress site with its REST API available

### Install dependencies

```bash
npm install
```

### Configure the WordPress API

Copy [`wordpress/mu-plugins/rest-thumbnail-url.php`](./wordpress/mu-plugins/rest-thumbnail-url.php) into your WordPress site's `wp-content/mu-plugins/` directory (create the directory if needed). This adds each post's featured image URL to the REST API response as `thumbnail_url`.

Create a `.env` file in the project root and set `API_BASE_URL` to the WordPress posts endpoint:

```env
API_BASE_URL=https://your-wordpress.example/wp-json/wp/v2/posts
```

Replace the example URL with your site's `/wp-json/wp/v2/posts` endpoint.
Add posts with featured images to WordPress to populate the article cards.

### Run the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Build and preview

```bash
npm run build
npm run preview
```

## Pages

- `/` — Homepage
- `/posts` — Article index
- `/posts/:id` — Article detail
