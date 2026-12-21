<template>
  <div>
  <RibbonCanvas />
  <main class="relative z-20">
    <ScrollProgress :sections="sections" />
    <HomeHero :latest="posts?.[0]">
      <template #actions>
        <MotionGuide />
      </template>
    </HomeHero>
    <HomeArticles :posts="posts" :failed="!!error" />
    <HomeShowcase />
  </main>
  </div>
</template>

<script setup lang="ts">
const sections = [
  { id: 'home', label: 'Home' },
  { id: 'articles', label: 'Articles' },
  { id: 'showcase', label: 'Showcase' },
  { id: 'contact', label: 'Contact' },
]

const { data: posts, error } = await usePosts(5)
</script>
