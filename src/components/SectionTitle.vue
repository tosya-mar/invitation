<script setup lang="ts">
defineProps<{ title: string }>()
</script>

<template>
  <header v-reveal class="sec-title">
    <h2 class="sec-title__main">{{ title }}</h2>
  </header>
</template>
