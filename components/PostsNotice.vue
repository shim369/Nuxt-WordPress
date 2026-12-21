<template>
  <p class="rounded-2xl border border-teal-deep/10 bg-white/70 p-8 text-sm text-ink-muted">
    {{ failed ? '記事を読み込めませんでした。時間をおいて再度お試しください。' : '記事はまだありません。' }}
  </p>
</template>

<script setup lang="ts">
defineProps<{ failed: boolean }>()
</script>
