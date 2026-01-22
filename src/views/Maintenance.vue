<script setup lang="ts">
import { SITE_INFO } from '../data/siteInfo';
</script>

<template>
  <section class="min-h-screen flex flex-col items-center justify-center bg-retro-cream dark:bg-retro-chocolate text-center px-6 py-24 md:py-32 relative overflow-hidden transition-colors duration-300">
    <!-- Decorative background blobs & shapes (Reused from Hero) -->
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

    <div class="relative z-10 animate-fade-in-up max-w-4xl mx-auto">
      
      <!-- Main Icon -->
      <div class="relative z-10 animate-fade-in-up max-w-5xl mx-auto">
      <div class="group relative w-40 h-40 md:w-56 md:h-56 mx-auto mb-10">
        <!-- Funky border shape behind logo -->
        <div class="absolute inset-0 bg-retro-yellow rounded-[3rem] rotate-6 group-hover:rotate-12 transition-transform duration-500 shadow-neo-lg"></div>
        <div class="absolute inset-0 bg-retro-chocolate dark:bg-retro-cream rounded-[3rem] -rotate-3 group-hover:rotate-0 transition-transform duration-500 overflow-hidden border-4 border-retro-chocolate dark:border-retro-cream">
           <img src="/images_assets/main_icon.jpg" alt="Olivier & Compagnie Logo" class="w-full h-full object-cover transition-all duration-500" />
        </div>
      </div>
    </div>
      
      <h1 class="text-5xl md:text-7xl lg:text-8xl mb-6 text-retro-chocolate dark:text-retro-cream leading-[0.9] drop-shadow-retro-light-lg dark:drop-shadow-retro-lg transform -rotate-1 font-display">
        Site en <br/> <span class="text-retro-pink">Construction</span>
      </h1>
      
      <p class="text-xl md:text-2xl font-body text-retro-chocolate/90 dark:text-retro-cream/90 max-w-2xl mx-auto mb-10 font-medium tracking-wide">
        Le site est actuellement en cours de construction ! <br/>
        Retrouvez-nous très bientôt pour prendre soin de votre compagnon.
      </p>

      <!-- Contact Card -->
      <div class="bg-white/80 dark:bg-retro-chocolate/80 backdrop-blur-sm p-8 rounded-2xl border-2 border-retro-chocolate dark:border-retro-cream shadow-neo max-w-md md:max-w-xl mx-auto transform rotate-1 hover:rotate-0 transition-transform duration-300">
          <h3 class="text-2xl font-bold text-retro-chocolate dark:text-retro-cream mb-4 border-b-2 border-retro-pink pb-2 inline-block">Nous contacter</h3>
          <div class="space-y-4 text-left">
              <div class="flex items-center gap-3 text-retro-chocolate dark:text-retro-cream text-lg">
                  <span class="bg-retro-blue text-white p-2 rounded-full"><svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg></span>
                  <a :href="`tel:${SITE_INFO.phoneCompact}`" class="hover:text-retro-pink transition-colors font-bold">{{ SITE_INFO.phone }}</a>
              </div>
               <div class="flex items-center gap-3 text-retro-chocolate dark:text-retro-cream text-lg">
                  <span class="bg-retro-pink text-white p-2 rounded-full"><svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg></span>
                  <a :href="`mailto:${SITE_INFO.email}`" class="hover:text-retro-pink transition-colors font-bold text-sm md:text-lg break-all">{{ SITE_INFO.email }}</a>
              </div>
          </div>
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
  animation: fade-in-up 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards;
}
</style>
