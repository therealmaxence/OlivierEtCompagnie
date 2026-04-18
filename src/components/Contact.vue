<script setup lang="ts">
import { Phone, Mail, Instagram, Facebook, MapPin } from 'lucide-vue-next';
import { SITE_INFO } from '../data/siteInfo';
</script>

<template>
  <section id="contact" class="py-24 px-6 bg-retro-yellow/10 dark:bg-[#2A1810] transition-colors duration-300">
    <div class="max-w-6xl mx-auto bg-retro-cream dark:bg-retro-chocolate rounded-[3rem] border-2 border-retro-chocolate dark:border-retro-cream shadow-neo dark:shadow-[6px_6px_0px_0px_#FDF5E6] overflow-hidden flex flex-col md:flex-row transition-all duration-300">
      <!-- Info Column -->
      <div class="p-10 md:p-16 md:w-1/2 flex flex-col justify-center">
        <h2 class="text-4xl md:text-5xl text-retro-chocolate dark:text-retro-cream mb-10 transition-colors">Restons en contact</h2>
        
        <div class="space-y-8 font-body text-lg text-retro-chocolate dark:text-retro-cream">
          <a :href="`tel:${SITE_INFO.phoneCompact}`" class="flex items-center gap-4 hover:translate-x-2 transition-transform group">
             <div class="w-12 h-12 shrink-0 bg-retro-yellow dark:bg-retro-chocolate dark:text-retro-yellow rounded-full flex items-center justify-center border-2 border-retro-chocolate dark:border-retro-cream group-hover:shadow-[2px_2px_0px_0px_#4B2C20] dark:group-hover:shadow-[2px_2px_0px_0px_#FDF5E6] transition-shadow">
               <Phone :size="20" />
             </div>
             <span class="font-semibold">{{ SITE_INFO.phone }}</span>
          </a>

          <a :href="`mailto:${SITE_INFO.email}`" class="flex items-center gap-4 hover:translate-x-2 transition-transform group">
             <div class="w-12 h-12 shrink-0 bg-retro-red dark:bg-retro-chocolate dark:text-retro-red rounded-full flex items-center justify-center border-2 border-retro-chocolate dark:border-retro-cream text-retro-cream group-hover:shadow-[2px_2px_0px_0px_#4B2C20] dark:group-hover:shadow-[2px_2px_0px_0px_#FDF5E6] transition-shadow">
               <Mail :size="20" />
             </div>
             <span class="font-semibold md:hidden">{{ SITE_INFO.email.substring(0, 14) }}...</span>
             <span class="font-semibold hidden md:inline">{{ SITE_INFO.email }}</span>
          </a>
          
          <a :href="`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(SITE_INFO.address)}`" target="_blank" rel="noopener noreferrer" class="flex items-center gap-4 hover:translate-x-2 transition-transform group">
             <div class="w-12 h-12 shrink-0 bg-retro-chocolate dark:bg-retro-cream rounded-full flex items-center justify-center border-2 border-retro-chocolate dark:border-retro-chocolate text-retro-cream dark:text-retro-chocolate group-hover:shadow-[2px_2px_0px_0px_#EAB308] transition-shadow">
               <MapPin :size="20" />
             </div>
             <span class="font-semibold">{{ SITE_INFO.address }}</span>
          </a>
        </div>
      </div>

      <!-- Social Club Column -->
      <div class="bg-retro-chocolate p-10 md:p-16 md:w-1/2 text-retro-cream flex flex-col justify-center items-center text-center relative overflow-hidden">
        <!-- Decorative pattern via CSS radial gradient -->
        <div class="absolute inset-0 opacity-10" style="background-image: radial-gradient(#FDF5E6 2px, transparent 2px); background-size: 20px 20px;"></div>
        
        <h3 class="text-3xl md:text-4xl font-display mb-2 relative z-10">Le Social Club</h3>
        <p class="font-body mb-10 opacity-80 relative z-10">Suivez nos aventures canines sur Instagram et Facebook</p>
        
        <div class="flex gap-6 relative z-10">
          <a :href="SITE_INFO.instagramUrl" target="_blank" rel="noopener noreferrer" class="bg-retro-yellow text-retro-chocolate p-4 rounded-full border-2 border-retro-cream hover:scale-110 hover:-rotate-6 transition-transform duration-300 shadow-[4px_4px_0px_0px_#FDF5E6]">
            <Instagram :size="32" />
          </a>
          <a :href="SITE_INFO.facebookUrl" target="_blank" rel="noopener noreferrer" class="bg-retro-red text-retro-cream p-4 rounded-full border-2 border-retro-cream hover:scale-110 hover:rotate-6 transition-transform duration-300 shadow-[4px_4px_0px_0px_#FDF5E6]">
            <Facebook :size="32" />
          </a>
        </div>
        
        <div class="mt-12 font-display text-xl tracking-wider opacity-50 relative z-10">{{ SITE_INFO.instagram }}</div>
      </div>
    </div>
  </section>
</template>
