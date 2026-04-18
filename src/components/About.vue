<script setup lang="ts">
import { Star } from 'lucide-vue-next';
import { SITE_INFO } from '../data/siteInfo';
</script>

<template>
  <section id="about" class="py-24 px-6 bg-retro-cream dark:bg-retro-chocolate transition-colors duration-300 relative overflow-hidden">
    <!-- Decorative background elements -->
    <div class="absolute top-0 left-0 w-64 h-64 bg-retro-red/5 dark:bg-retro-red/10 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2"></div>
    <div class="absolute bottom-0 right-0 w-96 h-96 bg-retro-yellow/5 dark:bg-retro-yellow/10 rounded-full blur-3xl translate-x-1/3 translate-y-1/3"></div>

    <div class="max-w-4xl mx-auto relative z-10 text-center">
      <div class="inline-flex items-center gap-2 text-retro-red dark:text-retro-yellow font-bold uppercase tracking-widest text-sm mb-6 animate-fade-in">
        <Star :size="16" class="fill-current" />
        <span>L'Esprit du Salon</span>
        <Star :size="16" class="fill-current" />
      </div>

      <h2 class="text-5xl md:text-6xl text-retro-chocolate dark:text-retro-cream mb-10 font-display transition-colors">
        Qui sommes-nous ?
      </h2>

      <div class="space-y-6 text-xl text-retro-chocolate/80 dark:text-retro-cream/80 font-body leading-relaxed md:px-12">
        <h3 class="font-display text-2xl md:text-3xl font-bold mb-4 text-retro-chocolate dark:text-retro-cream">
          Passion, douceur et complicité : l’histoire d’{{ SITE_INFO.name }}
        </h3>
        <p>
          Bienvenue dans mon univers ! Je m’appelle Olivier, et après avoir longtemps mûri ce projet, j’ai décidé de transformer ma passion pour les animaux en un lieu unique à Culoz. 🐾
        </p>
        <p>
          Pourquoi {{ SITE_INFO.name }} ? Parce que pour moi, chaque chien ou chat n’est pas qu'un client, c’est un compagnon qui mérite toute mon attention. Mon approche est simple : prendre le temps. Pas de stress, pas de précipitation, juste un moment de bien-être dans une ambiance joyeuse et colorée. 🌈
        </p>
      </div>

      <div class="mt-12">
        <div class="w-32 h-1 bg-retro-chocolate dark:bg-retro-cream mx-auto rounded-full opacity-20"></div>
      </div>
    </div>
  </section>
</template>
