<template>
  <main class="relative z-20">
    <HomeHero :latest="posts?.[0]" />
  </main>
</template>

<script setup lang="ts">
const { data: posts } = await usePosts(5)
</script>
