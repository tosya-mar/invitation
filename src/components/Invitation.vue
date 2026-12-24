<script setup lang="ts">
import HeroSection from './sections/HeroSection.vue'
import StorySection from './sections/StorySection.vue'
import GreetingSection from './sections/GreetingSection.vue'
import CalendarSection from './sections/CalendarSection.vue'
import LocationSection from './sections/LocationSection.vue'
import TimingSection from './sections/TimingSection.vue'
import DressCodeSection from './sections/DressCodeSection.vue'
import RequestSection from './sections/RequestSection.vue'
import MemoriesSection from './sections/MemoriesSection.vue'
import RsvpSection from './sections/RsvpSection.vue'
import FinaleSection from './sections/FinaleSection.vue'
</script>

<template>
  <main class="invite">
    <HeroSection />

    <section class="sec sec--edge sec--intro">
      <GreetingSection />
      <StorySection />
    <div class="greeting__rule" aria-hidden="true"><span /><i>♥</i><span /></div>
      <CalendarSection />
    </section>

    <section class="sec sec--edge sec--location">
      <LocationSection />
    </section>

    <section class="sec sec--alt sec--edge sec--timing">
      <TimingSection />
    </section>

    <section class="sec sec--edge sec--dress">
      <DressCodeSection />
    </section>

    <section class="sec sec--edge sec--request">
      <RequestSection />
    </section>

    <section class="sec sec--edge sec--rsvp">
      <RsvpSection />
    </section>

    <section class="sec sec--alt sec--edge sec--details">
      <MemoriesSection />
    </section>

    <section class="sec sec--alt sec--edge sec--finale">
      <FinaleSection />
    </section>
  </main>
</template>
