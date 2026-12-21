<template>
  <main class="container-page relative z-20 min-h-screen pb-20 pt-32 md:pt-40">
    <h1 class="heading mb-2 sm:text-5xl">Articles</h1>
    <p class="mb-12 text-sm text-ink-muted">ブログ記事一覧</p>

    <div v-if="posts?.length" class="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
      <ArticleCard v-for="(post, i) in posts" :key="post.id" v-reveal="(i % 3) * 0.1" :post="post" />
    </div>
    <PostsNotice v-else :failed="!!error" />
  </main>
</template>

<script setup lang="ts">
useHead({ title: 'Articles | SW Nuxt-WordPress' })

const { data: posts, error } = await usePosts(10)
</script>
