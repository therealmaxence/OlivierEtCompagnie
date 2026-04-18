<script setup lang="ts">
import { computed } from 'vue';
import { useRoute } from 'vue-router';
import Navbar from './components/Navbar.vue';
import Footer from './components/Footer.vue';
import BackToTop from './components/BackToTop.vue';
import Flower from './components/Flower.vue';

const route = useRoute();
const isMaintenance = computed(() => route.name === 'maintenance');
</script>

<template>
  <div class="relative font-body text-retro-chocolate dark:text-retro-cream bg-retro-cream dark:bg-retro-chocolate min-h-screen selection:bg-retro-red selection:text-retro-cream overflow-x-hidden transition-colors duration-300">
    
    <!-- Background Decor (Fixed flowers) -->
    <div class="fixed inset-0 z-0 pointer-events-none overflow-hidden">
      <div class="absolute inset-0 max-w-7xl mx-auto w-full h-full">
        
        <!-- Floating Flowers with varying sizes, positions and delays -->
        <Flower class="top-32 md:-left-8 -left-10 animate-float-slow" size="w-20 h-20 md:w-32 md:h-32" delay="-2s" />
        <Flower class="top-[30%] -right-12 md:-right-16 animate-float-reverse" size="w-24 h-24 md:w-40 md:h-40" delay="-5s" />
        <Flower class="bottom-[20%] left-4 md:left-12 animate-float-slow" size="w-16 h-16 md:w-24 md:h-24" delay="-1s" />
        <Flower class="top-[60%] right-10 md:right-32 animate-float-reverse" size="w-12 h-12 md:w-16 md:h-16" delay="-4s" />
        <Flower class="-bottom-16 right-[20%] animate-float-slow" size="w-28 h-28 md:w-48 md:h-48" delay="-3s" />
      </div>
    </div>

    <!-- Main Content Layer -->
    <div class="relative z-10 flex flex-col min-h-screen">
      <Navbar v-if="!isMaintenance" />
      <main class="flex-grow">
        <router-view />
      </main>
      <Footer v-if="!isMaintenance" />
      <BackToTop v-if="!isMaintenance" />
    </div>

  </div>
</template>
