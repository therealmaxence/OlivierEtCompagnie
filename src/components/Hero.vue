<script setup lang="ts">
import { SITE_INFO } from '../data/siteInfo';
</script>

<template>
  <section class="min-h-[90vh] flex flex-col items-center justify-center bg-retro-cream dark:bg-retro-chocolate text-center px-6 py-20 md:px-12 md:py-32 relative overflow-hidden transition-colors duration-300">
    <!-- Decorative background blobs -->
    <div class="absolute top-20 left-10 w-32 h-32 bg-retro-yellow rounded-full opacity-40 blur-3xl animate-float-slow"></div>
    <div class="absolute bottom-20 right-10 w-64 h-64 bg-retro-red rounded-full opacity-20 blur-3xl animate-float-reverse"></div>

    <div class="relative z-10 animate-fade-in-up max-w-4xl mx-auto">
      <div class="w-32 h-32 md:w-48 md:h-48 mx-auto mb-8 bg-retro-chocolate dark:bg-retro-cream rounded-full flex items-center justify-center border-4 border-retro-chocolate dark:border-retro-cream shadow-neo dark:shadow-[6px_6px_0px_0px_#FDF5E6] overflow-hidden hover:rotate-3 transition-transform duration-500">
        <!-- Logo -->
        <img src="/images_assets/main_icon.jpg" :alt="`Logo ${SITE_INFO.name}`" class="w-full h-full object-cover" />
      </div>
      
      <h1 class="text-5xl md:text-7xl lg:text-9xl mb-6 text-retro-chocolate dark:text-retro-cream drop-shadow-sm leading-tight transition-colors">
        Olivier <br class="md:hidden" /> <span class="text-retro-red dark:text-retro-yellow font-serif italic">&</span> Compagnie
      </h1>
      
      <p class="text-lg md:text-2xl font-body text-retro-chocolate/90 dark:text-retro-cream/90 max-w-2xl mx-auto mb-12 font-medium tracking-wide transition-colors">
        Salon de Toilettage Canin <br>
        <span class="italic text-retro-red dark:text-retro-yellow">Ambiance 70s • Soins d'exception</span>
      </p>

      <div class="flex flex-col md:flex-row gap-6 justify-center items-center">
        <a href="#services" class="bg-retro-chocolate dark:bg-retro-cream text-retro-cream dark:text-retro-chocolate font-bold text-lg py-4 px-10 rounded-full border-2 border-retro-chocolate dark:border-retro-cream shadow-[6px_6px_0px_0px_#EAB308] hover:shadow-none hover:translate-x-1 hover:translate-y-1 transition-all duration-200">
          Découvrir les Soins
        </a>
        <a href="#gallery" class="bg-transparent text-retro-chocolate dark:text-retro-cream font-bold text-lg py-4 px-10 rounded-full border-2 border-retro-chocolate dark:border-retro-cream hover:bg-retro-chocolate hover:text-retro-cream dark:hover:bg-retro-cream dark:hover:text-retro-chocolate transition-all duration-300">
          Voir la Galerie
        </a>
      </div>
    </div>
  </section>
</template>

<style scoped>
@keyframes fade-in-up {
  0% { opacity: 0; transform: translateY(40px); }
  100% { opacity: 1; transform: translateY(0); }
}
.animate-fade-in-up {
  animation: fade-in-up 1s cubic-bezier(0.16, 1, 0.3, 1) forwards;
}

@keyframes float-slow {
  0%, 100% { transform: translate(0, 0); }
  25% { transform: translate(50px, 50px); }
  50% { transform: translate(20px, 100px); }
  75% { transform: translate(-30px, 40px); }
}
.animate-float-slow {
  animation: float-slow 20s ease-in-out infinite;
}

@keyframes float-reverse {
  0%, 100% { transform: translate(0, 0); }
  33% { transform: translate(-50px, -30px); }
  66% { transform: translate(30px, -80px); }
}
.animate-float-reverse {
  animation: float-reverse 25s ease-in-out infinite reverse;
}
</style>
