<script setup lang="ts">
import { wedding } from '../../data/wedding'
import planeImg from '../../assets/memories-plane.png'
</script>

<template>
  <div class="memories">
    <h2 v-reveal class="memories__title">{{ wedding.memories.title }}</h2>
    <p v-reveal class="memories__text">{{ wedding.memories.text }}</p>
    <a
      v-reveal
      class="memories__cta"
      :href="wedding.memories.url"
      target="_blank"
      rel="noopener noreferrer"
    >
      <img v-reveal class="memories__plane" :src="planeImg" alt="" :href="wedding.memories.url" target="_blank" rel="noopener noreferrer"/>
      <span class="memories__cta-label">{{ wedding.memories.cta }}</span>
      <span class="memories__cta-arrow" aria-hidden="true">→</span>
    </a>
  </div>
</template>
