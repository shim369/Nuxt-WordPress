<template>
  <section id="articles" class="container-page py-20 md:py-28">
    <div v-reveal class="mb-12 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
      <div>
        <h2 class="heading mb-2">Articles</h2>
        <p class="text-sm text-ink-muted">Guides, architecture patterns, and deep dives into Nuxt 3 + WordPress.</p>
      </div>
      <NuxtLink to="/posts" class="label text-teal-deep underline-offset-4 hover:underline">記事一覧へ →</NuxtLink>
    </div>

    <div v-if="featured" class="grid gap-6 md:grid-cols-2 lg:gap-8">
      <ArticleCard v-reveal="0.1" :post="featured" featured />
      <div v-if="rest.length" class="grid gap-6 sm:grid-cols-2 md:grid-cols-1 lg:grid-cols-2">
        <ArticleCard
          v-for="(post, i) in rest"
          :key="post.id"
          v-reveal="0.2 + i * 0.08"
          :post="post"
        />
      </div>
    </div>
    <PostsNotice v-else :failed="failed" />
  </section>
</template>

<script setup lang="ts">
import type { Wpdata } from '@/types/wpdata'

const props = defineProps<{ posts?: Wpdata[] | null, failed: boolean }>()

const featured = computed(() => props.posts?.[0])
const rest = computed(() => props.posts?.slice(1) ?? [])
</script>
