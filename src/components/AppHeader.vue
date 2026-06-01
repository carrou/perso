<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'
import { navLinks, site } from '@/data/site'
import AppLogo from '@/components/AppLogo.vue'

const scrolled = ref<boolean>(false)
const open = ref<boolean>(false)

const onScroll = (): void => { scrolled.value = window.scrollY > 10 }
onMounted(() => window.addEventListener('scroll', onScroll, { passive: true }))
onUnmounted(() => window.removeEventListener('scroll', onScroll))
</script>

<template>
  <header
    :class="[
      'sticky top-0 z-50 backdrop-blur-xl transition-colors',
      scrolled ? 'border-b' : 'border-b border-transparent'
    ]"
    style="background: color-mix(in srgb, var(--bg) 75%, transparent); border-bottom-color: var(--border);"
  >
    <div class="container-x h-12 sm:h-14 flex items-center justify-between">
      <RouterLink to="/" class="flex items-center gap-2 font-bold text-[13px] sm:text-sm" @click="open = false">
        <AppLogo :size="28" />
        <span class="hidden xs:inline">{{ site.name }}</span>
      </RouterLink>

      <nav
        :class="[
          'lg:flex lg:items-center lg:gap-1',
          open
            ? 'fixed inset-x-0 top-12 sm:top-14 flex flex-col items-stretch p-3 gap-0.5 border-b'
            : 'hidden lg:flex'
        ]"
        :style="open ? 'background: var(--bg-soft); border-color: var(--border);' : ''"
      >
        <RouterLink
          v-for="link in navLinks"
          :key="link.to"
          :to="link.to"
          class="px-2.5 py-1.5 rounded-md text-[13px] font-medium hover:bg-[var(--surface-2)]"
          active-class="!text-[var(--text)]"
          style="color: var(--text-soft);"
          @click="open = false"
        >
          {{ link.label }}
        </RouterLink>
      </nav>

      <button
        class="lg:hidden w-8 h-8 grid place-items-center rounded-md border"
        :style="`border-color: var(--border);`"
        :aria-expanded="open"
        @click="open = !open"
        aria-label="Menu"
      >
        <div class="flex flex-col gap-1">
          <span class="block w-4 h-0.5 bg-current transition" :class="open && 'translate-y-1.5 rotate-45'"></span>
          <span class="block w-4 h-0.5 bg-current transition" :class="open && 'opacity-0'"></span>
          <span class="block w-4 h-0.5 bg-current transition" :class="open && '-translate-y-1.5 -rotate-45'"></span>
        </div>
      </button>
    </div>
  </header>
</template>

<style scoped>
@media (min-width: 400px) {
  .xs\:inline { display: inline; }
}
</style>
