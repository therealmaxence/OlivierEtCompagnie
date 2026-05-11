<script setup lang="ts">
import { computed } from 'vue';
import { SITE_INFO } from '../data/siteInfo';

const resolvePath = (path: string) => {
  const base = import.meta.env.BASE_URL;
  // If base ends with slash and path starts with slash, remove one slash
  if (base.endsWith('/') && path.startsWith('/')) {
    return base + path.slice(1);
  }
  return base + path;
};

const originalLogoPath = resolvePath('images_assets/main_icon.png');

const currentLogo = computed(() => {
  const now = new Date();
  const month = now.getMonth() + 1; // 1-12
  const day = now.getDate();


  // 🎂 Birthday (Placeholder: Oct 15)
  if (month === 10 && day === 15) return resolvePath('images_assets/main_icon_birthday.png');

  // 🎄 Christmas (Dec 1 - Dec 31)
  if (month === 12) return resolvePath('images_assets/main_icon_xmas.png');

  // 🎃 Halloween (Oct 20 - Oct 31)
  if (month === 10 && day >= 20) return resolvePath('images_assets/main_icon_halloween.png');

  // 💘 Valentine (Feb 10 - Feb 14)
  if (month === 2 && day >= 10 && day <= 14) return resolvePath('images_assets/main_icon_valentine.png');

  // ☀️ Summer (Jun 21 - Sep 20)
  if ((month === 6 && day >= 21) || (month === 7) || (month === 8) || (month === 9 && day <= 20)) {
    return resolvePath('images_assets/main_icon_summer.png');
  }

  // 🍂 Autumn (Sep 21 - Dec 20)
  if ((month === 9 && day >= 21) || (month === 10) || (month === 11) || (month === 12 && day <= 20)) {
    return resolvePath('images_assets/main_icon_autumn.png');
  }

  // ❄️ Winter (Dec 21 - Mar 20)
  if ((month === 12 && day >= 21) || (month === 1) || (month === 2) || (month === 3 && day <= 20)) {
    return resolvePath('images_assets/main_icon_winter.png');
  }

  // 🌸 Spring (Mar 21 - Jun 20)
  if ((month === 3 && day >= 21) || (month === 4) || (month === 5) || (month === 6 && day <= 20)) {
    return resolvePath('images_assets/main_icon_spring.png');
  }

  // Default
  return originalLogoPath;
});
</script>

<template>
  <section class="min-h-[90vh] flex flex-col items-center justify-center bg-retro-cream dark:bg-retro-chocolate text-center px-6 py-20 md:px-12 md:py-32 relative overflow-hidden transition-colors duration-300">
    <!-- Decorative background blobs & shapes -->
    <div class="absolute top-10 left-[-50px] w-48 h-48 bg-retro-pink rounded-full opacity-60 blur-3xl animate-float-slow"></div>
    <div class="absolute bottom-10 right-[-50px] w-72 h-72 bg-retro-blue dark:bg-retro-red rounded-full opacity-30 blur-3xl animate-float-reverse"></div>
    
    <!-- Retro Flower/Star SVG Top Right -->
    <svg class="absolute top-20 right-10 w-24 h-24 text-retro-red dark:text-retro-yellow opacity-40 animate-spin-slow" viewBox="0 0 100 100" fill="currentColor">
      <path d="M50 0 C60 30 90 40 100 50 C90 60 60 70 50 100 C40 70 10 60 0 50 C10 40 40 30 50 0 Z" />
    </svg>

    <!-- Retro Wave SVG Bottom Left -->
    <svg class="absolute bottom-32 left-10 w-32 h-32 text-retro-chocolate dark:text-retro-cream opacity-20 animate-wiggle" viewBox="0 0 100 100" fill="currentColor">
       <path d="M10,50 Q30,30 50,50 T90,50" stroke="currentColor" stroke-width="12" stroke-linecap="round" fill="none"/>
       <path d="M10,70 Q30,50 50,70 T90,70" stroke="currentColor" stroke-width="12" stroke-linecap="round" fill="none"/>
    </svg>

    <div class="relative z-10 animate-fade-in-up max-w-5xl mx-auto">
      <div class="group relative w-40 h-40 md:w-56 md:h-56 mx-auto mb-10">
        <!-- Funky border shape behind logo -->
        <div class="absolute inset-0 bg-retro-yellow rounded-[3rem] rotate-6 group-hover:rotate-12 transition-transform duration-500 shadow-neo-lg"></div>
        <div class="absolute inset-0 bg-retro-chocolate dark:bg-retro-cream rounded-[3rem] -rotate-3 group-hover:rotate-0 transition-transform duration-500 overflow-hidden border-4 border-retro-chocolate dark:border-retro-cream">
           <img :src="currentLogo" :alt="`Logo ${SITE_INFO.name}`" class="absolute inset-0 w-full h-full object-cover" />
           <img v-if="currentLogo !== originalLogoPath" :src="originalLogoPath" aria-hidden="true" class="absolute inset-0 w-full h-full object-cover animate-fade-out-logo pointer-events-none" />
        </div>
      </div>
      
      <h1 class="text-6xl md:text-8xl lg:text-9xl mb-8 text-retro-chocolate dark:text-retro-cream leading-[0.9] transition-all duration-300 drop-shadow-retro-light-lg dark:drop-shadow-retro-lg transform -rotate-2 hover:rotate-0 hover:scale-105 cursor-default">
        Olivier <br class="md:hidden" /> <span class="text-retro-red dark:text-retro-yellow font-serif italic mx-2">&</span> Compagnie
      </h1>
      
      <h2 class="text-xl md:text-3xl font-body text-retro-chocolate/90 dark:text-retro-cream/90 max-w-3xl mx-auto mb-14 font-medium tracking-wide transition-colors">
        Salon de Toilettage Canin à Culoz <br>
        <span class="inline-block mt-2 px-4 py-1 bg-retro-red text-retro-cream -rotate-1 text-lg md:text-xl rounded-lg shadow-sm">Ambiance colorée • Soins d'exception</span>
      </h2>

      <div class="flex flex-col md:flex-row gap-6 justify-center items-center">
        <a href="#services" class="bg-retro-yellow text-retro-chocolate font-bold text-xl py-5 px-12 rounded-full border-2 border-retro-chocolate shadow-neo dark:shadow-[6px_6px_0px_0px_#FDF5E6] transition-all duration-200 hover:shadow-none dark:hover:shadow-none hover:translate-x-1 hover:translate-y-1">
          Découvrir les Soins
        </a>
        <a href="#gallery" class="group bg-transparent text-retro-chocolate dark:text-retro-cream font-bold text-xl py-5 px-12 rounded-full border-2 border-retro-chocolate dark:border-retro-cream hover:bg-retro-chocolate hover:text-retro-cream dark:hover:bg-retro-cream dark:hover:text-retro-chocolate shadow-neo dark:shadow-[6px_6px_0px_0px_#FDF5E6] transition-all duration-200 hover:shadow-none dark:hover:shadow-none hover:translate-x-1 hover:translate-y-1">
          <span class="inline-block group-hover:animate-wiggle">Voir la Galerie</span>
        </a>
      </div>
    </div>
  </section>
</template>

<style scoped>
@keyframes fade-in-up {
  0% { opacity: 0; transform: translateY(40px); }
  100% { opacity: 1; transform: translateY(0); }
}
.animate-fade-in-up {
  animation: fade-in-up 1.5s cubic-bezier(0.16, 1, 0.3, 1) forwards;
}

@keyframes fade-out-logo {
  0%, 40% { opacity: 1; }
  100% { opacity: 0; }
}
.animate-fade-out-logo {
  animation: fade-out-logo 5s ease-in-out forwards;
}
</style>
