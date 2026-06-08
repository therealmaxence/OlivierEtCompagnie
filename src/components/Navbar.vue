<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue';
import { Scissors, Menu, Moon, Sun } from 'lucide-vue-next';
import HamburgerMenu from './HamburgerMenu.vue';
import { useTheme } from '../composables/useTheme';
import { SITE_INFO } from '../data/siteInfo';

const isMenuOpen = ref(false);
const showSPABanner = ref(true);
const { isDark, toggleTheme } = useTheme();

const currentAnnouncementIndex = ref(0);
const announcements = [
  {
    icon: '🐾',
    text: "Bénéficiez de <strong class=\"text-retro-red dark:text-retro-yellow font-display text-lg tracking-wider\">-10%</strong> pour les animaux adoptés en refuge (sur présentation du contrat d'adoption) ! ❤️"
  },
  {
    icon: '🎁',
    text: "Nouveau : Votre fidélité récompensée ! La <strong class=\"text-retro-red dark:text-retro-yellow font-display text-lg tracking-wider\">10ème</strong> séance est à <strong class=\"text-retro-red dark:text-retro-yellow font-display text-lg tracking-wider\">-50%</strong> ! ✨"
  }
];

let intervalId: any = null;

onMounted(() => {
  intervalId = setInterval(() => {
    currentAnnouncementIndex.value = (currentAnnouncementIndex.value + 1) % announcements.length;
  }, 6000);
});

onUnmounted(() => {
  if (intervalId) clearInterval(intervalId);
});
</script>

<template>
  <!-- SPA & Loyalty Announcement Banner -->
  <div v-if="showSPABanner" class="bg-retro-pink text-retro-chocolate dark:bg-[#4A281E] dark:text-retro-cream py-3 px-10 text-center font-body font-bold text-sm md:text-base border-b-2 border-retro-chocolate dark:border-retro-cream relative z-50 select-none shadow-[0_4px_0_0_#4B2C20] dark:shadow-[0_4px_0_0_#FDF5E6] md:shadow-none dark:md:shadow-none transition-all duration-300">
    <div class="max-w-7xl mx-auto flex items-center justify-center min-h-[1.5rem]">
      <Transition name="fade" mode="out-in">
        <div :key="currentAnnouncementIndex" class="flex items-center justify-center gap-2 flex-wrap">
          <span class="inline-block animate-wiggle shrink-0">{{ announcements[currentAnnouncementIndex]?.icon }}</span>
          <span v-html="announcements[currentAnnouncementIndex]?.text"></span>
        </div>
      </Transition>
    </div>
    <button @click="showSPABanner = false" class="absolute right-3 top-1/2 -translate-y-1/2 hover:scale-110 transition-transform cursor-pointer text-retro-chocolate dark:text-retro-cream/80 opacity-70 hover:opacity-100 p-1 flex items-center justify-center" aria-label="Fermer la bannière">
      <span class="text-sm font-bold">✕</span>
    </button>
  </div>

  <nav class="sticky top-0 z-50 bg-retro-cream/95 dark:bg-retro-chocolate/95 backdrop-blur-md border-b-2 border-retro-chocolate dark:border-retro-cream py-4 px-6 md:px-12 flex justify-between items-center shadow-[0_6px_0_0_#4B2C20] dark:shadow-[0_6px_0_0_#FDF5E6] transition-all duration-300">
    <div class="flex items-center gap-3 group cursor-pointer" @click="$router.push('/')">
      <div class="bg-retro-chocolate dark:bg-retro-cream text-retro-cream dark:text-retro-chocolate p-2 rounded-full border-2 border-retro-chocolate dark:border-retro-cream transform group-hover:rotate-12 transition-transform duration-300">
        <Scissors :size="24" />
      </div>
      <span class="font-display text-xl md:text-2xl tracking-wide text-retro-chocolate dark:text-retro-cream">{{ SITE_INFO.name }}</span>
    </div>

    <!-- Desktop Menu -->
    <div class="hidden md:flex items-center gap-8 font-body font-semibold text-retro-chocolate dark:text-retro-cream">
      <router-link to="/#services" class="hover:text-retro-pink dark:hover:text-retro-pink transition-colors hover:animate-wiggle">Services</router-link>
      <router-link to="/#gallery" class="hover:text-retro-pink dark:hover:text-retro-pink transition-colors hover:animate-wiggle">Galerie</router-link>
      <router-link to="/horaires" class="hover:text-retro-pink dark:hover:text-retro-pink transition-colors hover:animate-wiggle" active-class="text-retro-red dark:text-retro-yellow animate-pulse">Horaires</router-link>
      <router-link to="/#contact" class="hover:text-retro-pink dark:hover:text-retro-pink transition-colors hover:animate-wiggle">Contact</router-link>
    </div>

    <div class="hidden md:flex items-center gap-4">
      <button @click="toggleTheme" class="p-2 text-retro-chocolate dark:text-retro-cream hover:rotate-12 transition-transform">
        <Sun v-if="isDark" :size="24" />
        <Moon v-else :size="24" />
      </button>

      <button @click="$router.push('/rendez-vous')" class="bg-retro-yellow text-retro-chocolate font-bold py-2 px-6 rounded-full border-2 border-retro-chocolate shadow-[4px_4px_0px_0px_#4B2C20] dark:shadow-[4px_4px_0px_0px_#FDF5E6] hover:shadow-none dark:hover:shadow-none hover:translate-x-1 hover:translate-y-1 transition-all duration-200">
        Demander RDV
      </button>
    </div>

    <!-- Mobile Menu Button -->
    <div class="md:hidden flex items-center gap-4">
      <button @click="toggleTheme" class="p-2 text-retro-chocolate dark:text-retro-cream hover:rotate-12 transition-transform">
        <Sun v-if="isDark" :size="24" />
        <Moon v-else :size="24" />
      </button>
      <button @click="isMenuOpen = true" class="p-2 text-retro-chocolate dark:text-retro-cream hover:bg-retro-chocolate/10 dark:hover:bg-retro-cream/10 rounded-lg transition-colors">
        <Menu :size="32" />
      </button>
    </div>

    <HamburgerMenu :is-open="isMenuOpen" @close="isMenuOpen = false" />
  </nav>
</template>

<style scoped>
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.4s ease;
}
.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>
