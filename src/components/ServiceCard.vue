<script setup lang="ts">
import { type Component } from 'vue';
import { Clock } from 'lucide-vue-next';

defineProps<{
  id: string;
  title: string;
  price: string;
  duration: string;
  shortDescription: string;
  icon: Component;
}>();
</script>

<template>
  <router-link 
    :to="{ name: 'service-details', params: { id } }"
    class="bg-retro-cream dark:bg-retro-chocolate border-2 border-retro-chocolate dark:border-retro-cream rounded-[2rem] p-8 hover:-translate-y-2 hover:shadow-neo dark:hover:shadow-[6px_6px_0px_0px_#FDF5E6] transition-all duration-300 flex flex-col h-full relative overflow-hidden group cursor-pointer"
  >
    <!-- Decorative background icon -->
    <div class="absolute -top-4 -right-4 opacity-5 group-hover:opacity-10 transition-opacity transform rotate-12">
       <component :is="icon" :size="140" stroke-width="1.5" class="text-retro-chocolate dark:text-retro-cream" />
    </div>
    
    <div class="w-16 h-16 bg-retro-yellow dark:bg-retro-yellow/80 rounded-full flex items-center justify-center border-2 border-retro-chocolate dark:border-retro-cream mb-6 z-10 shadow-[3px_3px_0px_0px_#4B2C20] dark:shadow-[3px_3px_0px_0px_#FDF5E6]">
      <component :is="icon" :size="28" class="text-retro-chocolate dark:text-retro-chocolate" stroke-width="2.5" />
    </div>
    
    <h3 class="font-display text-2xl text-retro-chocolate dark:text-retro-cream mb-2 z-10 tracking-wide transition-colors">{{ title }}</h3>
    <div class="flex items-center gap-2 mb-4 z-10">
      <span class="text-retro-red dark:text-retro-yellow font-bold text-2xl font-body transition-colors">{{ price }}</span>
      <div class="flex items-center gap-1 text-retro-chocolate/60 dark:text-retro-cream/60 font-body text-sm font-medium italic transition-colors">
        <Clock :size="14" />
        <span>{{ duration }}</span>
      </div>
    </div>
    <p class="text-retro-chocolate/80 dark:text-retro-cream/80 font-body z-10 leading-relaxed transition-colors mb-6">{{ shortDescription }}</p>
    
    <!-- Visual clickability cue: premium, animated button for mobile/desktop -->
    <div class="mt-auto pt-4 flex items-center justify-between border-t border-retro-chocolate/10 dark:border-retro-cream/10 z-10">
      <span class="text-retro-chocolate/60 dark:text-retro-cream/60 font-body text-xs font-semibold uppercase tracking-wider">Prestation</span>
      <div class="flex items-center gap-1.5 bg-retro-red text-retro-cream dark:bg-retro-yellow dark:text-retro-chocolate px-4 py-2 rounded-full border-2 border-retro-chocolate dark:border-retro-cream shadow-[2px_2px_0px_0px_#4B2C20] dark:shadow-[2px_2px_0px_0px_#FDF5E6] text-xs font-bold font-body transition-all duration-300 group-hover:shadow-none group-hover:translate-x-0.5 group-hover:translate-y-0.5">
        <span>Voir détails</span>
        <span class="text-xs transform group-hover:translate-x-1 transition-transform duration-300">→</span>
      </div>
    </div>
  </router-link>
</template>
