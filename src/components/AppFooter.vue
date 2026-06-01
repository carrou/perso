<script setup lang="ts">
import { site, navLinks } from '@/data/site'
import AppLogo from '@/components/AppLogo.vue'
const year: number = new Date().getFullYear()
</script>

<template>
  <footer class="mt-10 sm:mt-14 pt-8 pb-4 border-t text-[13px]" style="background: var(--bg-soft); border-color: var(--border);">
    <div class="container-x grid gap-6 sm:gap-8 md:grid-cols-[2fr_1fr_1fr]">
      <div>
        <div class="flex items-center gap-2 font-bold mb-1.5 text-sm">
          <AppLogo :size="24" />
          <span>{{ site.name }}</span>
        </div>
        <p class="text-[12px]" style="color: var(--text-mute);">{{ site.description }}</p>
      </div>

      <div>
        <h4 class="text-[10px] font-semibold uppercase tracking-[0.15em] mb-2" style="color: var(--text-mute);">Navigation</h4>
        <ul class="flex flex-col gap-1.5 text-[12px]" style="color: var(--text-soft);">
          <li v-for="l in navLinks" :key="l.to">
            <RouterLink :to="l.to" class="hover:text-sky-400">{{ l.label }}</RouterLink>
          </li>
        </ul>
      </div>

      <div>
        <h4 class="text-[10px] font-semibold uppercase tracking-[0.15em] mb-2" style="color: var(--text-mute);">Réseaux</h4>
        <ul class="flex flex-col gap-1.5 text-[12px]" style="color: var(--text-soft);">
          <li><a :href="site.social.linkedin" target="_blank" rel="noopener" class="hover:text-sky-400">LinkedIn ↗</a></li>
          <li><a :href="site.social.github" target="_blank" rel="noopener" class="hover:text-sky-400">GitHub ↗</a></li>
        </ul>
      </div>
    </div>

    <div class="container-x mt-6 pt-4 border-t flex flex-col sm:flex-row justify-between gap-1.5 text-[11px]"
         style="border-color: var(--border); color: var(--text-mute);">
      <span>© {{ year }} {{ site.name }}</span>
      <span>Fait avec <span class="text-amber-500">♥</span> en Vue 3 + Tailwind</span>
    </div>
  </footer>
</template>
