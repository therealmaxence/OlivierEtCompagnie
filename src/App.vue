<script setup lang="ts">
import Navbar from './components/Navbar.vue';
import Footer from './components/Footer.vue';
import BackToTop from './components/BackToTop.vue';
</script>

<template>
  <div class="font-body text-retro-chocolate dark:text-retro-cream bg-retro-cream dark:bg-retro-chocolate min-h-screen selection:bg-retro-red selection:text-retro-cream overflow-x-hidden transition-colors duration-300">
    <Navbar />
    <main>
      <router-view />
    </main>
    <Footer />
    <BackToTop />
  </div>
</template>
