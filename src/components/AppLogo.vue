<script setup lang="ts">
withDefaults(
  defineProps<{
    size?: number
  }>(),
  { size: 28 }
)
</script>

<template>
  <span
    class="inline-grid place-items-center rounded-md text-white"
    :style="{
      width: `${size}px`,
      height: `${size}px`,
      background: 'linear-gradient(135deg, #1e3a8a 0%, #0e7490 55%, #38bdf8 100%)',
      fontSize: `${Math.round(size * 0.42)}px`,
      fontWeight: 500,
      lineHeight: 1,
      letterSpacing: 0
    }"
  >GC</span>
</template>
