<template>
  <section id="home" ref="root" class="hero">
    <div class="hero__visual">
      <img
        src="~/assets/images/hero-desk.jpg"
        alt="窓辺の木のデスクに開いたノートとペンが置かれた、朝の光が差し込むワークスペース"
        width="1376"
        height="768"
        fetchpriority="high"
        data-parallax="0.12"
        class="hero__image"
      >
    </div>

    <div class="container-page hero__body">
      <div class="max-w-xl">
        <p class="label mb-6 flex items-center gap-2.5 text-teal-deep">
          <svg class="accent-spark h-4 w-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M12 2L14.4 8.6L21 11L14.4 13.4L12 20L9.6 13.4L3 11L9.6 8.6L12 2Z" />
          </svg>
          shim369 / Nuxt-WordPress
        </p>

        <h1 class="mb-6 font-serif text-[2.6rem] font-bold leading-[1.1] tracking-tight text-teal-deep sm:text-6xl lg:text-[4.25rem]">
          Crafting<br>
          Digital Stories:<br>
          <span class="font-medium italic text-ink">Nuxt + WordPress</span><br>
          Rethought
        </h1>

        <p class="mb-8 max-w-md leading-relaxed text-ink sm:text-lg">
          A modern, seamless approach to headless content and expressive frontend architecture.
        </p>

        <div class="flex flex-wrap items-center gap-4">
          <a href="#articles" class="label inline-flex items-center gap-3 rounded-full bg-teal-deep px-7 py-4 text-white shadow-lg shadow-teal-deep/20 transition duration-300 hover:-translate-y-0.5 hover:bg-teal-hover">
            Explore the Articles
            <span aria-hidden="true">→</span>
          </a>
          <slot name="actions" />
        </div>
      </div>

      <div v-if="latest" data-parallax="-0.1" class="hero__card">
        <NuxtLink :to="`/posts/${latest.id}`" class="glass-card accent-float group block rounded-2xl p-5">
          <span class="mb-2 flex items-center justify-between text-xs text-ink-muted">
            <span class="font-semibold text-teal-deep">Latest</span>
            <time :datetime="latest.date">{{ formatDate(latest.date) }}</time>
          </span>
          <span class="flex items-end justify-between gap-4">
            <span class="line-clamp-2 font-serif text-lg font-bold leading-snug text-teal-deep">{{ toPlainText(latest.title.rendered) }}</span>
            <span class="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-teal-deep text-sm text-white transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true">→</span>
          </span>
        </NuxtLink>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import type { Wpdata } from '@/types/wpdata'

defineProps<{ latest?: Wpdata }>()

const root = ref<HTMLElement | null>(null)
useParallax(root)
</script>

<style scoped>
/* モバイル: 写真を上に敷き、下端を紙の色へ溶かしてコピーにつなげる */
.hero {
  position: relative;
  overflow: hidden;
  padding-top: 4rem;
}

.hero__visual {
  height: 46svh;
  min-height: 280px;
  overflow: hidden;
  mask-image: linear-gradient(to bottom, #000 55%, transparent);
}

.hero__image {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: 62% 100%;
}

.hero__body {
  position: relative;
  margin-top: -2.5rem;
  padding-bottom: 4rem;
}

.hero__card {
  margin-top: 2.5rem;
}

/* デスクトップ: 写真を右端まで広げ、左側を溶かしてコピーと重ねる */
@media (min-width: 1024px) {
  .hero {
    display: flex;
    align-items: center;
    min-height: min(100svh, 960px);
    padding-top: 5rem;
  }

  .hero__visual {
    position: absolute;
    inset: 0 0 0 auto;
    width: 74%;
    height: auto;
    mask-image:
      linear-gradient(to right, transparent, rgb(0 0 0 / 0.35) 22%, #000 48%),
      linear-gradient(to bottom, #000 78%, transparent);
    mask-composite: intersect;
  }

  .hero__image {
    object-position: 72% 50%;
  }

  .hero__body {
    margin-top: 0;
    padding-block: 4rem;
  }

  .hero__card {
    position: absolute;
    right: 2rem;
    bottom: 1rem;
    width: 19rem;
    margin-top: 0;
  }
}
</style>
