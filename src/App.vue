<script setup lang="ts">
import { onMounted, ref } from 'vue'
import Invitation from './components/Invitation.vue'
import MeetIntro from './components/intros/MeetIntro.vue'

const introOpened = ref(false)
const introVisible = ref(true)

function setIntroPending(pending: boolean) {
  document.documentElement.classList.toggle('intro-pending', pending)
  document.documentElement.classList.toggle('no-scroll', pending)
}

onMounted(() => {
  if ('scrollRestoration' in history) history.scrollRestoration = 'manual'
  window.scrollTo(0, 0)
  requestAnimationFrame(() => {
    document.getElementById('boot')?.remove()
  })
})

const openInvite = () => {
  setIntroPending(false)
  introOpened.value = true
}

const closeIntro = () => {
  introVisible.value = false
}
</script>

<template>
  <div class="app layout-meet">
    <div class="backdrop" aria-hidden="true" />

    <Transition name="intro-fade" @after-leave="closeIntro">
      <MeetIntro v-if="introVisible && !introOpened" @open="openInvite" />
    </Transition>

    <Invitation :inert="!introOpened || undefined" />
  </div>
</template>
