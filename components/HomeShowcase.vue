<template>
  <section id="showcase" class="border-y border-teal-deep/5 bg-paper-dark/60 py-20">
    <div class="container-page">
      <div v-reveal class="mb-10">
        <h2 class="heading">Featured Showcase</h2>
        <p class="mt-2 text-sm text-ink-muted">Selected interactive builds powered by Nuxt &amp; WordPress.</p>
      </div>

      <ul class="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        <li
          v-for="(item, i) in items"
          :key="item.title"
          v-reveal="i * 0.1"
          class="group overflow-hidden rounded-2xl bg-[#182228] text-white shadow-lg"
        >
          <div class="flex h-44 items-center justify-center bg-gradient-to-br" :class="item.background" aria-hidden="true">
            <div class="flex items-center justify-center transition duration-500" :class="item.shape">{{ item.text }}</div>
          </div>
          <div class="p-4">
            <h3 class="mb-1 text-sm font-semibold">{{ item.title }}</h3>
            <p class="text-xs text-slate-300">{{ item.description }}</p>
          </div>
        </li>
      </ul>
    </div>
  </section>
</template>

<script setup lang="ts">
const items = [
  {
    title: 'Nuxt Headless Starter',
    description: 'WPGraphQL + Tailwind Boilerplate',
    background: 'from-[#2b325c] via-[#1c2331] to-[#12161d]',
    shape: 'h-16 w-24 rounded-lg border border-white/20 bg-white/10 shadow-xl group-hover:-rotate-2 group-hover:scale-110',
  },
  {
    title: 'Parallax Story Engine',
    description: 'Interactive Long-form Reader',
    background: 'from-teal-deep via-[#182b30] to-[#0f171a]',
    shape: 'h-20 w-20 rounded-full border-2 border-dashed border-emerald-300/50 group-hover:rotate-45',
  },
  {
    title: 'Block Editor Renderer',
    description: 'Gutenberg to Vue Components',
    background: 'from-[#3d2e5c] via-[#1f2238] to-[#11131e]',
    shape: 'font-serif text-3xl font-bold text-white/30 group-hover:text-white/70',
    text: 'WP',
  },
  {
    title: 'Editorial UI Kit',
    description: 'Typography & Motion Tokens',
    background: 'from-[#e7d8c9] via-[#cbb5a2] to-[#9b8472]',
    shape: 'h-20 w-28 rounded-md bg-white/85 shadow-lg group-hover:-translate-y-1',
  },
]
</script>
