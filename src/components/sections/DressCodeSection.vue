<script setup lang="ts">
import { wedding } from '../../data/wedding'
import guestsImg from '../../assets/dress-guests.png'
import blotChernila from '../../assets/dress-blots/chernila.png'
import blotGranat from '../../assets/dress-blots/granat.png'
import blotButyl from '../../assets/dress-blots/butyl.png'
import blotNebo from '../../assets/dress-blots/nebo.png'
import blotZoloto from '../../assets/dress-blots/zoloto.png'
import blotCherny from '../../assets/dress-blots/cherny.png'

const blotImgs = [
  blotNebo,
  blotZoloto,
  blotGranat,
  blotButyl,
  blotChernila,
  blotCherny,
]
</script>

<template>
  <div class="dress dress--neva dress--wash dress--split">
    <header v-reveal class="dress__head">
      <h2 class="dress__title">Дресс-код</h2>
    </header>
    <p v-reveal class="dress__text">{{ wedding.dressCode.text }}</p>

    <div class="dress__showcase" :style="{ '--dress-n': wedding.palette.length }">
      <ul class="dress__palette">
        <li
          v-for="(c, i) in wedding.palette"
          :key="c.color"
          v-reveal="'zoom'"
          class="dress__swatch"
          :style="{ transitionDelay: i * 80 + 'ms' }"
        >
          <img
            class="dress__blot"
            :src="blotImgs[i] ?? blotImgs[blotImgs.length - 1]"
            :alt="c.name"
          />
          <span class="dress__name">{{ c.name }}</span>
        </li>
      </ul>
      <img
        v-reveal
        class="dress__guests"
        :src="guestsImg"
        alt="Гости в нарядах цветов праздника: небо, золото, гранат, бутылочный, чернила, чёрный"
      />
    </div>
    <p v-reveal class="dress__note">{{ wedding.dressCode.note }}</p>
  </div>
</template>
