<script setup lang="ts">
import { computed } from 'vue';

const props = defineProps({
  size: {
    type: String,
    default: 'w-16 h-16', // Tailwind classes for sizing
  },
  delay: {
    type: String,
    default: '0s',
  },
});

const styleOptions = computed(() => {
  return {
    animationDelay: props.delay,
  };
});
</script>

<template>
  <div :class="['absolute z-0 pointer-events-none opacity-80', size]" :style="styleOptions">
    <!-- Using SVG based on the design in the screenshot -->
    <svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" class="w-full h-full drop-shadow-retro animate-spin-slow" style="animation-duration: 20s">
      <g stroke="#261611" stroke-width="5" fill="#FF9E2A" stroke-linejoin="round">
        <!-- 5 Petals -->
        <circle cx="50" cy="22" r="19" />
        <circle cx="77" cy="41" r="19" />
        <circle cx="66" cy="73" r="19" />
        <circle cx="34" cy="73" r="19" />
        <circle cx="23" cy="41" r="19" />
      </g>
      <!-- Center -->
      <circle cx="50" cy="50" r="14" fill="#58C2F1" stroke="#261611" stroke-width="4" />
      <!-- Little inner dot, for the hand-drawn look -->
      <circle cx="50" cy="50" r="4" fill="#261611" opacity="0.3" />
    </svg>
  </div>
</template>
