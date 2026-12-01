<script setup lang="ts">
import { SITE_INFO } from '../data/siteInfo';
</script>

<template>
  <div class="relative text-retro-blue dark:text-[#1A100C]">
    <svg class="w-full h-12 md:h-16 fill-current bg-retro-cream dark:bg-retro-chocolate transition-colors duration-300 transform translate-y-1" viewBox="0 0 1440 320" preserveAspectRatio="none">
        <path d="M0,96L48,112C96,128,192,160,288,186.7C384,213,480,235,576,213.3C672,192,768,128,864,128C960,128,1056,192,1152,208C1248,224,1344,192,1392,176L1440,160L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"></path>
    </svg>
  </div>
  <footer class="bg-retro-chocolate dark:bg-[#1A100C] text-retro-cream py-12 px-6 border-b-8 border-retro-yellow transition-colors duration-300">
    <div class="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
      <div class="text-center md:text-left">
        <h2 class="font-display text-3xl mb-2">{{ SITE_INFO.name }}</h2>
        <p class="font-body opacity-80 max-w-xs">Le rendez-vous beauté pour votre meilleur ami, grand ou petit.</p>
        <p class="font-body text-xs opacity-60 mt-2">À Culoz, situé entre Seyssel et Aix-les-Bains.</p>
      </div>

      <div class="text-center md:text-right font-body">
        <h3 class="font-bold text-lg mb-2 text-retro-yellow">Horaires</h3>
        <p class="opacity-90">Lundi au Samedi (sur RDV) : 8h30 - 19h30</p>
        <p class="opacity-60 text-sm mt-1">Dimanche : Fermé</p>
      </div>
    </div>
    
    <div class="max-w-7xl mx-auto mt-12 pt-8 border-t border-retro-cream/20 text-center text-sm opacity-60 font-body">
      &copy; {{ new Date().getFullYear() }} {{ SITE_INFO.copyright }}. Tous droits réservés. <span class="mx-2">•</span> <a href="#" class="hover:text-retro-yellow transition-colors">Olivier Crapiz</a>
    </div>
  </footer>
</template>
