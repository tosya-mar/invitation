<script setup lang="ts">
import { wedding } from '../../data/wedding'

const request = wedding.details.find((item) => item.title.includes('Горько'))
</script>

<template>
  <div v-if="request" class="wish">
    <h2 v-reveal class="wish__title">{{ request.title }}</h2>
    <p v-reveal class="wish__text">{{ request.text }}</p>
  </div>
</template>
