<script setup lang="ts">
import { computed } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { ArrowLeft, Calendar, Clock, AlertTriangle, Dog } from 'lucide-vue-next';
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
          <!-- 2 Cards : Petit Samoyède & Grand Samoyède (Superbe rendu mobile & desktop) -->
          <div class="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
            <!-- Card 1 : Petit Samoyède -->
            <div class="bg-retro-cream dark:bg-[#2A1810] border-2 border-retro-chocolate dark:border-retro-cream rounded-[2rem] p-6 sm:p-8 shadow-neo dark:shadow-[6px_6px_0px_0px_#FDF5E6] flex flex-col justify-between relative overflow-hidden">
              <div>
                <div class="flex items-center gap-4 mb-6">
                  <div class="w-14 h-14 bg-retro-yellow text-retro-chocolate rounded-2xl flex items-center justify-center border-2 border-retro-chocolate dark:border-retro-cream shadow-[3px_3px_0px_0px_#4B2C20] dark:shadow-[3px_3px_0px_0px_#FDF5E6] shrink-0">
                    <Dog :size="26" stroke-width="2.3" />
                  </div>
                  <div>
                    <h3 class="font-display text-2xl sm:text-3xl text-retro-chocolate dark:text-retro-cream">Petit Samoyède</h3>
                    <span class="text-xs font-bold font-body uppercase tracking-wider text-retro-chocolate/70 dark:text-retro-cream/70">Gabarit réduit</span>
                  </div>
                </div>

                <!-- 1. Remise à Neuf -->
                <div class="bg-white/70 dark:bg-black/25 border-2 border-retro-chocolate/20 dark:border-retro-cream/20 rounded-2xl p-5 mb-5 shadow-sm">
                  <div class="flex items-center justify-between gap-2 mb-1">
                    <span class="font-display text-lg text-retro-red dark:text-retro-yellow">1. Remise à Neuf</span>
                    <span class="font-display text-2xl text-retro-chocolate dark:text-retro-cream">~ 162 €</span>
                  </div>
                  <p class="text-xs font-body text-retro-chocolate/80 dark:text-retro-cream/80 mb-2">1ère visite ou si le précédent toilettage remonte à plus de 4 mois</p>
                  <div class="text-xs font-body font-semibold text-retro-chocolate/70 dark:text-retro-cream/70 bg-retro-yellow/30 dark:bg-black/40 px-2.5 py-1 rounded inline-block">
                    Base d'env. 2h30 (60 €/h + 12 € de soin)
                  </div>
                </div>

                <!-- 2. Forfaits Entretien -->
                <div class="space-y-3">
                  <div class="flex items-center justify-between">
                    <h4 class="font-display text-lg text-retro-chocolate dark:text-retro-cream">Forfaits Entretien Régulier</h4>
                    <span class="text-[11px] font-bold bg-retro-pink/20 dark:bg-retro-pink/30 text-retro-chocolate dark:text-retro-cream px-2.5 py-0.5 rounded-full border border-retro-chocolate/20 dark:border-retro-cream/20">Soin 12 € inclus</span>
                  </div>

                  <!-- 3 mois -->
                  <div class="flex items-center justify-between p-4 bg-white/50 dark:bg-black/20 rounded-xl border border-retro-chocolate/15 dark:border-retro-cream/15">
                    <div>
                      <div class="font-body font-bold text-sm text-retro-chocolate dark:text-retro-cream">Tous les 3 mois max</div>
                      <div class="text-xs text-retro-chocolate/60 dark:text-retro-cream/60">4 visites par an</div>
                    </div>
                    <div class="text-right">
                      <span class="font-display text-3xl text-retro-red dark:text-retro-yellow">80 €</span>
                      <span class="text-xs block font-body text-retro-chocolate/60 dark:text-retro-cream/60">/ visite</span>
                    </div>
                  </div>

                  <!-- 4 mois -->
                  <div class="flex items-center justify-between p-4 bg-white/50 dark:bg-black/20 rounded-xl border border-retro-chocolate/15 dark:border-retro-cream/15">
                    <div>
                      <div class="font-body font-bold text-sm text-retro-chocolate dark:text-retro-cream">Tous les 4 mois max</div>
                      <div class="text-xs text-retro-chocolate/60 dark:text-retro-cream/60">3 visites par an</div>
                    </div>
                    <div class="text-right">
                      <span class="font-display text-3xl text-retro-red dark:text-retro-yellow">100 €</span>
                      <span class="text-xs block font-body text-retro-chocolate/60 dark:text-retro-cream/60">/ visite</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <!-- Card 2 : Grand Samoyède -->
            <div class="bg-retro-cream dark:bg-[#2A1810] border-2 border-retro-chocolate dark:border-retro-cream rounded-[2rem] p-6 sm:p-8 shadow-neo dark:shadow-[6px_6px_0px_0px_#FDF5E6] flex flex-col justify-between relative overflow-hidden">
              <div>
                <div class="flex items-center gap-4 mb-6">
                  <div class="w-14 h-14 bg-retro-pink text-white rounded-2xl flex items-center justify-center border-2 border-retro-chocolate dark:border-retro-cream shadow-[3px_3px_0px_0px_#4B2C20] dark:shadow-[3px_3px_0px_0px_#FDF5E6] shrink-0">
                    <Dog :size="30" stroke-width="2.3" />
                  </div>
                  <div>
                    <h3 class="font-display text-2xl sm:text-3xl text-retro-chocolate dark:text-retro-cream">Grand Samoyède</h3>
                    <span class="text-xs font-bold font-body uppercase tracking-wider text-retro-chocolate/70 dark:text-retro-cream/70">Grand gabarit</span>
                  </div>
                </div>

                <!-- 1. Remise à Neuf -->
                <div class="bg-white/70 dark:bg-black/25 border-2 border-retro-chocolate/20 dark:border-retro-cream/20 rounded-2xl p-5 mb-5 shadow-sm">
                  <div class="flex items-center justify-between gap-2 mb-1">
                    <span class="font-display text-lg text-retro-red dark:text-retro-yellow">1. Remise à Neuf</span>
                    <span class="font-display text-2xl text-retro-chocolate dark:text-retro-cream">~ 222 €</span>
                  </div>
                  <p class="text-xs font-body text-retro-chocolate/80 dark:text-retro-cream/80 mb-2">1ère visite ou si le précédent toilettage remonte à plus de 4 mois</p>
                  <div class="text-xs font-body font-semibold text-retro-chocolate/70 dark:text-retro-cream/70 bg-retro-yellow/30 dark:bg-black/40 px-2.5 py-1 rounded inline-block">
                    Base d'env. 3h30 (60 €/h + 12 € de soin)
                  </div>
                </div>

                <!-- 2. Forfaits Entretien -->
                <div class="space-y-3">
                  <div class="flex items-center justify-between">
                    <h4 class="font-display text-lg text-retro-chocolate dark:text-retro-cream">Forfaits Entretien Régulier</h4>
                    <span class="text-[11px] font-bold bg-retro-pink/20 dark:bg-retro-pink/30 text-retro-chocolate dark:text-retro-cream px-2.5 py-0.5 rounded-full border border-retro-chocolate/20 dark:border-retro-cream/20">Soin 12 € inclus</span>
                  </div>

                  <!-- 3 mois -->
                  <div class="flex items-center justify-between p-4 bg-white/50 dark:bg-black/20 rounded-xl border border-retro-chocolate/15 dark:border-retro-cream/15">
                    <div>
                      <div class="font-body font-bold text-sm text-retro-chocolate dark:text-retro-cream">Tous les 3 mois max</div>
                      <div class="text-xs text-retro-chocolate/60 dark:text-retro-cream/60">4 visites par an</div>
                    </div>
                    <div class="text-right">
                      <span class="font-display text-3xl text-retro-red dark:text-retro-yellow">115 €</span>
                      <span class="text-xs block font-body text-retro-chocolate/60 dark:text-retro-cream/60">/ visite</span>
                    </div>
                  </div>

                  <!-- 4 mois -->
                  <div class="flex items-center justify-between p-4 bg-white/50 dark:bg-black/20 rounded-xl border border-retro-chocolate/15 dark:border-retro-cream/15">
                    <div>
                      <div class="font-body font-bold text-sm text-retro-chocolate dark:text-retro-cream">Tous les 4 mois max</div>
                      <div class="text-xs text-retro-chocolate/60 dark:text-retro-cream/60">3 visites par an</div>
                    </div>
                    <div class="text-right">
                      <span class="font-display text-3xl text-retro-red dark:text-retro-yellow">150 €</span>
                      <span class="text-xs block font-body text-retro-chocolate/60 dark:text-retro-cream/60">/ visite</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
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
