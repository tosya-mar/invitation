<script setup lang="ts">
import { useIntro } from '../../composables/useIntro'
import IntroShell from './IntroShell.vue'
import Skyline from '../decor/Skyline.vue'
import DrawBridge from './DrawBridge.vue'
import wash from '../../assets/intro-v14-ink.png'

const emit = defineEmits<{ open: [] }>()
const { stage, leaving, play, finish } = useIntro(() => emit('open'))
</script>

<template>
  <IntroShell
    name="meet"
    :stage="stage"
    :leaving="leaving"
    play-on-click
    hint=""
    tap="Нажмите, чтобы свести мост"
    @play="play([0, 1400, 3300], 1800)"
    @skip="finish"
  >
    <button type="button" class="meet" aria-label="Свести мост" @click="play([0, 1400, 3300], 1800)">
      <svg class="meet__wash" viewBox="0 0 400 300" aria-hidden="true">
        <defs>
          <radialGradient id="meet-water" cx="50%" cy="42%" r="52%">
            <stop offset="0" stop-color="#8eb6e6" stop-opacity="0.7" />
            <stop offset="0.55" stop-color="#b4ccee" stop-opacity="0.45" />
            <stop offset="1" stop-color="#d7e6f8" stop-opacity="0" />
          </radialGradient>
        </defs>
        <image class="meet__bloom" :href="wash" x="0" y="0" width="400" height="300" preserveAspectRatio="xMidYMid meet" />
      </svg>
      <span class="meet__cloud meet__cloud--a" />
      <span class="meet__cloud meet__cloud--b" />
      <Skyline class="meet__city" />
      <svg class="meet__svg" viewBox="0 0 400 300" aria-hidden="true">
        <ellipse class="meet__water" cx="200" cy="236" rx="172" ry="36" />
        <g class="meet__ripples">
          <line x1="30" y1="230" x2="110" y2="230" />
          <line x1="250" y1="238" x2="350" y2="238" />
          <line x1="120" y1="254" x2="230" y2="254" />
        </g>
        <DrawBridge :left="stage > 0 ? 0 : 58" :right="stage > 0 ? 0 : 58" />
        <g class="meet__walker meet__walker--groom">
          <g class="meet__bob">
            <rect x="-3.4" y="-13" width="2.6" height="13" class="meet__suit" />
            <rect x="0.8" y="-13" width="2.6" height="13" class="meet__suit" />
            <path d="M-6.5 -28 L6.5 -28 L5.5 -12 L-5.5 -12Z" class="meet__suit" />
            <path d="M-2 -28 L2 -28 L0 -21Z" fill="#fff" />
            <path d="M-1.2 -25 L1.2 -25 L0 -23Z" fill="#c9604f" />
            <circle cx="0" cy="-33" r="4.6" class="meet__skin" />
            <path d="M-4.6 -34 Q-4 -39 0 -39 Q4.6 -39 4.6 -34 Q2 -36.5 -4.6 -34Z" fill="#3b2a22" />
          </g>
        </g>
        <g class="meet__walker meet__walker--bride">
          <g class="meet__bob">
            <path d="M1 -35 Q12 -26 11 -4 L7 -5 Q8 -22 0 -31Z" class="meet__veil" />
            <path d="M-3 -27 L3 -27 L10 0 L-10 0Z" class="meet__dress" />
            <path d="M-3.4 -28 L3.4 -28 L3 -20 L-3 -20Z" class="meet__dress" />
            <circle cx="0" cy="-32.5" r="4.4" class="meet__skin" />
            <path d="M-4.4 -33 Q-4 -38 0 -38 Q4.4 -38 4.4 -33 Q1 -36 -4.4 -33Z" fill="#8a5a3c" />
            <circle cx="3.6" cy="-36" r="2.4" fill="#8a5a3c" />
            <circle cx="-4" cy="-17" r="2.2" fill="#e7a3a0" />
            <circle cx="-2" cy="-16" r="1.8" fill="#f5c7c0" />
          </g>
        </g>
        <path
          class="meet__heart"
          d="M200 134 C190 126 186 120 186 115 C186 110 190 107 194 107 C197 107 199 109 200 111 C201 109 203 107 206 107 C210 107 214 110 214 115 C214 120 210 126 200 134Z"
        />
      </svg>
    </button>
  </IntroShell>
</template>
