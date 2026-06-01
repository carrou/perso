<script setup lang="ts">
import { site } from '@/data/site'
</script>

<template>
  <div>
    <section class="py-8 sm:py-12 md:py-16">
      <div class="container-x">
        <div class="text-center mb-6 sm:mb-10">
          <span class="eyebrow">À propos</span>
          <h2 class="text-xl sm:text-2xl md:text-3xl font-bold mt-1.5 mb-2">
            <span class="block sm:inline">{{ site.name }}</span>
            <span class="hidden sm:inline"> — </span>
            <span class="gradient-text block sm:inline">{{ site.role }}</span>
          </h2>
          <p class="text-[13px] sm:text-sm max-w-xl mx-auto" style="color: var(--text-mute);">{{ site.intro }}</p>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-5 max-w-3xl mx-auto mb-10 sm:mb-14">
          <div class="card p-5 sm:p-6 flex flex-col gap-1">
            <h3 class="text-xs uppercase tracking-[0.15em] mb-2" style="color: var(--text-mute);">📍 Localisation</h3>
            <span class="text-[13px] sm:text-sm font-medium">{{ site.location.city }},</span>
            <span class="text-[13px] sm:text-sm font-medium">{{ site.location.region }}</span>
          </div>
          <div class="card p-5 sm:p-6">
            <h3 class="text-xs uppercase tracking-[0.15em] mb-2" style="color: var(--text-mute);">🗣️ Langues</h3>
            <ul class="text-[13px] sm:text-sm font-medium space-y-0.5">
              <li v-for="l in site.languages" :key="l">{{ l }}</li>
            </ul>
          </div>
          <div class="card p-5 sm:p-6">
            <h3 class="text-xs uppercase tracking-[0.15em] mb-2 flex items-center gap-1.5" style="color: var(--text-mute);">
              <svg viewBox="0 0 24 24" class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <circle cx="18" cy="5" r="3"/>
                <circle cx="6" cy="12" r="3"/>
                <circle cx="18" cy="19" r="3"/>
                <line x1="8.59" y1="13.51" x2="15.42" y2="17.49"/>
                <line x1="15.41" y1="6.51" x2="8.59" y2="10.49"/>
              </svg>
              Réseau
            </h3>
            <a
              :href="site.social.linkedin"
              target="_blank"
              rel="noopener"
              title="Voir mon profil LinkedIn"
              class="inline-flex items-center gap-1.5 text-[13px] sm:text-sm font-medium hover:text-sky-400"
            >
              <svg viewBox="0 0 24 24" class="w-3.5 h-3.5" fill="#0A66C2" aria-hidden="true">
                <path d="M20.45 20.45h-3.55v-5.57c0-1.33-.03-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.36V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.45v6.29zM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.72v20.56C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.72V1.72C24 .77 23.2 0 22.22 0z"/>
              </svg>
              Voir mon profil ↗
            </a>
          </div>
        </div>

        <div class="grid sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
          <div v-for="v in site.values" :key="v.title" class="card">
            <h3 class="text-sm font-semibold mb-1">{{ v.title }}</h3>
            <p class="text-[13px]" style="color: var(--text-soft);">{{ v.text }}</p>
          </div>
        </div>
      </div>
    </section>

    <section class="py-8 sm:py-12">
      <div class="container-x">
        <div class="text-center mb-6 sm:mb-10">
          <span class="eyebrow">Stack technique</span>
          <h2 class="text-xl sm:text-2xl font-bold mt-1.5 mb-2">Compétences</h2>
          <p class="text-[13px] sm:text-sm max-w-md mx-auto" style="color: var(--text-mute);">Stack full stack mature, orientée Microsoft / Vue.</p>
        </div>
        <div class="grid sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
          <div v-for="(items, group) in site.skills" :key="group" class="card">
            <h3 class="text-[10px] uppercase tracking-[0.12em] mb-2 text-sky-400 font-semibold">{{ group }}</h3>
            <div class="flex flex-wrap gap-1">
              <span v-for="t in items" :key="t" class="badge">{{ t }}</span>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section class="py-8 sm:py-12">
      <div class="container-x">
        <div class="text-center mb-6 sm:mb-10">
          <span class="eyebrow">Parcours</span>
          <h2 class="text-xl sm:text-2xl font-bold mt-1.5">Expérience professionnelle</h2>
        </div>
        <ol class="relative max-w-xl mx-auto pl-6 sm:pl-0">
          <span class="absolute top-2 bottom-2 w-px sm:left-28 left-1.5" style="background: var(--border);"></span>
          <li
            v-for="(item, i) in site.timeline"
            :key="item.title"
            class="relative grid sm:grid-cols-[7rem_1fr] gap-0.5 sm:gap-5 py-2.5 opacity-0 animate-rise"
            :style="{ animationDelay: `${i * 80}ms` }"
          >
            <span class="absolute sm:left-28 sm:-translate-x-1/2 -left-[1.4rem] top-3.5 sm:top-5 w-2.5 h-2.5 rounded-full gradient-bg ring-[3px]" style="--tw-ring-color: var(--bg);"></span>
            <span class="font-display text-xs sm:text-sm font-bold text-sky-400 whitespace-nowrap sm:pr-3">{{ item.year }}</span>
            <div>
              <h3 class="text-[13px] sm:text-sm font-semibold mb-0.5">{{ item.title }}</h3>
              <p class="text-xs" style="color: var(--text-soft);">{{ item.text }}</p>
            </div>
          </li>
        </ol>
      </div>
    </section>

    <section class="py-8 sm:py-12">
      <div class="container-x max-w-3xl">
        <div class="text-center mb-6 sm:mb-10">
          <span class="eyebrow">Au-delà du code</span>
          <h2 class="text-xl sm:text-2xl font-bold mt-1.5 mb-2">En dehors du dev</h2>
          <p class="text-[13px] sm:text-sm" style="color: var(--text-soft);">{{ site.beyondCode }}</p>
        </div>
      </div>
    </section>

    <section class="py-8 sm:py-12">
      <div class="container-x">
        <div class="text-center mb-6 sm:mb-10">
          <span class="eyebrow">Formation</span>
          <h2 class="text-xl sm:text-2xl font-bold mt-1.5">Études</h2>
        </div>
        <div class="grid sm:grid-cols-2 lg:grid-cols-2 gap-3 sm:gap-4">
          <div v-for="e in site.education" :key="e.school" class="card">
            <span class="font-display text-xs block mb-1" style="color: var(--text-mute);">{{ e.period }}</span>
            <h3 class="text-[13px] sm:text-sm font-semibold mb-0.5">{{ e.school }}</h3>
            <p class="text-xs" style="color: var(--text-soft);">{{ e.detail }}</p>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped>
.font-display { font-family: var(--font-display); }
@keyframes rise {
  from { opacity: 0; transform: translateY(8px); }
  to { opacity: 1; transform: translateY(0); }
}
.animate-rise { animation: rise 0.5s ease forwards; }
</style>
