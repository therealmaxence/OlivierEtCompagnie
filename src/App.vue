<script setup lang="ts">
import { useRoute } from 'vue-router';
import Navbar from './components/Navbar.vue';
import Footer from './components/Footer.vue';

const route = useRoute();
</script>

<template>
  <div class="font-body text-retro-chocolate dark:text-retro-cream bg-retro-cream dark:bg-retro-chocolate min-h-screen selection:bg-retro-red selection:text-retro-cream overflow-x-hidden transition-colors duration-300">
    <Navbar v-if="route.name !== 'maintenance'" />
    <main>
      <router-view />
    </main>
    <Footer v-if="route.name !== 'maintenance'" />
  </div>
</template>
