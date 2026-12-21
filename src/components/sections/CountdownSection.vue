<script setup lang="ts">
import { computed } from 'vue'
import { plural, useCountdown } from '../../composables/useCountdown'
import { wedding } from '../../data/wedding'

const { parts, isOver } = useCountdown(wedding.dateISO)

const units = computed(() => [
  { key: 'm', value: parts.value.months, label: plural(parts.value.months, ['месяц', 'месяца', 'месяцев']) },
  { key: 'd', value: parts.value.days, label: plural(parts.value.days, ['день', 'дня', 'дней']) },
  { key: 'h', value: parts.value.hours, label: plural(parts.value.hours, ['час', 'часа', 'часов']) },
  { key: 'm', value: parts.value.minutes, label: plural(parts.value.minutes, ['минута', 'минуты', 'минут']) },
  { key: 's', value: parts.value.seconds, label: plural(parts.value.seconds, ['секунда', 'секунды', 'секунд']) },
])
</script>

<template>
  <div class="countdown countdown--sheet">
    <h2 class="countdown__title">
      {{ isOver ? 'Мы поженились!' : 'Увидимся через...' }}
    </h2>
    <div v-if="!isOver" class="countdown__grid" role="timer" aria-live="off">
      <div v-for="(u, i) in units" :key="i" class="countdown__unit">
        <span class="countdown__value">
          <Transition name="tick" mode="out-in">
            <span :key="u.value">{{ u.value }}</span>
          </Transition>
        </span>
        <span class="countdown__label">{{ u.label }}</span>
      </div>
    </div>
    <p v-else class="countdown__done">Спасибо, что были с нами в этот день</p>
  </div>
</template>
