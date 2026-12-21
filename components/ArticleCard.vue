<template>
  <article class="article-card group relative flex flex-col">
    <div
      v-if="post.thumbnail_url || featured"
      class="overflow-hidden bg-gradient-to-br from-[#bce3d2] via-[#8fd1ba] to-teal-deep"
      :class="featured ? 'h-56 sm:h-72' : 'aspect-[16/9]'"
    >
      <img
        v-if="post.thumbnail_url"
        :src="post.thumbnail_url"
        alt=""
        loading="lazy"
        class="h-full w-full object-cover transition-transform duration-700 ease-editorial group-hover:scale-105"
      >
      <div v-else class="flex h-full items-center justify-center">
        <svg class="h-28 w-28 transition-transform duration-500 group-hover:scale-110" viewBox="0 0 100 100" aria-hidden="true">
          <path d="M50 82L12 18h20l18 32 18-32h20L50 82z" fill="#1f4e52" />
          <path d="M50 56L28 18h14l8 14 8-14h14L50 56z" fill="#f9f7f2" />
        </svg>
      </div>
    </div>

    <div class="flex flex-1 flex-col" :class="featured ? 'p-6 sm:p-8' : 'p-6'">
      <h3 class="mb-3 font-serif font-bold leading-snug text-teal-deep" :class="featured ? 'text-2xl' : 'text-lg'">
        <!-- after でカード全体をクリック可能にする -->
        <NuxtLink :to="`/posts/${post.id}`" class="after:absolute after:inset-0">{{ toPlainText(post.title.rendered) }}</NuxtLink>
      </h3>
      <p
        v-if="excerpt"
        class="mb-5 leading-relaxed text-ink-muted"
        :class="featured ? 'line-clamp-4 text-sm' : 'line-clamp-3 text-xs'"
      >
        {{ excerpt }}
      </p>
      <div class="mt-auto flex items-center justify-between border-t border-teal-deep/10 pt-4 text-xs text-ink-muted">
        <time :datetime="post.date">{{ formatDate(post.date) }}</time>
        <span class="font-semibold text-teal-deep" aria-hidden="true">Read →</span>
      </div>
    </div>
  </article>
</template>

<script setup lang="ts">
import type { Wpdata } from '@/types/wpdata'

const props = defineProps<{ post: Wpdata, featured?: boolean }>()

const excerpt = computed(() => toPlainText(props.post.excerpt?.rendered))
</script>
