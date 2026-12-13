<script setup lang="ts">
import ServiceCard from './ServiceCard.vue';
import { services } from '../data/services';
import { Droplets, Settings2, Scissors } from 'lucide-vue-next';
</script>

<template>
  <section id="services" class="py-24 px-6 bg-retro-yellow/10 dark:bg-[#2A1810] relative border-t-2 border-b-2 border-retro-pink dark:border-retro-pink transition-colors duration-300">
    <div class="max-w-7xl mx-auto">
      <div class="text-center mb-16">
        <h2 class="text-5xl md:text-6xl text-retro-chocolate dark:text-retro-cream mb-8 drop-shadow-sm transition-colors">Nos Prestations</h2>
        <p class="text-lg md:text-xl text-retro-chocolate dark:text-retro-cream max-w-3xl mx-auto transition-colors duration-300">
          Découvrez nos services de toilettage idéaux pour votre compagnon à quatre pattes, adaptés à toutes les tailles et besoins.
        </p>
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
              <td class="p-6 border-r-4 border-retro-chocolate dark:border-retro-cream">À PARTIR DE 40 €</td>
              <td class="p-6 border-r-4 border-retro-chocolate dark:border-retro-cream">À PARTIR DE 50 €</td>
              <td class="p-6 border-r-4 border-retro-chocolate dark:border-retro-cream">À PARTIR DE 70 €</td>
              <td class="p-6">À PARTIR DE 95 €</td>
            </tr>
            <!-- Coupe -->
            <tr class="border-b-4 border-retro-chocolate dark:border-retro-cream last:border-b-0 hover:bg-black/5 dark:hover:bg-white/5 transition-colors">
              <td class="p-6 border-r-4 border-retro-chocolate dark:border-retro-cream font-display flex flex-col md:flex-row items-center justify-center gap-3">
                <span class="p-2 bg-retro-red text-white rounded-full"><Scissors :size="24" /></span>
                COUPE
              </td>
              <td class="p-6 border-r-4 border-retro-chocolate dark:border-retro-cream">À PARTIR DE 50 €</td>
              <td class="p-6 border-r-4 border-retro-chocolate dark:border-retro-cream">À PARTIR DE 60 €</td>
              <td class="p-6 border-r-4 border-retro-chocolate dark:border-retro-cream">À PARTIR DE 80 €</td>
              <td class="p-6">SUR DEVIS<br><span class="text-sm font-normal opacity-80">(BASE DE 40€/H)</span></td>
            </tr>
          </tbody>
        </table>
      </div>
      
      <!-- Loyalty & SPA highlights -->
      <div class="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6 mb-16">
        <!-- Loyalty Card Announcement -->
        <div class="bg-retro-yellow dark:bg-[#523122] text-retro-chocolate dark:text-retro-cream p-6 rounded-2xl border-2 border-retro-chocolate dark:border-retro-cream shadow-neo dark:shadow-[4px_4px_0px_0px_#FDF5E6] flex items-center gap-4 text-left transition-transform hover:-translate-y-1 duration-300">
          <span class="text-4xl shrink-0">🎁</span>
          <div>
            <h4 class="font-display text-xl tracking-wide text-retro-chocolate dark:text-retro-yellow">Carte de Fidélité</h4>
            <p class="font-body text-sm font-semibold opacity-90 mt-1">Pour récompenser votre fidélité, bénéficiez de <strong class="text-retro-red dark:text-retro-yellow font-display text-lg">-50%</strong> sur la 10ème séance de toilettage de votre compagnon !</p>
          </div>
        </div>
        
        <!-- Adoption Refuge Announcement -->
        <div class="bg-retro-pink dark:bg-[#4A281E] text-retro-chocolate dark:text-retro-cream p-6 rounded-2xl border-2 border-retro-chocolate dark:border-retro-cream shadow-neo dark:shadow-[4px_4px_0px_0px_#FDF5E6] flex items-center gap-4 text-left transition-transform hover:-translate-y-1 duration-300">
          <span class="text-4xl shrink-0">🐾</span>
          <div>
            <h4 class="font-display text-xl tracking-wide text-retro-chocolate dark:text-retro-yellow">Adoption en Refuge</h4>
            <p class="font-body text-sm font-semibold opacity-90 mt-1">Bénéficiez de <strong class="text-retro-red dark:text-retro-yellow font-display text-lg">-10%</strong> sur tous nos soins si votre compagnon a été adopté en refuge, sur présentation du contrat d'adoption !</p>
          </div>
        </div>
      </div>
      
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        <ServiceCard 
          v-for="service in services" 
          :key="service.title" 
          v-bind="service" 
        />
      </div>
    </div>
  </section>
</template>
