<script setup lang="ts">
import { computed } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { ArrowLeft, Calendar, Clock, AlertTriangle } from 'lucide-vue-next';
import { services } from '../data/services';

const route = useRoute();
const router = useRouter();

const service = computed(() => {
  return services.find(s => s.id === route.params.id);
});

const goBack = () => {
  router.back();
};
</script>

<template>
  <div class="pt-24 pb-16 px-6 md:px-12 max-w-5xl mx-auto min-h-[80vh]">
    <button 
      @click="goBack" 
      class="flex items-center gap-2 text-retro-chocolate dark:text-retro-cream hover:text-retro-red dark:hover:text-retro-yellow transition-colors mb-8 font-bold"
    >
      <ArrowLeft :size="20" />
      Retour
    </button>

    <div v-if="service" class="bg-white dark:bg-[#3E241A] rounded-[3rem] p-8 md:p-12 border-2 border-retro-chocolate dark:border-retro-cream shadow-neo dark:shadow-[8px_8px_0px_0px_#FDF5E6] relative overflow-hidden transition-colors duration-300">
      
      <!-- Decorative Background -->
      <div class="absolute top-0 right-0 w-64 h-64 bg-retro-yellow/20 dark:bg-retro-yellow/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>

      <div class="relative z-10">
        <div class="flex flex-col md:flex-row gap-8 items-start mb-10">
          <div class="w-24 h-24 bg-retro-yellow dark:bg-retro-crea rounded-2xl flex items-center justify-center border-2 border-retro-chocolate dark:border-retro-cream shadow-[4px_4px_0px_0px_#4B2C20] dark:shadow-[4px_4px_0px_0px_#FDF5E6] shrink-0">
            <component :is="service.icon" :size="48" class="text-retro-chocolate" stroke-width="2" />
          </div>
          
          <div>
            <h1 class="font-display text-4xl md:text-6xl text-retro-chocolate dark:text-retro-cream mb-4">{{ service.title }}</h1>
            <div class="flex items-center gap-3">
              <span class="text-retro-red dark:text-retro-yellow font-bold text-3xl font-body transition-colors">{{ service.price }}</span>
              <div class="flex items-center gap-2 text-retro-chocolate/60 dark:text-retro-cream/60 font-body text-lg font-medium italic transition-colors">
                <Clock :size="20" />
                <span>{{ service.duration }}</span>
              </div>
            </div>
          </div>
        </div>

        <div class="prose prose-lg max-w-none mb-8 text-retro-chocolate/80 dark:text-retro-cream/80 font-body leading-relaxed">
          <p class="text-xl font-bold mb-4">{{ service.shortDescription }}</p>
          <p>{{ service.longDescription }}</p>
        </div>

        <!-- Section Spécifique Samoyède : Tableau & Conditions -->
        <div v-if="service.id === 'samoyede'" class="mb-12">
          <!-- Pricing Table -->
          <div class="overflow-x-auto pb-4 mb-8">
            <table class="w-full min-w-[700px] border-collapse bg-retro-cream dark:bg-[#523122] shadow-neo dark:shadow-[6px_6px_0px_0px_#FDF5E6] border-4 border-retro-chocolate dark:border-retro-cream text-center relative z-10 transition-colors duration-300">
              <thead>
                <tr class="bg-retro-yellow text-retro-chocolate border-b-4 border-retro-chocolate dark:border-retro-cream font-display text-lg md:text-xl transition-colors duration-300">
                  <th class="p-5 border-r-4 border-retro-chocolate dark:border-retro-cream uppercase tracking-wider text-left">Formule / Fréquence</th>
                  <th class="p-5 border-r-4 border-retro-chocolate dark:border-retro-cream">
                    <div class="uppercase tracking-wider">Petit Samoyède</div>
                    <div class="text-xs font-body font-normal opacity-80 mt-1">Gabarit réduit</div>
                  </th>
                  <th class="p-5">
                    <div class="uppercase tracking-wider">Grand Samoyède</div>
                    <div class="text-xs font-body font-normal opacity-80 mt-1">Grand gabarit / gros débourrage</div>
                  </th>
                </tr>
              </thead>
              <tbody class="font-body text-retro-chocolate dark:text-retro-cream font-bold text-base md:text-lg">
                <!-- 1. Remise à neuf -->
                <tr class="border-b-4 border-retro-chocolate dark:border-retro-cream hover:bg-black/5 dark:hover:bg-white/5 transition-colors">
                  <td class="p-5 border-r-4 border-retro-chocolate dark:border-retro-cream text-left">
                    <div class="font-display text-lg text-retro-red dark:text-retro-yellow">1. Premier Toilettage & Remise à Neuf</div>
                    <div class="text-xs font-normal opacity-80 mt-1">1ère visite ou si le précédent toilettage remonte à plus de 4 mois</div>
                    <div class="inline-block mt-2 px-2.5 py-1 bg-retro-yellow/40 dark:bg-black/30 rounded text-xs font-semibold">
                      Tarif : 60 € / heure + 12 € de soin
                    </div>
                  </td>
                  <td class="p-5 border-r-4 border-retro-chocolate dark:border-retro-cream">
                    <div class="text-2xl font-display">environ 162 €</div>
                    <div class="text-xs font-normal opacity-80 mt-1">Base d'env. 2h30 + soin</div>
                  </td>
                  <td class="p-5">
                    <div class="text-2xl font-display">environ 222 €</div>
                    <div class="text-xs font-normal opacity-80 mt-1">Base d'env. 3h30 + soin</div>
                  </td>
                </tr>

                <!-- 2. Entretien 3 mois -->
                <tr class="border-b-4 border-retro-chocolate dark:border-retro-cream bg-white/40 dark:bg-black/20 hover:bg-black/5 dark:hover:bg-white/5 transition-colors">
                  <td class="p-5 border-r-4 border-retro-chocolate dark:border-retro-cream text-left">
                    <div class="font-display text-lg text-retro-chocolate dark:text-retro-cream">2. Entretien tous les 3 mois max</div>
                    <div class="text-xs font-normal opacity-80 mt-1">
                      4 visites / an • <span class="text-retro-red dark:text-retro-yellow font-semibold">Soin profond 12 € inclus</span>
                    </div>
                  </td>
                  <td class="p-5 border-r-4 border-retro-chocolate dark:border-retro-cream">
                    <div class="text-3xl font-display text-retro-red dark:text-retro-yellow">80 €</div>
                    <div class="text-xs font-normal opacity-80 mt-1">Par visite</div>
                  </td>
                  <td class="p-5">
                    <div class="text-3xl font-display text-retro-red dark:text-retro-yellow">115 €</div>
                    <div class="text-xs font-normal opacity-80 mt-1">Par visite</div>
                  </td>
                </tr>

                <!-- 3. Entretien 4 mois -->
                <tr class="last:border-b-0 hover:bg-black/5 dark:hover:bg-white/5 transition-colors">
                  <td class="p-5 border-r-4 border-retro-chocolate dark:border-retro-cream text-left">
                    <div class="font-display text-lg text-retro-chocolate dark:text-retro-cream">3. Entretien tous les 4 mois max</div>
                    <div class="text-xs font-normal opacity-80 mt-1">
                      3 visites / an • <span class="text-retro-red dark:text-retro-yellow font-semibold">Soin profond 12 € inclus</span>
                    </div>
                  </td>
                  <td class="p-5 border-r-4 border-retro-chocolate dark:border-retro-cream">
                    <div class="text-3xl font-display text-retro-red dark:text-retro-yellow">100 €</div>
                    <div class="text-xs font-normal opacity-80 mt-1">Par visite</div>
                  </td>
                  <td class="p-5">
                    <div class="text-3xl font-display text-retro-red dark:text-retro-yellow">150 €</div>
                    <div class="text-xs font-normal opacity-80 mt-1">Par visite</div>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          <!-- Conditions Callout -->
          <div class="p-6 bg-retro-yellow/20 dark:bg-[#4A281E] border-2 border-retro-chocolate dark:border-retro-cream rounded-2xl shadow-neo dark:shadow-[4px_4px_0px_0px_#FDF5E6]">
            <div class="flex items-start gap-4">
              <div class="p-2.5 bg-retro-red text-retro-cream rounded-xl shrink-0 mt-0.5 shadow-sm">
                <AlertTriangle :size="24" />
              </div>
              <div>
                <h4 class="font-display text-xl text-retro-chocolate dark:text-retro-yellow mb-2">
                  Conditions d'application des forfaits d'entretien
                </h4>
                <p class="font-body text-sm md:text-base text-retro-chocolate/90 dark:text-retro-cream/90 leading-relaxed">
                  Ces tarifs privilégiés sont valables uniquement si la fréquence d'entretien est strictement respectée. Dès lors que le délai de 4 mois est dépassé, le sous-poil se densifie à nouveau. Le chien sort alors du cadre du forfait d'entretien et la séance est facturée au tarif « Remise à Neuf ».
                </p>
              </div>
            </div>
          </div>
        </div>

        <div class="flex justify-center md:justify-end">
          <router-link 
            :to="{ 
              name: 'request-appointment', 
              query: { 
                service: service.title, 
                type: service.type,
                breed: service.id === 'samoyede' ? 'Samoyède' : undefined 
              } 
            }"
            class="bg-retro-red text-retro-cream font-bold text-xl py-4 px-10 rounded-full border-2 border-retro-chocolate dark:border-retro-cream shadow-[6px_6px_0px_0px_#4B2C20] dark:shadow-[6px_6px_0px_0px_#FDF5E6] hover:shadow-none hover:translate-x-1 hover:translate-y-1 transition-all duration-200 flex items-center gap-3"
          >
            <Calendar />
            Demander RDV
          </router-link>
        </div>
      </div>
    </div>

    <div v-else class="text-center py-20">
      <h2 class="font-display text-3xl text-retro-chocolate dark:text-retro-cream mb-4">Service introuvable</h2>
      <p class="mb-8 text-retro-chocolate/70 dark:text-retro-cream/70">Le service que vous recherchez n'existe pas.</p>
      <router-link to="/" class="underline text-retro-red dark:text-retro-yellow font-bold">Retour à l'accueil</router-link>
    </div>
  </div>
</template>
