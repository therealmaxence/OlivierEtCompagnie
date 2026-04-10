<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue';
import { ArrowUp } from 'lucide-vue-next';

const isVisible = ref(false);

const toggleVisibility = () => {
  if (window.scrollY > 300) {
    isVisible.value = true;
  } else {
    isVisible.value = false;
  }
};

const scrollToTop = () => {
  window.scrollTo({
    top: 0,
    behavior: 'smooth'
  });
};

onMounted(() => {
  window.addEventListener('scroll', toggleVisibility);
});

onUnmounted(() => {
  window.removeEventListener('scroll', toggleVisibility);
});
</script>

<template>
  <button
    @click="scrollToTop"
    :class="[
      'fixed bottom-6 right-6 p-3 md:p-4 rounded-full z-50 transition-all duration-300 border-2 border-retro-chocolate dark:border-retro-cream shadow-[4px_4px_0px_0px_#4B2C20] dark:shadow-[4px_4px_0px_0px_#FDF5E6] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-none bg-retro-yellow dark:bg-retro-chocolate text-retro-chocolate dark:text-retro-yellow',
      isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10 pointer-events-none'
    ]"
    aria-label="Back to top"
  >
    <ArrowUp :size="24" class="group-hover:-translate-y-1 transition-transform" />
  </button>
</template>
