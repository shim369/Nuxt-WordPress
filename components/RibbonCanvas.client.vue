<template>
  <canvas ref="canvas" class="pointer-events-none fixed inset-0 z-10 hidden h-screen w-screen lg:block" aria-hidden="true" />
</template>

<script setup lang="ts">
const canvas = ref<HTMLCanvasElement | null>(null)
let dispose: (() => void) | undefined
let unmounted = false

onMounted(async () => {
  // リボンは画面左端に置くため、狭い画面では読み込みごと省略する
  if (!window.matchMedia('(min-width: 1024px) and (prefers-reduced-motion: no-preference)').matches) return

  const THREE = await import('three')
  if (unmounted || !canvas.value) return

  let renderer: InstanceType<typeof THREE.WebGLRenderer>
  try {
    renderer = new THREE.WebGLRenderer({ canvas: canvas.value, alpha: true, antialias: true })
  }
  catch {
    return // WebGL 非対応環境では装飾なしで表示する
  }
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))

  const scene = new THREE.Scene()
  const camera = new THREE.PerspectiveCamera(45, 1, 0.1, 100)
  camera.position.z = 12

  scene.add(new THREE.AmbientLight(0xffffff, 2.2))
  const mint = new THREE.DirectionalLight(0x7fd8be, 3.2)
  mint.position.set(5, 5, 6)
  const violet = new THREE.DirectionalLight(0xc299fc, 3)
  violet.position.set(-6, -2, 5)
  scene.add(mint, violet)

  const curve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(-8.5, 6.5, -2),
    new THREE.Vector3(-5.8, 3.0, 0.5),
    new THREE.Vector3(-7.4, -0.5, 1.2),
    new THREE.Vector3(-4.8, -3.5, 0.2),
    new THREE.Vector3(-7.8, -7.0, -1.5),
  ])
  const geometry = new THREE.TubeGeometry(curve, 90, 0.42, 24, false)
  const material = new THREE.MeshPhysicalMaterial({
    color: 0xdbeafe,
    metalness: 0.25,
    roughness: 0.18,
    clearcoat: 1,
    clearcoatRoughness: 0.1,
    transparent: true,
    opacity: 0.6,
  })
  const ribbon = new THREE.Mesh(geometry, material)
  scene.add(ribbon)

  const mouse = { x: 0, y: 0 }
  const onMouseMove = (e: MouseEvent) => {
    mouse.x = (e.clientX / window.innerWidth) * 2 - 1
    mouse.y = 1 - (e.clientY / window.innerHeight) * 2
  }
  const onResize = () => {
    camera.aspect = window.innerWidth / window.innerHeight
    camera.updateProjectionMatrix()
    renderer.setSize(window.innerWidth, window.innerHeight, false)
  }
  onResize()
  window.addEventListener('mousemove', onMouseMove, { passive: true })
  window.addEventListener('resize', onResize)

  renderer.setAnimationLoop((time) => {
    const t = time / 1000
    const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight)
    const progress = window.scrollY / max
    ribbon.rotation.y = Math.sin(t * 0.45) * 0.18 + mouse.x * 0.25 + progress * 0.9
    ribbon.rotation.x = Math.cos(t * 0.35) * 0.1 + mouse.y * 0.15
    ribbon.position.y = Math.sin(t * 0.6) * 0.25 - (progress - 0.5) * 1.8
    renderer.render(scene, camera)
  })

  dispose = () => {
    window.removeEventListener('mousemove', onMouseMove)
    window.removeEventListener('resize', onResize)
    renderer.setAnimationLoop(null)
    geometry.dispose()
    material.dispose()
    renderer.dispose()
  }
})

onBeforeUnmount(() => {
  unmounted = true
  dispose?.()
})
</script>
