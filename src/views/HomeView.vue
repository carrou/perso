<script setup lang="ts">
import HeroSection from '@/components/HeroSection.vue'
import { site } from '@/data/site'
</script>

<template>
  <div>
    <HeroSection />

    <section class="pb-8 sm:pb-12">
      <div class="container-x">
        <div class="grid grid-cols-2 md:grid-cols-4 gap-2 sm:gap-3 p-4 sm:p-6 rounded-xl border max-w-3xl mx-auto"
             style="background: var(--surface); border-color: var(--border);">
          <div v-for="s in site.stats" :key="s.label" class="text-center">
            <div class="gradient-text text-xl sm:text-2xl md:text-3xl font-extrabold leading-none">{{ s.value }}</div>
            <div class="text-[11px] sm:text-xs mt-1" style="color: var(--text-mute);">{{ s.label }}</div>
          </div>
        </div>
      </div>
    </section>

    <section class="py-8 sm:py-12 md:py-16">
      <div class="container-x max-w-3xl">
        <div class="text-center mb-6 sm:mb-10">
          <span class="eyebrow">En quelques mots</span>
          <h2 class="text-xl sm:text-2xl md:text-3xl font-bold mt-1.5 mb-3">
            Qui je <span class="gradient-text">suis</span>
          </h2>
          <p class="text-[13px] sm:text-sm" style="color: var(--text-soft);">{{ site.intro }}</p>
        </div>

        <div class="grid sm:grid-cols-2 gap-3 sm:gap-4">
          <div v-for="i in site.interests" :key="i.title" class="card">
            <div class="text-xl mb-1.5" aria-hidden="true">{{ i.icon }}</div>
            <h3 class="text-sm font-semibold mb-1">{{ i.title }}</h3>
            <p class="text-[13px]" style="color: var(--text-soft);">{{ i.text }}</p>
          </div>
        </div>

        <div class="text-center mt-8 sm:mt-10">
          <RouterLink to="/about" class="btn-primary">Mon parcours complet →</RouterLink>
        </div>
      </div>
    </section>
  </div>
</template>
