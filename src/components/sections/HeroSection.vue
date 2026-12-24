<script setup lang="ts">
import { wedding } from '../../data/wedding'
import wash from '../../assets/hero-wash-watercolor-pape1r-style.jpg'
// import wash from '../../assets/hero-wash-watercolor-paper-blue.jpg'

const { dateParts, city, timeline } = wedding
const dateLabel = `${dateParts.day}.${dateParts.month}.${dateParts.year.slice(2)}`
const timeLabel = timeline[0]?.time ?? '15:00'
</script>

<template>
  <section class="sec hero hero--wash">
    <img class="hero__photo" :src="wash" alt="" />
    <div class="hero__copy">
      <h1 class="hero__title">
        <span>Приглашение</span>
        <span>на свадьбу</span>
      </h1>
      <div class="hero__meta">
        <p class="hero__date">{{ dateLabel }}</p>
        <p class="hero__time">{{ timeLabel }}</p>
        <p class="hero__city">{{ city }}</p>
      </div>
    </div>
  </section>
</template>
