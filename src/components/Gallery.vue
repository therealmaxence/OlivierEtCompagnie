<script setup lang="ts">
import { resolvePath } from '../utils/path';

interface GalleryImage {
  url: string;
  alt: string;
}

const images: GalleryImage[] = [
  { url: resolvePath('saloon_pictures/tall_black_dog.jpeg'), alt: 'Grand chien noir' },
  { url: 'https://images.unsplash.com/photo-1611173622933-91942d394b04?q=80&w=1170&auto=format&fit=crop', alt: 'Intérieur du salon de toilettage' },
  { url: resolvePath('saloon_pictures/spitz_dog.jpeg'), alt: 'Chien spitz' },
  { url: resolvePath('saloon_pictures/dog_with_groomer.jpeg'), alt: 'Toilettage de chien avec le toiletteur' },
  { url: resolvePath('saloon_pictures/small_white_dog.jpeg'), alt: 'Petit chien blanc' },
  { url: resolvePath('saloon_pictures/medium_grey_dog.jpeg'), alt: 'Chien beige sur la table de toilettage' },
];
</script>

<template>
  <section id="gallery" class="py-24 px-6 bg-retro-cream dark:bg-retro-chocolate transition-colors duration-300">
    <div class="max-w-7xl mx-auto">
      <div class="mb-16 flex flex-col md:flex-row justify-between items-center md:items-end gap-6">
        <div class="text-center md:text-left">
          <h2 class="text-5xl md:text-6xl text-retro-chocolate dark:text-retro-cream mb-4 transition-colors">La Galerie</h2>
          <p class="text-xl text-retro-chocolate/70 dark:text-retro-cream/70 font-body transition-colors">Votre boule de poils pourrait être le prochain modèle de notre galerie ! ;-)</p>
        </div>
        <div class="hidden md:block w-32 h-1 bg-retro-chocolate dark:bg-retro-cream rounded-full transition-colors"></div>
      </div>

      <!-- Masonry Columns Layout showing full image sizes without crop -->
      <div class="columns-1 sm:columns-2 lg:columns-3 gap-6">
        <div v-for="(img, index) in images" :key="index" 
             class="break-inside-avoid mb-6 rounded-[2rem] overflow-hidden border-2 border-retro-chocolate dark:border-retro-cream shadow-neo dark:shadow-[6px_6px_0px_0px_#FDF5E6] group relative transition-all">
          <img 
            :src="img.url" 
            :alt="img.alt" 
            class="w-full h-auto block transition-transform duration-500 ease-out group-hover:scale-105" 
            loading="lazy" 
          />
          <div class="absolute inset-0 bg-retro-chocolate/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"></div>
        </div>
      </div>
    </div>
  </section>
</template>
