<script setup lang="ts">
import { site } from '@/data/site'
</script>

<template>
  <section class="py-12 sm:py-16 md:py-24">
    <div class="container-x text-center max-w-2xl">
      <h1 class="text-2xl sm:text-3xl md:text-4xl font-bold mb-3 flex flex-col">
        <span class="font-display italic font-medium text-base sm:text-lg" style="color: var(--text-soft);">Hello <span aria-hidden="true">👋</span>, je suis</span>
        <span class="gradient-text">{{ site.name }}</span>
      </h1>
      <p class="text-[13px] sm:text-sm mb-6 max-w-md mx-auto" style="color: var(--text-soft);">
        <strong class="block mb-1" style="color: var(--text);">{{ site.role }}.</strong>
        <span class="block">{{ site.description }}</span>
      </p>
      <div class="flex flex-col sm:flex-row gap-2 justify-center items-center">
        <RouterLink to="/about" class="btn-primary w-full sm:w-auto justify-center">En savoir plus →</RouterLink>
        <a :href="site.social.linkedin" target="_blank" rel="noopener" class="btn-ghost w-full sm:w-auto justify-center">LinkedIn ↗</a>
        <a :href="site.social.github" target="_blank" rel="noopener" class="btn-ghost w-full sm:w-auto justify-center">GitHub ↗</a>
      </div>
    </div>
  </section>
</template>

<style scoped>
.font-display { font-family: var(--font-display); }
</style>
