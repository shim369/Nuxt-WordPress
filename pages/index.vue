<template>
  <main class="relative z-20">
    <HomeHero :latest="posts?.[0]">
    </HomeHero>
    <HomeArticles :posts="posts" :failed="!!error" />
    <HomeShowcase />
    <ContactBand />
  </main>
</template>
<script setup lang="ts">
const { data: posts, error } = await usePosts(5)
</script>
