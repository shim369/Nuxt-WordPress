<template>
  <button
    type="button"
    class="label rounded-full border border-teal-deep/25 bg-paper/60 px-6 py-4 text-teal-deep transition duration-300 hover:bg-white"
    @click="dialog?.showModal()"
  >
    Motion Guide
  </button>

  <Teleport to="body">
    <dialog
      ref="dialog"
      aria-labelledby="motion-guide-title"
      class="w-[calc(100%-2rem)] max-w-md rounded-2xl border border-white bg-paper p-0 text-ink shadow-2xl backdrop:bg-teal-deep/30 backdrop:backdrop-blur-sm"
      @click.self="dialog?.close()"
    >
      <div class="p-6 sm:p-8">
        <div class="mb-4 flex items-center justify-between">
          <h2 id="motion-guide-title" class="font-serif text-2xl font-bold text-teal-deep">Motion Architecture</h2>
          <button type="button" class="-mr-2 px-2 text-2xl leading-none text-ink-muted hover:text-teal-deep" aria-label="閉じる" @click="dialog?.close()">&times;</button>
        </div>
        <dl class="space-y-4 text-sm leading-relaxed text-ink-muted">
          <div v-for="item in items" :key="item.term">
            <dt class="font-semibold text-teal-deep">{{ item.term }}</dt>
            <dd>{{ item.description }}</dd>
          </div>
        </dl>
      </div>
    </dialog>
  </Teleport>
</template>

<script setup lang="ts">
const dialog = ref<HTMLDialogElement | null>(null)

const items = [
  { term: 'Three.js WebGL Ribbon', description: 'スクロール量とマウス位置に連動する立体オーロラリボンを背面レイヤーに配置（PC幅のみ）。' },
  { term: 'Multi-Layer Parallax', description: 'ヒーロー内の写真とグラスカードが異なる速度で移動。' },
  { term: 'Scroll Progress', description: '右側のドットインジケーターが現在の閲覧セクションを追従。' },
]
</script>
