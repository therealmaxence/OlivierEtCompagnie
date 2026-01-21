<script setup lang="ts">
import ServiceCard from './ServiceCard.vue';
import { services } from '../data/services';
</script>

<template>
  <section id="services" class="py-24 px-6 bg-white dark:bg-[#3E241A] relative border-t-2 border-b-2 border-retro-chocolate dark:border-retro-cream transition-colors duration-300">
    <div class="max-w-7xl mx-auto">
      <div class="text-center mb-16">
        <h2 class="text-5xl md:text-6xl text-retro-chocolate dark:text-retro-cream mb-4 drop-shadow-sm transition-colors">Nos Prestations</h2>
        <p class="text-xl text-retro-chocolate/70 dark:text-retro-cream/70 font-body max-w-2xl mx-auto font-medium transition-colors">Pour l'élégance du maître et le bien-être du chien</p>
      </div>
      
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        <ServiceCard 
          v-for="service in services" 
          :key="service.title" 
          v-bind="service" 
        />
      </div>
    </div>
  </section>
</template>
