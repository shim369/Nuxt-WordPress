<template>
  <footer class="site-footer">
    <div class="editorial-wrap">
      <div class="footer-top">
        <NuxtLink to="/" class="footer-brand">SW. <span>Digital Journal</span></NuxtLink>
        <nav class="footer-links" aria-label="フッターナビゲーション">
          <NuxtLink to="/">Home</NuxtLink>
          <NuxtLink to="/posts">Articles</NuxtLink>
          <NuxtLink to="/#showcase">Showcase</NuxtLink>
          <a href="https://github.com/shim369/Nuxt-WordPress" target="_blank" rel="noopener noreferrer">GitHub ↗</a>
        </nav>
      </div>
      <div class="footer-bottom">
        <span>© 2026 SW. All rights reserved.</span>
        <span>Designed with clarity, warmth &amp; intention.</span>
      </div>
    </div>
  </footer>
</template>

<style scoped>
.site-footer {
  padding: 42px 0 30px;
  background: #f4f1e9;
  color: #69736c;
  font-family: 'DM Sans', Arial, sans-serif;
}

.footer-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 28px;
  padding-bottom: 30px;
  border-bottom: 1px solid #d9ddd4;
}

.footer-brand {
  color: #244c42;
  font: 500 25px 'Playfair Display', Georgia, serif;
  text-decoration: none;
}

.footer-brand span {
  font: 500 10px 'DM Sans', Arial, sans-serif;
  letter-spacing: 0.16em;
  text-transform: uppercase;
}

.footer-links {
  display: flex;
  flex-wrap: wrap;
  gap: 25px;
  font-size: 10px;
  letter-spacing: 0.1em;
  text-transform: uppercase;
}

.footer-links a {
  color: inherit;
  text-decoration: none;
  transition: color 160ms ease;
}

.footer-links a:hover {
  color: #244c42;
}

.footer-bottom {
  display: flex;
  justify-content: space-between;
  gap: 20px;
  padding-top: 18px;
  color: #89938b;
  font-size: 9px;
  letter-spacing: 0.08em;
}

@media (max-width: 650px) {
  .footer-top,
  .footer-bottom {
    align-items: flex-start;
    flex-direction: column;
    gap: 20px;
  }

  .footer-links {
    gap: 17px;
  }
}
</style>
