// root 内の [data-parallax="速度"] をスクロール量に応じて縦に動かす
export const useParallax = (root: Ref<HTMLElement | null>) => {
  let frame = 0
  let current = 0
  let layers: { el: HTMLElement, speed: number }[] = []

  const tick = () => {
    current += (window.scrollY - current) * 0.12
    const settled = Math.abs(window.scrollY - current) < 0.5
    if (settled) current = window.scrollY
    for (const { el, speed } of layers) {
      const desktopOnly = el.hasAttribute('data-parallax-desktop-only')
      const offset = desktopOnly && window.innerWidth < 1024 ? 0 : current * speed
      el.style.transform = `translate3d(0, ${offset}px, 0)`
    }
    frame = settled ? 0 : requestAnimationFrame(tick)
  }

  const onScroll = () => {
    if (!frame) frame = requestAnimationFrame(tick)
  }

  onMounted(() => {
    if (!root.value || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    layers = [...root.value.querySelectorAll<HTMLElement>('[data-parallax]')]
      .map(el => ({ el, speed: Number(el.dataset.parallax) }))
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll, { passive: true })
    onScroll()
  })

  onBeforeUnmount(() => {
    window.removeEventListener('scroll', onScroll)
    window.removeEventListener('resize', onScroll)
    cancelAnimationFrame(frame)
  })
}
