<script setup lang="ts">
import { Clock, CalendarOff } from 'lucide-vue-next';

const hours = [
  { day: 'Lundi', time: '8h30 - 19h30 (Sur RDV)' },
  { day: 'Mardi', time: '8h30 - 19h30 (Sur RDV)' },
  { day: 'Mercredi', time: '8h30 - 19h30 (Sur RDV)' },
  { day: 'Jeudi', time: '8h30 - 19h30 (Sur RDV)' },
  { day: 'Vendredi', time: '8h30 - 19h30 (Sur RDV)' },
  { day: 'Samedi', time: '8h30 - 19h30 (Sur RDV)' },
  { day: 'Dimanche', time: 'Fermé' },
];

const vacations = [
  { label: 'Aucune fermeture exceptionnelle', date: 'Les périodes de fermeture exceptionnelles seront communiquées à l\'avance et seront indiquées ici.' }
];
</script>

<template>
  <div class="pt-24 pb-16 px-6 md:px-12 max-w-7xl mx-auto min-h-[80vh]">
    <div class="text-center mb-16">
      <h1 class="font-display text-4xl md:text-5xl text-retro-chocolate dark:text-retro-cream mb-4 transition-colors">Horaires & Disponibilités</h1>
      <div class="w-24 h-1 bg-retro-red dark:bg-retro-yellow mx-auto rounded-full"></div>
    </div>

    <div class="grid md:grid-cols-2 gap-12 max-w-5xl mx-auto">
      <!-- Hours Section -->
      <div class="bg-retro-cream dark:bg-retro-chocolate border-2 border-retro-chocolate dark:border-retro-cream rounded-2xl p-8 shadow-neo dark:shadow-[6px_6px_0px_0px_#FDF5E6] hover:translate-x-[-4px] hover:translate-y-[-4px] hover:shadow-[10px_10px_0px_0px_#4B2C20] dark:hover:shadow-[10px_10px_0px_0px_#FDF5E6] transition-all duration-300">
        <div class="flex items-center gap-4 mb-8">
          <div class="bg-retro-chocolate dark:bg-retro-cream p-3 rounded-full text-retro-cream dark:text-retro-chocolate">
            <Clock :size="32" />
          </div>
          <h2 class="font-display text-2xl text-retro-chocolate dark:text-retro-cream">Horaires d'ouverture</h2>
        </div>
        
        <div class="space-y-4">
          <div v-for="item in hours" :key="item.day" class="flex justify-between items-center py-2 border-b border-retro-chocolate/10 dark:border-retro-cream/10 last:border-0 hover:bg-retro-chocolate/5 dark:hover:bg-retro-cream/5 px-2 rounded transition-colors">
            <span class="font-body font-semibold text-retro-chocolate dark:text-retro-cream">{{ item.day }}</span>
            <span :class="{'text-retro-red dark:text-retro-yellow font-bold': item.time === 'Fermé', 'text-retro-chocolate/80 dark:text-retro-cream/80': item.time !== 'Fermé'}" class="font-body">
              {{ item.time }}
            </span>
          </div>
        </div>
      </div>

      <!-- Vacations Section -->
      <div class="bg-retro-cream dark:bg-retro-chocolate border-2 border-retro-chocolate dark:border-retro-cream rounded-2xl p-8 shadow-neo dark:shadow-[6px_6px_0px_0px_#FDF5E6] hover:translate-x-[-4px] hover:translate-y-[-4px] hover:shadow-[10px_10px_0px_0px_#4B2C20] dark:hover:shadow-[10px_10px_0px_0px_#FDF5E6] transition-all duration-300">
        <div class="flex items-center gap-4 mb-8">
          <div class="bg-retro-chocolate dark:bg-retro-cream p-3 rounded-full text-retro-cream dark:text-retro-chocolate">
            <CalendarOff :size="32" />
          </div>
          <h2 class="font-display text-2xl text-retro-chocolate dark:text-retro-cream">Fermetures Exceptionnelles</h2>
        </div>

        <div class="space-y-6">
          <div v-for="(item, index) in vacations" :key="index" class="bg-white/50 dark:bg-black/20 border border-retro-chocolate/20 dark:border-retro-cream/20 p-4 rounded-xl">
            <h3 class="font-display text-lg text-retro-red dark:text-retro-yellow mb-1">{{ item.label }}</h3>
            <p class="font-body text-retro-chocolate dark:text-retro-cream">{{ item.date }}</p>
          </div>

          <div class="mt-8 p-4 bg-retro-yellow/20 dark:bg-retro-yellow/10 rounded-xl border border-retro-yellow text-center">
            <p class="font-body text-sm text-retro-chocolate dark:text-retro-cream">
              Pour toute prise de rendez-vous en dehors de ces horaires, n'hésitez pas à nous contacter.
            </p>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
