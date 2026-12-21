// v-reveal / v-reveal="0.2" : 画面に入ったらフェードインする（値は遅延秒数）
export default defineNuxtPlugin((nuxtApp) => {
  let observer: IntersectionObserver | undefined

  if (import.meta.client) {
    observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue
        entry.target.classList.add('is-visible')
        observer?.unobserve(entry.target)
      }
    }, { threshold: 0.12 })
  }

  nuxtApp.vueApp.directive<HTMLElement, number | undefined>('reveal', {
    getSSRProps: ({ value }) => ({
      class: 'reveal',
      style: value ? `--reveal-delay:${value}s` : undefined,
    }),
    beforeMount(el, { value }) {
      el.classList.add('reveal')
      if (value) el.style.setProperty('--reveal-delay', `${value}s`)
    },
    mounted: el => observer?.observe(el),
    unmounted: el => observer?.unobserve(el),
  })
})
