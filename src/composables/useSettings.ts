import { ref, watch } from 'vue'

const ANIM_KEY = 'wedding:animations'

function initialAnimations(): boolean {
  const saved = localStorage.getItem(ANIM_KEY)
  if (saved !== null) return saved === 'on'
  return !window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

const animations = ref<boolean>(initialAnimations())

watch(
  animations,
  (on) => {
    localStorage.setItem(ANIM_KEY, on ? 'on' : 'off')
    document.documentElement.classList.toggle('anim-off', !on)
  },
  { immediate: true },
)

export function useSettings() {
  return { animations }
}
