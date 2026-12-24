<script setup lang="ts">
import portrait from '../../assets/image 34 fixed.png'
</script>

<template>
  <section class="sec sec--edge sec--story">
    <div class="story">
      <!-- <p v-reveal class="story__names">
        {{ wedding.groom.short }}
        <i aria-hidden="true">♥</i>
        {{ wedding.bride.short }}
      </p> -->
      <img
        v-reveal
        class="story__art"
        :src="portrait"
        alt="Детские портреты Вани и Тоси"
      />
      <p v-reveal class="story__quote">
        <span>Время летит так быстро,
        представляете?
        И вот мы повзрослели, кажется
        пришло время создать свою семью</span>
      </p>
    </div>
  </section>
</template>
