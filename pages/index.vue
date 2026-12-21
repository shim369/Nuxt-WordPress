<template>
  <main class="relative z-20">
    <HomeHero :latest="posts?.[0]" />
    <HomeArticles :posts="posts" :failed="!!error" />
  </main>
</template>

<script setup lang="ts">
const { data: posts, error } = await usePosts(5)
</script>
