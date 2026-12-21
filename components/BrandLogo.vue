<template>
  <NuxtLink to="/" class="brand group" aria-label="SW Nuxt WordPress Journal ホーム">
    <span class="brand-mark">SW.</span>
    <span class="brand-rule" aria-hidden="true" />
    <span class="brand-sub">Nuxt × WordPress<br>Journal</span>
  </NuxtLink>
</template>

<style scoped>
.brand {
  display: flex;
  align-items: center;
  gap: 16px;
  color: #244c42;
  text-decoration: none;
}

.brand-mark {
  font: 600 34px/1 'Playfair Display', Georgia, serif;
  letter-spacing: -0.08em;
  transition: opacity 180ms ease;
}

.brand:hover .brand-mark {
  opacity: 0.75;
}

.brand-rule {
  width: 1px;
  height: 38px;
  background: #b9c2b7;
}

.brand-sub {
  color: #69736c;
  font: 500 11px/1.65 'DM Sans', Arial, sans-serif;
  letter-spacing: 0.15em;
  text-transform: uppercase;
}

@media (max-width: 767px) {
  .brand {
    gap: 11px;
  }

  .brand-mark {
    font-size: 29px;
  }

  .brand-rule {
    height: 30px;
  }

  .brand-sub {
    font-size: 9px;
  }
}
</style>
