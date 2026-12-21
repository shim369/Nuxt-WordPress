<template>
  <section id="articles" class="journal-section articles-section">
    <div class="editorial-wrap">
      <header v-reveal class="section-heading">
        <div>
          <p class="eyebrow">The journal / 01</p>
          <h2 class="section-title">Selected articles</h2>
        </div>
        <div class="section-intro">
          <p>Notes, experiments and practical ideas for building a more considered web.</p>
          <NuxtLink to="/posts">Browse all articles <span aria-hidden="true">↗</span></NuxtLink>
        </div>
      </header>

      <div v-if="featured" class="articles-grid">
        <article v-reveal class="feature-article">
          <NuxtLink :to="`/posts/${featured.id}`" class="feature-art" :aria-label="`Read ${toPlainText(featured.title.rendered)}`">
            <img v-if="featured.thumbnail_url" :src="featured.thumbnail_url" alt="" loading="lazy">
            <span v-else class="feature-art__symbol" aria-hidden="true">S.</span>
            <span class="feature-tag">Featured essay</span>
          </NuxtLink>
          <div class="article-meta">
            <span>Nuxt / WordPress</span>
            <span aria-hidden="true">—</span>
            <time :datetime="featured.date">{{ formatDate(featured.date) }}</time>
          </div>
          <h3 class="feature-title">
            <NuxtLink :to="`/posts/${featured.id}`">{{ toPlainText(featured.title.rendered) }}</NuxtLink>
          </h3>
          <p v-if="featuredExcerpt" class="feature-excerpt">{{ featuredExcerpt }}</p>
          <NuxtLink :to="`/posts/${featured.id}`" class="read-link">Read the article <span aria-hidden="true">↗</span></NuxtLink>
        </article>

        <div class="article-list">
          <article v-for="(post, index) in remaining" :key="post.id" v-reveal="(index + 1) * 0.08" class="article-item">
            <span class="article-number">{{ String(index + 2).padStart(2, '0') }}</span>
            <div>
              <div class="article-meta">
                <span>Journal</span>
                <span aria-hidden="true">/</span>
                <time :datetime="post.date">{{ formatDate(post.date) }}</time>
              </div>
              <h3><NuxtLink :to="`/posts/${post.id}`">{{ toPlainText(post.title.rendered) }}</NuxtLink></h3>
              <p v-if="excerptFor(post)">{{ excerptFor(post) }}</p>
            </div>
          </article>
        </div>
      </div>
      <PostsNotice v-else :failed="failed" />
    </div>
  </section>
</template>

<script setup lang="ts">
import type { Wpdata } from '@/types/wpdata'

const props = defineProps<{ posts?: Wpdata[] | null, failed: boolean }>()

const featured = computed(() => props.posts?.[0])
const remaining = computed(() => props.posts?.slice(1) ?? [])
const featuredExcerpt = computed(() => toPlainText(featured.value?.excerpt?.rendered ?? ''))
const excerptFor = (post: Wpdata) => toPlainText(post.excerpt?.rendered ?? '')
</script>

<style scoped>
.journal-section {
  padding: 91px 0;
  background: #f4f1e9;
  color: #202d29;
  font-family: 'DM Sans', Arial, sans-serif;
}

.section-heading {
  display: flex;
  align-items: end;
  justify-content: space-between;
  gap: 32px;
  margin-bottom: 37px;
}

.eyebrow {
  margin: 0;
  color: #244c42;
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 0.19em;
  text-transform: uppercase;
}

.section-title {
  margin: 9px 0 0;
  color: #244c42;
  font: 500 clamp(38px, 4vw, 52px)/1.05 'Playfair Display', Georgia, serif;
  letter-spacing: -0.04em;
}

.section-intro {
  max-width: 310px;
  color: #69736c;
  font-size: 12px;
  line-height: 1.8;
}

.section-intro p {
  margin: 0 0 10px;
}

.section-intro a,
.read-link {
  color: #244c42;
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 0.1em;
  text-decoration: none;
  text-transform: uppercase;
}

.section-intro a span,
.read-link span {
  display: inline-block;
  margin-left: 5px;
  transition: transform 180ms ease;
}

.section-intro a:hover span,
.read-link:hover span {
  transform: translate(2px, -2px);
}

.articles-grid {
  display: grid;
  grid-template-columns: minmax(0, 0.9fr) minmax(0, 1.1fr);
  gap: 56px;
  border-top: 1px solid #d9ddd4;
  padding-top: 28px;
}

.feature-article {
  min-width: 0;
}

.feature-art {
  position: relative;
  display: flex;
  height: 300px;
  align-items: center;
  justify-content: center;
  overflow: hidden;
  background: #dfe5d9;
  color: #244c42;
  text-decoration: none;
}

.feature-art::before,
.feature-art::after {
  position: absolute;
  width: 280px;
  height: 280px;
  border: 1px solid rgba(36, 76, 66, 0.28);
  border-radius: 50%;
  content: '';
}

.feature-art::after {
  width: 190px;
  height: 190px;
}

.feature-art img {
  position: absolute;
  width: 100%;
  height: 100%;
  object-fit: cover;
  filter: saturate(0.82);
}

.feature-art__symbol {
  z-index: 1;
  font: italic 105px 'Playfair Display', Georgia, serif;
}

.feature-tag {
  position: absolute;
  z-index: 2;
  top: 18px;
  left: 18px;
  padding: 8px 11px;
  background: #fbfaf6;
  color: #244c42;
  font-size: 9px;
  letter-spacing: 0.15em;
  text-transform: uppercase;
}

.article-meta {
  display: flex;
  flex-wrap: wrap;
  gap: 13px;
  margin: 21px 0 12px;
  color: #849087;
  font-size: 10px;
  letter-spacing: 0.08em;
  text-transform: uppercase;
}

.feature-title {
  max-width: 570px;
  margin: 0 0 12px;
  color: #244c42;
  font: 500 29px/1.2 'Playfair Display', Georgia, serif;
}

.feature-title a,
.article-item h3 a {
  color: inherit;
  text-decoration: none;
}

.feature-title a:hover,
.article-item h3 a:hover {
  color: #17372f;
}

.feature-excerpt,
.article-item p {
  margin: 0;
  color: #69736c;
  font-size: 11px;
  line-height: 1.75;
}

.feature-excerpt {
  margin-bottom: 16px;
}

.article-list {
  border-top: 1px solid #d9ddd4;
}

.article-item {
  display: grid;
  grid-template-columns: 75px minmax(0, 1fr);
  gap: 17px;
  padding: 23px 0 25px;
  border-bottom: 1px solid #d9ddd4;
}

.article-number {
  padding-top: 2px;
  color: #8b998c;
  font: italic 22px 'Playfair Display', Georgia, serif;
}

.article-item .article-meta {
  margin: 0 0 9px;
}

.article-item h3 {
  margin: 0 0 8px;
  color: #244c42;
  font: 500 20px/1.25 'Playfair Display', Georgia, serif;
}

@media (max-width: 900px) {
  .articles-grid {
    grid-template-columns: 1fr;
    gap: 32px;
  }
}

@media (max-width: 640px) {
  .journal-section {
    padding: 66px 0;
  }

  .section-heading {
    align-items: flex-start;
    flex-direction: column;
    gap: 15px;
  }

  .section-intro {
    max-width: 100%;
  }

  .feature-art {
    height: 220px;
  }

  .feature-title {
    font-size: 25px;
  }

  .article-item {
    grid-template-columns: 48px minmax(0, 1fr);
    gap: 12px;
  }

  .article-item h3 {
    font-size: 18px;
  }
}
</style>
