<script setup lang="ts">
import { ceremony, banquet } from '../../data/places'
import venueMap from '../../assets/venue-map.webp'
</script>

<template>
  <div class="sheet-places">
    <article class="venue">
      <h2 v-reveal class="venue__title">{{ ceremony.title }}</h2>
      <p v-reveal class="venue__info">
        <span class="venue__place">{{ ceremony.place }}</span>
        <span class="venue__address">{{ ceremony.address }}</span>
        <span class="venue__time">Начало в {{ ceremony.time }}</span>
      </p>
      <a
        v-reveal="'zoom'"
        class="venue__art"
        :href="ceremony.mapUrl"
        target="_blank"
        rel="noopener"
        aria-label="Открыть Дворец бракосочетания №1 в Яндекс Картах"
      >
        <img :src="venueMap" alt="Акварель: Английская набережная и Дворец бракосочетания №1" />
      </a>
      <a v-reveal class="venue__link" :href="ceremony.mapUrl" target="_blank" rel="noopener">
        открыть в Яндекс Картах
      </a>
    </article>

    <article class="venue venue--later">
      <h2 v-reveal class="venue__title">Праздничный ужин</h2>
      <p v-reveal class="venue__soon">Скоро расскажем</p>
      <p v-reveal class="venue__note">{{ banquet.place || banquet.note }}</p>
      <a
        v-if="banquet.place && banquet.mapUrl"
        v-reveal
        class="venue__link"
        :href="banquet.mapUrl"
        target="_blank"
        rel="noopener"
      >
        открыть в Яндекс Картах
      </a>
    </article>
  </div>
</template>
