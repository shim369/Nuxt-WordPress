<template>
  <nav aria-label="メインナビゲーション" @keydown.esc="isOpen = false">
    <div class="container-page flex h-16 items-center justify-between md:h-20">
      <BrandLogo />

      <ul class="label hidden items-center gap-8 text-ink-muted md:flex">
        <li v-for="link in links" :key="link.to">
          <NuxtLink
            :to="link.to"
            class="border-b pb-0.5 transition-colors hover:text-teal-deep"
            :class="isActive(link.to) ? 'border-teal-deep text-teal-deep' : 'border-transparent'"
          >
            {{ link.label }}
          </NuxtLink>
        </li>
      </ul>

      <button
        type="button"
        class="-mr-2 rounded-lg p-2 text-teal-deep transition-colors hover:bg-paper-dark md:hidden"
        aria-controls="mobile-menu"
        :aria-expanded="isOpen"
        :aria-label="isOpen ? 'メニューを閉じる' : 'メニューを開く'"
        @click="isOpen = !isOpen"
      >
        <svg class="h-6 w-6" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" viewBox="0 0 24 24" aria-hidden="true">
          <path :d="isOpen ? 'M6 6l12 12M18 6L6 18' : 'M4 6h16M4 12h16M4 18h10'" />
        </svg>
      </button>
    </div>

    <ul v-show="isOpen" id="mobile-menu" class="label border-t border-teal-deep/10 bg-paper px-5 py-2 text-ink-muted md:hidden">
      <li v-for="link in links" :key="link.to">
        <NuxtLink
          :to="link.to"
          class="block py-3"
          :class="{ 'text-teal-deep': isActive(link.to) }"
          @click="isOpen = false"
        >
          {{ link.label }}
        </NuxtLink>
      </li>
    </ul>
  </nav>
</template>

<script setup lang="ts">
const links = [
  { label: 'Home', to: '/' },
  { label: 'Articles', to: '/posts' },
  { label: 'Showcase', to: '/#showcase' },
  { label: 'Contact', to: '#contact' },
]

const route = useRoute()
const isOpen = ref(false)

const isActive = (to: string) =>
  to === '/' ? route.path === '/' : route.path.startsWith(to)
</script>
