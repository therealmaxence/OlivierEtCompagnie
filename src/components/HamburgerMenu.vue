<script setup lang="ts">
import { X } from 'lucide-vue-next';
import { SITE_INFO } from '../data/siteInfo';

defineProps<{
  isOpen: boolean;
}>();

const emit = defineEmits<{
  (e: 'close'): void;
}>();
</script>

<template>
  <Teleport to="body">
    <transition name="fade">
      <div v-if="isOpen" class="fixed inset-0 z-[60] bg-retro-chocolate/50 dark:bg-black/50 backdrop-blur-sm" @click="emit('close')"></div>
    </transition>

    <transition name="slide">
      <div v-if="isOpen" class="fixed top-0 right-0 h-full w-[80%] max-w-sm bg-retro-cream dark:bg-retro-chocolate z-[70] shadow-[-10px_0_30px_rgba(0,0,0,0.1)] border-l-4 border-retro-chocolate dark:border-retro-cream flex flex-col p-8">
        
        <div class="flex justify-end mb-12">
          <button @click="emit('close')" class="p-2 bg-retro-chocolate dark:bg-retro-cream text-retro-cream dark:text-retro-chocolate rounded-full hover:rotate-90 transition-transform duration-300">
            <X :size="32" />
          </button>
        </div>

        <nav class="flex flex-col gap-8 items-center text-center">
          <router-link 
            to="/preview-home#services" 
            @click="emit('close')"
            class="font-display text-3xl text-retro-chocolate dark:text-retro-cream hover:text-retro-red dark:hover:text-retro-yellow transition-colors"
          >
            Services
          </router-link>
          
          <router-link 
            to="/preview-home#gallery" 
            @click="emit('close')"
            class="font-display text-3xl text-retro-chocolate dark:text-retro-cream hover:text-retro-red dark:hover:text-retro-yellow transition-colors"
          >
            Galerie
          </router-link>
          
          <router-link 
            to="/horraires" 
            @click="emit('close')"
            class="font-display text-3xl text-retro-chocolate dark:text-retro-cream hover:text-retro-red dark:hover:text-retro-yellow transition-colors"
            active-class="text-retro-red dark:text-retro-yellow"
          >
            Horraires
          </router-link>
          
          <router-link 
            to="/preview-home#contact" 
            @click="emit('close')"
            class="font-display text-3xl text-retro-chocolate dark:text-retro-cream hover:text-retro-red dark:hover:text-retro-yellow transition-colors"
          >
            Contact
          </router-link>

          <div class="w-16 h-1 bg-retro-red dark:bg-retro-yellow rounded-full my-4"></div>

          <router-link 
            to="/rendez-vous"
            @click="emit('close')"
            class="bg-retro-yellow text-retro-chocolate font-bold text-xl py-4 px-8 rounded-xl border-2 border-retro-chocolate shadow-[4px_4px_0px_0px_#4B2C20] active:shadow-none active:translate-x-1 active:translate-y-1 transition-all duration-200"
          >
            Demander RDV
          </router-link>
        </nav>

        <div class="mt-auto text-center text-retro-chocolate/60 dark:text-retro-cream/60 font-body text-sm">
          <p>© {{ SITE_INFO.copyright }}</p>
        </div>
      </div>
    </transition>
  </Teleport>
</template>

<style scoped>
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.3s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}

.slide-enter-active,
.slide-leave-active {
  transition: transform 0.3s cubic-bezier(0.16, 1, 0.3, 1);
}

.slide-enter-from,
.slide-leave-to {
  transform: translateX(100%);
}
</style>
