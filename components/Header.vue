<template>
  <header class="site-header fixed inset-x-0 top-0 z-50">
    <NavBar />
  </header>
</template>

<style scoped>
.site-header {
  height: 82px;
  border-bottom: 1px solid rgba(36, 76, 66, 0.13);
  background: rgba(249, 247, 242, 0.94);
  backdrop-filter: blur(12px);
}

@media (max-width: 767px) {
  .site-header {
    height: 70px;
  }
}
</style>
