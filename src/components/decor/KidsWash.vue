<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { useSettings } from '../../composables/useSettings'
import wash from '../../assets/hero-stain.png'

type Blob = {
  x: number
  y: number
  rx: number
  ry: number
}

type CloudSpec = {
  hx: number
  hy: number
  alpha: number
  blobs: Blob[]
}

type Cloud = CloudSpec & {
  sprite: HTMLCanvasElement
  x: number
  y: number
  phase: number
}

const CLOUD_SPECS: CloudSpec[] = [
  {
    hx: 0.36,
    hy: 0.28,
    alpha: 0.92,
    blobs: [
      { x: 0.34, y: 0.26, rx: 0.3, ry: 0.22 },
      { x: 0.46, y: 0.34, rx: 0.2, ry: 0.16 },
      { x: 0.24, y: 0.32, rx: 0.16, ry: 0.14 },
    ],
  },
  {
    hx: 0.66,
    hy: 0.3,
    alpha: 0.9,
    blobs: [
      { x: 0.66, y: 0.28, rx: 0.28, ry: 0.22 },
      { x: 0.54, y: 0.36, rx: 0.18, ry: 0.15 },
      { x: 0.76, y: 0.34, rx: 0.14, ry: 0.13 },
    ],
  },
  {
    hx: 0.5,
    hy: 0.46,
    alpha: 0.94,
    blobs: [
      { x: 0.5, y: 0.46, rx: 0.32, ry: 0.24 },
      { x: 0.38, y: 0.5, rx: 0.18, ry: 0.16 },
      { x: 0.62, y: 0.42, rx: 0.18, ry: 0.15 },
    ],
  },
  {
    hx: 0.32,
    hy: 0.62,
    alpha: 0.9,
    blobs: [
      { x: 0.32, y: 0.62, rx: 0.28, ry: 0.22 },
      { x: 0.44, y: 0.56, rx: 0.18, ry: 0.14 },
      { x: 0.22, y: 0.68, rx: 0.14, ry: 0.13 },
    ],
  },
  {
    hx: 0.68,
    hy: 0.64,
    alpha: 0.9,
    blobs: [
      { x: 0.68, y: 0.64, rx: 0.28, ry: 0.22 },
      { x: 0.56, y: 0.58, rx: 0.18, ry: 0.14 },
      { x: 0.78, y: 0.7, rx: 0.14, ry: 0.12 },
    ],
  },
  {
    hx: 0.5,
    hy: 0.78,
    alpha: 0.86,
    blobs: [
      { x: 0.5, y: 0.78, rx: 0.3, ry: 0.18 },
      { x: 0.38, y: 0.74, rx: 0.16, ry: 0.13 },
      { x: 0.62, y: 0.82, rx: 0.16, ry: 0.12 },
    ],
  },
]

const { animations } = useSettings()
const root = ref<HTMLElement | null>(null)
const canvas = ref<HTMLCanvasElement | null>(null)
const ready = ref(false)

let clouds: Cloud[] = []
let image: HTMLImageElement | null = null
let source: HTMLCanvasElement | null = null
let frame = 0
let running = false
let width = 0
let height = 0
let observer: ResizeObserver | null = null
let classObserver: MutationObserver | null = null

function canAnimate() {
  return (
    animations.value &&
    !document.documentElement.classList.contains('intro-pending') &&
    !document.documentElement.classList.contains('anim-off') &&
    !document.hidden
  )
}

function makeCloud(img: HTMLImageElement, w: number, h: number, spec: CloudSpec) {
  const sprite = document.createElement('canvas')
  sprite.width = w
  sprite.height = h
  const ctx = sprite.getContext('2d')
  if (!ctx) return sprite
  ctx.drawImage(img, 0, 0, w, h)

  const mask = document.createElement('canvas')
  mask.width = w
  mask.height = h
  const ink = mask.getContext('2d')
  if (!ink) return sprite

  for (const blob of spec.blobs) {
    const cx = blob.x * w
    const cy = blob.y * h
    const rx = blob.rx * w
    const ry = blob.ry * h
    const reach = Math.max(rx, ry)
    const glow = ink.createRadialGradient(cx, cy, reach * 0.08, cx, cy, reach)
    glow.addColorStop(0, 'rgba(255,255,255,1)')
    glow.addColorStop(0.48, 'rgba(255,255,255,0.78)')
    glow.addColorStop(1, 'rgba(255,255,255,0)')
    ink.save()
    ink.translate(cx, cy)
    ink.scale(rx / reach, ry / reach)
    ink.translate(-cx, -cy)
    ink.fillStyle = glow
    ink.beginPath()
    ink.arc(cx, cy, reach, 0, Math.PI * 2)
    ink.fill()
    ink.restore()
  }

  ctx.globalCompositeOperation = 'destination-in'
  ctx.drawImage(mask, 0, 0)
  return sprite
}

function resize() {
  const host = root.value
  const surface = canvas.value
  if (!host || !surface || !image) return

  const rect = host.getBoundingClientRect()
  width = Math.max(1, Math.round(rect.width))
  height = Math.max(1, Math.round(rect.height))
  const dpr = Math.min(window.devicePixelRatio || 1, 2)
  surface.width = Math.round(width * dpr)
  surface.height = Math.round(height * dpr)
  surface.style.width = `${width}px`
  surface.style.height = `${height}px`
  const ctx = surface.getContext('2d')
  if (!ctx) return
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
  source = document.createElement('canvas')
  source.width = width
  source.height = height
  source.getContext('2d')?.drawImage(image, 0, 0, width, height)
  clouds = CLOUD_SPECS.map((spec, index) => ({
    ...spec,
    sprite: makeCloud(image as HTMLImageElement, width, height, spec),
    x: spec.hx * width,
    y: spec.hy * height,
    phase: index * 0.9,
  }))
  paint(performance.now(), false)
  ready.value = true
}

function warp(ctx: CanvasRenderingContext2D, t: number) {
  if (!source) return
  const step = 7
  for (let y = 0; y < height; y += step) {
    for (let x = 0; x < width; x += step) {
      const ox = Math.sin(y * 0.014 + t * 0.28) * 2.6 + Math.sin(x * 0.01 - t * 0.2) * 1.3
      const oy = Math.cos(x * 0.013 + t * 0.24) * 2.1 + Math.sin(y * 0.011 + t * 0.22) * 1.1
      ctx.drawImage(source, x + ox, y + oy, step + 1.6, step + 1.6, x, y, step + 1.6, step + 1.6)
    }
  }
}

function paint(now: number, moving: boolean) {
  const surface = canvas.value
  const ctx = surface?.getContext('2d')
  if (!ctx || !image) return

  ctx.clearRect(0, 0, width, height)
  if (!moving) {
    ctx.drawImage(image, 0, 0, width, height)
    return
  }

  const t = now * 0.001
  ctx.save()
  ctx.globalAlpha = 0.9
  warp(ctx, t)
  ctx.restore()

  for (const cloud of clouds) {
    const homeX = cloud.hx * width
    const homeY = cloud.hy * height
    const flowX = Math.sin(t * 0.3 + cloud.phase) * 3.4 + Math.sin(t * 0.18 + cloud.phase * 1.3) * 1.4
    const flowY = Math.cos(t * 0.26 + cloud.phase) * 2.8 + Math.sin(t * 0.2 + cloud.phase * 1.1) * 1.2
    cloud.x += (homeX + flowX - cloud.x) * 0.035
    cloud.y += (homeY + flowY - cloud.y) * 0.035

    ctx.save()
    ctx.globalAlpha = cloud.alpha * 0.28
    ctx.translate(cloud.x, cloud.y)
    ctx.drawImage(cloud.sprite, -homeX, -homeY)
    ctx.restore()
  }
}

function tick(now: number) {
  if (!running) return
  paint(now, canAnimate())
  frame = requestAnimationFrame(tick)
}

function start() {
  if (running) return
  running = true
  frame = requestAnimationFrame(tick)
}

function stop() {
  running = false
  cancelAnimationFrame(frame)
  paint(performance.now(), false)
}

function sync() {
  if (canAnimate()) start()
  else stop()
}

onMounted(() => {
  const img = new Image()
  img.src = wash
  img.onload = () => {
    image = img
    resize()
    observer = new ResizeObserver(() => resize())
    if (root.value) observer.observe(root.value)
    classObserver = new MutationObserver(() => sync())
    classObserver.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] })
    sync()
  }
  document.addEventListener('visibilitychange', sync)
})

watch(animations, () => sync())

onBeforeUnmount(() => {
  stop()
  observer?.disconnect()
  classObserver?.disconnect()
  document.removeEventListener('visibilitychange', sync)
})

defineExpose({ sync })
</script>

<template>
  <div ref="root" class="kids__wash-live" :class="{ 'is-ready': ready }">
    <img class="kids__wash-ink" :src="wash" alt="" />
    <canvas ref="canvas" class="kids__wash-canvas" />
  </div>
</template>
