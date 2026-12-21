<template>
  <footer id="contact" class="container-page relative z-20 py-16">
    <div class="grid gap-10 border-b border-teal-deep/10 pb-12 md:grid-cols-4">
      <div class="md:col-span-2">
        <p class="mb-3 font-serif text-2xl font-bold text-teal-deep">SW | Nuxt-WordPress</p>
        <p class="max-w-sm text-sm leading-relaxed text-ink-muted">
          Built with love for modern web craft. Open-source architecture for headless WordPress powered by Nuxt 3.
        </p>
      </div>
      <div>
        <h2 class="label mb-4 text-teal-deep">Navigation</h2>
        <ul class="space-y-2.5 text-sm text-ink-muted">
          <li><NuxtLink to="/" class="transition-colors hover:text-teal-deep">Home</NuxtLink></li>
          <li><NuxtLink to="/posts" class="transition-colors hover:text-teal-deep">Articles</NuxtLink></li>
          <li><NuxtLink to="/#showcase" class="transition-colors hover:text-teal-deep">Showcase</NuxtLink></li>
        </ul>
      </div>
      <div>
        <h2 class="label mb-4 text-teal-deep">Connect</h2>
        <ul class="space-y-2.5 text-sm text-ink-muted">
          <li>
            <a href="https://github.com/shim369/Nuxt-WordPress" target="_blank" rel="noopener noreferrer" class="transition-colors hover:text-teal-deep">GitHub Repository</a>
          </li>
        </ul>
      </div>
    </div>
    <p class="pt-8 text-xs text-ink-muted">© 2026 SW | Nuxt-WordPress. All rights reserved.</p>
  </footer>
</template>
