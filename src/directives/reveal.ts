import type { Directive } from 'vue'

const pending = new Set<HTMLElement>()

function introPending() {
  return document.documentElement.classList.contains('intro-pending')
}

function show(el: HTMLElement) {
  el.classList.add('is-visible')
  observer?.unobserve(el)
  pending.delete(el)
}

const observer =
  typeof IntersectionObserver !== 'undefined'
    ? new IntersectionObserver(
        (entries) => {
          if (introPending()) return
          for (const entry of entries) {
            if (entry.isIntersecting) show(entry.target as HTMLElement)
          }
        },
        { threshold: 0.12, rootMargin: '0px 0px -10% 0px' },
      )
    : null

function flushPending() {
  if (!observer || introPending()) return
  pending.forEach((el) => observer.observe(el))
  pending.clear()
}

if (typeof document !== 'undefined') {
  const watchIntro = new MutationObserver(flushPending)
  watchIntro.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] })
}

/** v-reveal="'up' | 'left' | 'right' | 'zoom' | 'fade'" — the effect itself lives in base.css. */
export const vReveal: Directive<HTMLElement, string | undefined> = {
  mounted(el, binding) {
    el.classList.add('reveal', `reveal--${binding.value ?? 'up'}`)
    if (!observer) {
      el.classList.add('is-visible')
      return
    }
    if (introPending()) {
      pending.add(el)
      return
    }
    observer.observe(el)
  },
  unmounted(el) {
    pending.delete(el)
    observer?.unobserve(el)
  },
}

declare module 'vue' {
  interface GlobalDirectives {
    vReveal: typeof vReveal
  }
}
