<template>
  <nav aria-label="ページ内セクション" class="glass-card fixed right-4 top-1/2 z-40 hidden -translate-y-1/2 flex-col items-center rounded-full px-1 py-3 md:flex">
    <a
      v-for="section in sections"
      :key="section.id"
      :href="`#${section.id}`"
      :aria-label="section.label"
      :aria-current="activeId === section.id ? 'true' : undefined"
      class="group px-2 py-1.5"
    >
      <span
        class="block w-2 rounded-full transition-all duration-300 ease-editorial"
        :class="activeId === section.id ? 'h-6 bg-teal-deep' : 'h-2 bg-teal-deep/30 group-hover:bg-teal-deep/60'"
      />
    </a>
    <span class="mt-2 text-[10px] font-medium tabular-nums text-ink-muted" aria-hidden="true">{{ percent }}%</span>
  </nav>
</template>

<script setup lang="ts">
const props = defineProps<{ sections: { id: string, label: string }[] }>()

const activeId = ref(props.sections[0]?.id ?? '')
const percent = ref(0)

const update = () => {
  const max = document.documentElement.scrollHeight - window.innerHeight
  percent.value = max > 0 ? Math.min(100, Math.round((window.scrollY / max) * 100)) : 0

  // 最下部では短い最終セクション（フッター）が基準線に届かないため明示的に選択する
  const reached = props.sections.filter(({ id }) => {
    const el = document.getElementById(id)
    return el && el.getBoundingClientRect().top <= window.innerHeight * 0.4
  })
  const current = percent.value === 100 ? props.sections.at(-1) : reached.at(-1)
  activeId.value = (current ?? props.sections[0])?.id ?? ''
}

onMounted(() => {
  update()
  window.addEventListener('scroll', update, { passive: true })
})
onBeforeUnmount(() => window.removeEventListener('scroll', update))
</script>
