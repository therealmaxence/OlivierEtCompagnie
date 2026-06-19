<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue';
import { resolvePath } from '../utils/path';

interface GalleryImage {
  url: string;
  alt: string;
  class: string;
  objectPosition?: 'object-top' | 'object-center' | 'object-bottom';
}

const images: GalleryImage[] = [
  { url: 'https://images.unsplash.com/photo-1611173622933-91942d394b04?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', alt: 'Vintage Salon Interior', class: 'md:col-span-1 md:row-span-1' },
  { url: resolvePath('saloon_pictures/spitz_dog.jpeg'), alt: 'Chien spitz', class: 'md:col-span-1 md:row-span-1', objectPosition: 'object-center' },
  { url: resolvePath('saloon_pictures/tall_black_dog.jpeg'), alt: 'Grand chien noir', class: 'md:col-span-2 md:row-span-2', objectPosition: 'object-top' },
  { url: resolvePath('saloon_pictures/dog_with_groomer.jpeg'), alt: 'Toilettage de chien', class: 'md:col-span-1 md:row-span-2', objectPosition: 'object-top' },
  { url: resolvePath('saloon_pictures/small_white_dog.jpeg'), alt: 'Petit chien blanc', class: 'md:col-span-1 md:row-span-1', objectPosition: 'object-top' },
  { url: 'https://images.unsplash.com/photo-1617650927620-7fa98f5c9d5e?q=80&w=1171&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', alt: 'Retro Tools', class: 'md:col-span-2 md:row-span-1' },
  { url: resolvePath('saloon_pictures/medium_grey_dog.jpeg'), alt: 'Chien gris moyen', class: 'md:col-span-1 md:row-span-1', objectPosition: 'object-top' },
];

const imageRefs = ref<HTMLImageElement[]>([]);

const handleParallax = () => {
  const viewHeight = window.innerHeight;
  imageRefs.value.forEach((img) => {
    if (!img) return;
    const rect = img.getBoundingClientRect();
    if (rect.bottom >= 0 && rect.top <= viewHeight) {
      const totalRange = viewHeight + rect.height;
      const progress = (viewHeight - rect.top) / totalRange;
      const clampedProgress = Math.max(0, Math.min(1, progress));
      // Shift translation downward to keep heads visible (0px to +20px range)
      const translation = 10 + (clampedProgress - 0.5) * -20;
      img.style.setProperty('--parallax-y', `${translation}px`);
    }
  });
};

onMounted(() => {
  window.addEventListener('scroll', handleParallax, { passive: true });
  // Set initial position
  setTimeout(handleParallax, 50);
});

onUnmounted(() => {
  window.removeEventListener('scroll', handleParallax);
});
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

      <div class="grid grid-cols-1 md:grid-cols-4 gap-6 auto-rows-[250px] grid-flow-dense">
        <div v-for="(img, index) in images" :key="index" 
             :class="['rounded-[2rem] overflow-hidden border-2 border-retro-chocolate dark:border-retro-cream shadow-neo dark:shadow-[6px_6px_0px_0px_#FDF5E6] group relative transition-all', img.class]">
          <img 
            :ref="(el) => { if (el) imageRefs[index] = el as any }"
            :src="img.url" 
            :alt="img.alt" 
            :class="['w-full h-full object-cover parallax-img', img.objectPosition || 'object-center']" 
            loading="lazy" 
          />
          <div class="absolute inset-0 bg-retro-chocolate/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.parallax-img {
  transform: scale(1.2) translateY(var(--parallax-y, 0px));
  will-change: transform;
  transition: transform 0.15s cubic-bezier(0.25, 0.46, 0.45, 0.94);
}
.group:hover .parallax-img {
  transform: scale(1.28) translateY(var(--parallax-y, 0px));
}
</style>
