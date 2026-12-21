<script setup lang="ts">
import { onBeforeUnmount, onMounted } from 'vue'

const props = defineProps<{ name: string; stage: number; leaving: boolean; hint?: string; tap?: string; playOnClick?: boolean }>()
const emit = defineEmits<{ skip: []; play: [] }>()

function onIntroClick(event: MouseEvent) {
  if (!props.playOnClick || props.stage > 0) return
  if ((event.target as HTMLElement).closest('.intro__skip')) return
  emit('play')
}

onMounted(() => document.documentElement.classList.add('no-scroll'))
onBeforeUnmount(() => document.documentElement.classList.remove('no-scroll'))
</script>

<template>
  <div class="intro" :class="[`intro--${name}`, `stage-${stage}`, { 'is-leaving': leaving, 'is-started': stage > 0 }]" @click="onIntroClick">
    <p v-if="hint" class="intro__hint">{{ hint }}</p>
    <div class="intro__scene">
      <slot />
    </div>
    <p v-if="tap" class="intro__tap">{{ tap }}</p>
  </div>
</template>
