<script setup lang="ts">
const images = [
  { url: 'https://images.unsplash.com/photo-1521590832169-ae7593fb82cf?q=80&w=800&auto=format&fit=crop', alt: 'Vintage Salon Interior', class: 'md:col-span-2 md:row-span-2' },
  { url: 'https://images.unsplash.com/photo-1516734212186-a967f81ad0d7?q=80&w=800&auto=format&fit=crop', alt: 'Grooming Dog', class: 'md:col-span-1 md:row-span-1' },
  { url: 'https://images.unsplash.com/photo-1503951914875-befbb6491842?q=80&w=800&auto=format&fit=crop', alt: 'Barber Interpretation', class: 'md:col-span-1 md:row-span-1' },
  { url: 'https://images.unsplash.com/photo-1585747860715-2ba37e788b70?q=80&w=800&auto=format&fit=crop', alt: 'Styling Hair', class: 'md:col-span-1 md:row-span-2' },
  { url: 'https://images.unsplash.com/photo-1534361960057-19889db9621e?q=80&w=800&auto=format&fit=crop', alt: 'Happy Dog', class: 'md:col-span-1 md:row-span-1' },
];
</script>

<template>
  <section id="gallery" class="py-24 px-6 bg-retro-cream dark:bg-retro-chocolate transition-colors duration-300">
    <div class="max-w-7xl mx-auto">
      <div class="mb-16 flex flex-col md:flex-row justify-between items-center md:items-end gap-6">
        <div class="text-center md:text-left">
          <h2 class="text-5xl md:text-6xl text-retro-chocolate dark:text-retro-cream mb-4 transition-colors">La Galerie</h2>
          <p class="text-xl text-retro-chocolate/70 dark:text-retro-cream/70 font-body transition-colors">Instants volés au salon</p>
        </div>
        <div class="hidden md:block w-32 h-1 bg-retro-chocolate dark:bg-retro-cream rounded-full transition-colors"></div>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-4 gap-6 auto-rows-[250px] grid-flow-dense">
        <div v-for="(img, index) in images" :key="index" 
             :class="['rounded-[2rem] overflow-hidden border-2 border-retro-chocolate dark:border-retro-cream shadow-neo dark:shadow-[6px_6px_0px_0px_#FDF5E6] group relative transition-all', img.class]">
          <img :src="img.url" :alt="img.alt" class="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" loading="lazy" />
          <div class="absolute inset-0 bg-retro-chocolate/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
        </div>
      </div>
    </div>
  </section>
</template>
