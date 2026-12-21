<script setup lang="ts">
import { wedding } from '../../data/wedding'
import little from '../../assets/kids-photo.png'
import KidsWash from '../decor/KidsWash.vue'

const { groom, bride, dateParts, city, timeline } = wedding
const dateLabel = `${dateParts.day}.${dateParts.month}.${dateParts.year.slice(2)}`
const timeLabel = timeline[0]?.time ?? '15:00'
</script>

<template>
  <section class="sec hero hero--collage">
    <div class="kids">
      <div class="kids__hero">
        <div class="kids__wash" aria-hidden="true">
          <div class="kids__wash-bloom">
            <KidsWash />
          </div>
        </div>
        <div class="kids__invite">
          <h1 class="kids__title">
            <b>
            <span>Приглашение на</span>
            <span>свадьбу</span>
          </b>
          </h1>
          <p class="kids__date">{{ dateLabel }}</p>
          <p class="kids__time">{{ timeLabel }}</p>
          <p class="kids__city">{{ city }}</p>
        </div>
      </div>

      <div class="kids__bottom">
        <p class="kids__names">
          <span>{{ groom.short }}</span>
          <svg class="kids__heart" viewBox="0 0 40 36" aria-hidden="true">
            <path
              d="M20 33 C6 23 2 16 2 10.5 C2 5 6 2 10.5 2 C14.5 2 18 4.5 20 8 C22 4.5 25.5 2 29.5 2 C34 2 38 5 38 10.5 C38 16 34 23 20 33Z"
            />
          </svg>
          <span>{{ bride.short }}</span>
        </p>
        <p class="kids__note">
          <span>Время летит так быстро,</span>
          <span>представляете?</span>
          <span>И вот мы повзрослели, кажется</span>
          <span>пришло время создать свою семью</span>
        </p>
        <img class="kids__little" :src="little" alt="Ваня и Тося в детстве, в свадебной одежде" />
      </div>
    </div>
  </section>
</template>
