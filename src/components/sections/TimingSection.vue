<script setup lang="ts">
import { wedding } from '../../data/wedding'

import planGuests from '../../assets/plan-guests.webp'
import planRings from '../../assets/plan-rings.webp'
import planDinner from '../../assets/plan-dinner.webp'
import planCake from '../../assets/plan-cake.webp'
import planFinale from '../../assets/plan-finale.webp'
import planRibbon from '../../assets/plan-ribbon.webp'

const art: Record<string, string> = {
  guests: planGuests,
  rings: planRings,
  dinner: planDinner,
  cake: planCake,
  sparkles: planFinale,
}
</script>

<template>
  <div class="program">
    <h2 v-reveal class="sheet__title program__heading">План дня</h2>
    <p v-reveal class="program__hint">* могут быть корректировки</p>

    <div class="program__route">
      <img class="program__ribbon" :src="planRibbon" alt="" />
      <img
        v-for="item in wedding.timeline"
        v-show="art[item.icon]"
        :key="item.icon"
        class="program__art"
        :class="`program__art--${item.icon}`"
        :src="art[item.icon]"
        alt=""
      />

      <ol class="program__list">
        <li
          v-for="(item, i) in wedding.timeline"
          :key="item.time"
          v-reveal="i % 2 ? 'left' : 'right'"
          class="program__stop"
          :class="`program__stop--${item.icon}`"
        >
          <span class="program__time">{{ item.time }}</span>
          <span class="program__title">{{ item.title }}</span>
          <span v-if="item.note" class="program__note">{{ item.note }}</span>
        </li>
      </ol>
    </div>
  </div>
</template>
