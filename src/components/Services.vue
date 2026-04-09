<script setup lang="ts">
import ServiceCard from './ServiceCard.vue';
import { services } from '../data/services';
import { Droplets, Settings2, Scissors, Flag } from 'lucide-vue-next';
</script>

<template>
  <section id="services" class="py-24 px-6 bg-white dark:bg-[#3E241A] relative border-t-2 border-b-2 border-retro-pink dark:border-retro-pink transition-colors duration-300">
    <div class="max-w-7xl mx-auto">
      <div class="text-center mb-16">
        <h2 class="text-5xl md:text-6xl text-retro-chocolate dark:text-retro-cream mb-8 drop-shadow-sm transition-colors">Nos Prestations</h2>
        
        <div class="max-w-4xl mx-auto font-body text-retro-chocolate dark:text-retro-cream transition-colors text-center">
          <div class="inline-flex items-center justify-center gap-3 text-2xl md:text-3xl font-display mb-4">
            <Flag :size="32" class="fill-retro-red text-retro-red dark:fill-retro-red" />
            <h3 class="uppercase tracking-wide">Exceptions / Races Techniques (voir ci-dessous)</h3>
          </div>
          <div class="space-y-2 text-lg md:text-xl font-medium opacity-90 uppercase">
            <p>
              COCKER / SPRINGER : ÉPILATION OU COUPE CISEAUX SPÉCIFIQUE. 
              <span class="font-bold ml-1">À PARTIR DE 65 €</span>
            </p>
            <p>
              SPITZ / TYPE NORDIQUE : DÉBOURRAGE SPÉCIFIQUE DU SOUS-POIL. 
              <span class="font-bold ml-1">À PARTIR DE 60 €</span>
            </p>
          </div>
        </div>
      </div>

      <!-- Pricing Table -->
      <div class="mb-24 overflow-x-auto pb-4">
        <table class="w-full min-w-[800px] border-collapse bg-retro-cream dark:bg-[#523122] shadow-neo dark:shadow-[6px_6px_0px_0px_#FDF5E6] border-4 border-retro-chocolate dark:border-retro-cream text-center relative z-10 transition-colors duration-300">
          <thead>
            <tr class="bg-retro-yellow text-retro-chocolate border-b-4 border-retro-chocolate dark:border-retro-cream font-display text-xl transition-colors duration-300">
              <th class="p-6 border-r-4 border-retro-chocolate dark:border-retro-cream uppercase tracking-wider">Forfait</th>
              <th class="p-6 border-r-4 border-retro-chocolate dark:border-retro-cream">
                <div class="uppercase tracking-wider">Petits</div>
                <div class="text-sm font-body opacity-80 mt-1">(- 10kg)</div>
              </th>
              <th class="p-6 border-r-4 border-retro-chocolate dark:border-retro-cream">
                <div class="uppercase tracking-wider">Moyens</div>
                <div class="text-sm font-body opacity-80 mt-1">(10-20kg)</div>
              </th>
              <th class="p-6 border-r-4 border-retro-chocolate dark:border-retro-cream">
                <div class="uppercase tracking-wider">Grands</div>
                <div class="text-sm font-body opacity-80 mt-1">(20-40kg)</div>
              </th>
              <th class="p-6">
                <div class="uppercase tracking-wider">Géants</div>
                <div class="text-sm font-body opacity-80 mt-1">(+ 40kg)</div>
              </th>
            </tr>
          </thead>
          <tbody class="font-body text-retro-chocolate dark:text-retro-cream font-bold text-lg">
            <!-- Entretien -->
            <tr class="border-b-4 border-retro-chocolate dark:border-retro-cream hover:bg-black/5 dark:hover:bg-white/5 transition-colors">
              <td class="p-6 border-r-4 border-retro-chocolate dark:border-retro-cream font-display flex flex-col md:flex-row items-center justify-center gap-3">
                <span class="p-2 bg-retro-blue text-white rounded-full"><Droplets :size="24" /></span>
                ENTRETIEN
              </td>
              <td class="p-6 border-r-4 border-retro-chocolate dark:border-retro-cream">À PARTIR DE 30 €</td>
              <td class="p-6 border-r-4 border-retro-chocolate dark:border-retro-cream">À PARTIR DE 40 €</td>
              <td class="p-6 border-r-4 border-retro-chocolate dark:border-retro-cream">À PARTIR DE 55 €</td>
              <td class="p-6">À PARTIR DE 85 €</td>
            </tr>
            <!-- Tonte -->
            <tr class="border-b-4 border-retro-chocolate dark:border-retro-cream bg-white/50 dark:bg-black/20 hover:bg-black/5 dark:hover:bg-white/5 transition-colors">
              <td class="p-6 border-r-4 border-retro-chocolate dark:border-retro-cream font-display flex flex-col md:flex-row items-center justify-center gap-3">
                <span class="p-2 bg-retro-pink text-white rounded-full"><Settings2 :size="24" class="rotate-90" /></span>
                TONTE
              </td>
              <td class="p-6 border-r-4 border-retro-chocolate dark:border-retro-cream">À PARTIR DE 38 €</td>
              <td class="p-6 border-r-4 border-retro-chocolate dark:border-retro-cream">À PARTIR DE 48 €</td>
              <td class="p-6 border-r-4 border-retro-chocolate dark:border-retro-cream">À PARTIR DE 68 €</td>
              <td class="p-6">À PARTIR DE 95 €</td>
            </tr>
            <!-- Coupe / Epilation -->
            <tr class="border-b-4 border-retro-chocolate dark:border-retro-cream last:border-b-0 hover:bg-black/5 dark:hover:bg-white/5 transition-colors">
              <td class="p-6 border-r-4 border-retro-chocolate dark:border-retro-cream font-display flex flex-col md:flex-row items-center justify-center gap-3">
                <span class="p-2 bg-retro-red text-white rounded-full"><Scissors :size="24" /></span>
                COUPE / EPILATION
              </td>
              <td class="p-6 border-r-4 border-retro-chocolate dark:border-retro-cream">À PARTIR DE 48 €</td>
              <td class="p-6 border-r-4 border-retro-chocolate dark:border-retro-cream">À PARTIR DE 58 €</td>
              <td class="p-6 border-r-4 border-retro-chocolate dark:border-retro-cream">À PARTIR DE 78 €</td>
              <td class="p-6">SUR DEVIS<br><span class="text-sm font-normal opacity-80">(BASE DE 40€/H)</span></td>
            </tr>
          </tbody>
        </table>
      </div>
      
      <div class="text-center mb-16">
         <!-- Section title for the details if needed, but not required based on the design. -->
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
