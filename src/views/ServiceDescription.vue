<script setup lang="ts">
import { computed } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { ArrowLeft, Calendar, Clock } from 'lucide-vue-next';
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

        <div class="prose prose-lg max-w-none mb-12 text-retro-chocolate/80 dark:text-retro-cream/80 font-body leading-relaxed">
          <p class="text-xl font-bold mb-4">{{ service.shortDescription }}</p>
          <p>{{ service.longDescription }}</p>
        </div>

        <div class="flex justify-center md:justify-end">
          <router-link 
            :to="{ name: 'request-appointment', query: { service: service.title, type: service.type } }"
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
