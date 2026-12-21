<template>
  <main class="container-page relative z-20 min-h-screen pb-20 pt-32 md:pt-40">
    <article v-if="post" class="mx-auto max-w-3xl">
      <NuxtLink to="/posts" class="label text-teal-deep underline-offset-4 hover:underline">← 記事一覧へ</NuxtLink>
      <h1 class="mb-4 mt-8 font-serif text-3xl font-bold leading-tight text-teal-deep sm:text-5xl sm:leading-tight">{{ title }}</h1>
      <time :datetime="post.date" class="text-sm text-ink-muted">{{ formatDate(post.date) }}</time>
      <img v-if="post.thumbnail_url" :src="post.thumbnail_url" alt="" class="mt-10 h-auto w-full rounded-2xl shadow-lg shadow-teal-deep/10">
      <div class="entry-content mt-10" v-html="post.content.rendered" />
    </article>
    <PostsNotice v-else failed />
  </main>
</template>

<script setup lang="ts">
const { data: post, error } = await usePost(Number(useRoute().params.id))

if (error.value?.statusCode === 404) {
  throw createError({ statusCode: 404, statusMessage: 'Post not found', fatal: true })
}

const title = computed(() => toPlainText(post.value?.title.rendered))
useHead({ title: () => `${title.value || 'Article'} | SW Nuxt-WordPress` })
</script>
