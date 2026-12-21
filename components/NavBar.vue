<template>
  <nav class="site-nav" aria-label="メインナビゲーション" @keydown.esc="isOpen = false">
    <div class="site-nav__inner editorial-wrap">
      <BrandLogo />

      <ul class="site-nav__links">
        <li v-for="link in links" :key="link.to">
          <NuxtLink
            :to="link.to"
            :class="{ 'is-active': isActive(link.to) }"
          >
            {{ link.label }}
          </NuxtLink>
        </li>
      </ul>

      <NuxtLink to="/#contact" class="site-nav__cta">Get in touch <span aria-hidden="true">↗</span></NuxtLink>

      <button
        type="button"
        class="site-nav__toggle"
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

    <ul v-show="isOpen" id="mobile-menu" class="site-nav__mobile">
      <li v-for="link in links" :key="link.to">
        <NuxtLink
          :to="link.to"
          :class="{ 'is-active': isActive(link.to) }"
          @click="isOpen = false"
        >
          {{ link.label }}
        </NuxtLink>
      </li>
      <li><NuxtLink to="/#contact" @click="isOpen = false">Get in touch ↗</NuxtLink></li>
    </ul>
  </nav>
</template>

<script setup lang="ts">
const links = [
  { label: 'Home', to: '/' },
  { label: 'Articles', to: '/posts' },
  { label: 'Showcase', to: '/#showcase' },
]

const route = useRoute()
const isOpen = ref(false)

const isActive = (to: string) =>
  to === '/' ? route.path === '/' : route.path.startsWith(to)
</script>

<style scoped>
.site-nav {
  height: 100%;
  font-family: 'DM Sans', Arial, sans-serif;
}

.site-nav__inner {
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.site-nav__links {
  display: flex;
  align-items: center;
  gap: 34px;
  margin: 0 0 0 auto;
  padding: 0;
  list-style: none;
  color: #526159;
  font-size: 11px;
  letter-spacing: 0.1em;
  text-transform: uppercase;
}

.site-nav__links a,
.site-nav__mobile a {
  position: relative;
  padding: 8px 0;
  color: inherit;
  text-decoration: none;
}

.site-nav__links a::after {
  position: absolute;
  right: 0;
  bottom: 0;
  left: 0;
  height: 1px;
  background: #244c42;
  content: '';
  transform: scaleX(0);
  transform-origin: left;
  transition: transform 180ms ease;
}

.site-nav__links a:hover::after,
.site-nav__links a.is-active::after {
  transform: scaleX(1);
}

.site-nav__cta {
  min-width: 154px;
  margin-left: 46px;
  padding: 13px 17px;
  border: 1px solid #aebbb0;
  border-radius: 2px;
  color: #244c42;
  font-size: 10px;
  letter-spacing: 0.12em;
  text-align: center;
  text-decoration: none;
  text-transform: uppercase;
  transition: background 180ms ease, border-color 180ms ease;
}

.site-nav__cta span {
  margin-left: 8px;
}

.site-nav__cta:hover {
  border-color: #244c42;
  background: rgba(255, 255, 255, 0.45);
}

.site-nav__toggle,
.site-nav__mobile {
  display: none;
}

@media (max-width: 900px) {
  .site-nav__links,
  .site-nav__cta {
    display: none;
  }

  .site-nav__toggle {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 42px;
    height: 42px;
    padding: 0;
    border: 1px solid #d9ddd4;
    border-radius: 2px;
    background: transparent;
    color: #244c42;
    cursor: pointer;
  }

  .site-nav__mobile {
    position: absolute;
    top: 100%;
    right: 0;
    left: 0;
    display: flex;
    flex-direction: column;
    gap: 14px;
    margin: 0;
    padding: 20px max(24px, calc((100% - 1200px) / 2));
    border-bottom: 1px solid #d9ddd4;
    background: #f4f1e9;
    color: #526159;
    font-size: 11px;
    letter-spacing: 0.1em;
    list-style: none;
    text-transform: uppercase;
  }

  .site-nav__mobile .is-active {
    color: #244c42;
  }
}
</style>
