<script setup lang="ts">
import { SITE_INFO } from '../data/siteInfo';
</script>

<template>
  <footer class="bg-retro-chocolate dark:bg-[#1A100C] text-retro-cream py-12 px-6 border-t-8 border-retro-yellow transition-colors duration-300">
    <div class="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
      <div class="text-center md:text-left">
        <h2 class="font-display text-3xl mb-2">{{ SITE_INFO.name }}</h2>
        <p class="font-body opacity-80 max-w-xs">Le rendez-vous beauté rétro pour votre meilleur ami.</p>
      </div>

      <div class="text-center md:text-right font-body">
        <h3 class="font-bold text-lg mb-2 text-retro-yellow">Horaires</h3>
        <p class="opacity-80">Mardi - Samedi : 09h - 19h</p>
        <p class="opacity-80">Nocturne le Jeudi jusqu'à 21h</p>
      </div>
    </div>
    
    <div class="max-w-7xl mx-auto mt-12 pt-8 border-t border-retro-cream/20 text-center text-sm opacity-60 font-body">
      &copy; {{ new Date().getFullYear() }} {{ SITE_INFO.copyright }}. Tous droits réservés. <span class="mx-2">•</span> <a href="#" class="hover:text-retro-yellow transition-colors">Mentions Légales</a>
    </div>
  </footer>
</template>
