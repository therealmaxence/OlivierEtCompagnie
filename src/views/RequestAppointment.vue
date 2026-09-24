<script setup lang="ts">
import { ref, computed, onMounted } from 'vue';
import { useRoute } from 'vue-router';
import { Mail, User, Dog, Phone, Scissors } from 'lucide-vue-next';
import { SITE_INFO } from '../data/siteInfo';
import emailjs from '@emailjs/browser';

const route = useRoute();

const form = ref({
  clientName: '',
  clientPhone: '',
  clientEmail: '',
  dogName: '',
  dogBreed: '',
  serviceDog: '',
  message: '',
  preferredDates: ''
});

onMounted(() => {
  if (route.query.service) {
    form.value.serviceDog = route.query.service as string;
  }
  if (route.query.breed) {
    form.value.dogBreed = route.query.breed as string;
  }
});


const subject = computed(() => {
  return `Demande de RDV Toilettage - ${form.value.dogName} (${form.value.dogBreed})`;
});

const isFormValid = computed(() => {
  return form.value.clientName.trim().length > 0 && 
         form.value.clientPhone.trim().length > 0 &&
         form.value.clientEmail.trim().length > 0 &&
         /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.value.clientEmail);
});

const isGeneratingEmail = ref(false);
const emailSentSuccess = ref(false);
const emailSentError = ref(false);

const handleEmailClick = async (e: Event) => {
  if (!isFormValid.value) {
    e.preventDefault();
    return;
  }
  
  isGeneratingEmail.value = true;
  emailSentSuccess.value = false;
  emailSentError.value = false;

  try {
    const templateParams = {
      subject: subject.value,
      client_name: form.value.clientName,
      client_phone: form.value.clientPhone,
      client_email: form.value.clientEmail,
      dog_name: form.value.dogName,
      dog_breed: form.value.dogBreed,
      service_dog: form.value.serviceDog,
      preferred_dates: form.value.preferredDates,
      message: form.value.message,
      to_email: SITE_INFO.email
    };

    await emailjs.send(
      import.meta.env.VITE_EMAILJS_SERVICE_ID || 'YOUR_SERVICE_ID',
      import.meta.env.VITE_EMAILJS_TEMPLATE_ID || 'YOUR_TEMPLATE_ID',
      templateParams,
      import.meta.env.VITE_EMAILJS_PUBLIC_KEY || 'YOUR_PUBLIC_KEY'
    );
    
    emailSentSuccess.value = true;
    form.value = {
      clientName: '',
      clientPhone: '',
      clientEmail: '',
      dogName: '',
      dogBreed: '',
      serviceDog: '',
      message: '',
      preferredDates: ''
    };
  } catch (err) {
    console.error('EmailJS Error:', err);
    emailSentError.value = true;
  } finally {
    isGeneratingEmail.value = false;
  }
};
</script>

<template>
  <div class="pt-24 pb-16 px-4 md:px-12 max-w-4xl mx-auto min-h-[80vh]">
    <div class="text-center mb-12">
      <h1 class="font-display text-4xl md:text-5xl text-retro-chocolate dark:text-retro-cream mb-4 transition-colors">Demander un Rendez-vous</h1>
      <div class="w-24 h-1 bg-retro-red dark:bg-retro-yellow mx-auto rounded-full mb-6"></div>
      <p class="font-body text-retro-chocolate/80 dark:text-retro-cream/80 text-lg transition-colors">Prenez rendez-vous en nous appelant ou en decouvrant nos servies.</p>
    </div>

    <!-- Action Buttons -->
    <div class="mb-12 flex flex-col items-center gap-6">
      <a :href="`tel:${SITE_INFO.phoneCompact}`" class="w-full max-w-[280px] sm:max-w-xs md:max-w-sm bg-retro-chocolate dark:bg-retro-cream text-retro-cream dark:text-retro-chocolate py-4 px-8 rounded-[2rem] border-2 border-retro-chocolate dark:border-retro-cream flex items-center justify-center gap-3 shadow-[4px_4px_0px_0px_#EAB308] hover:shadow-none hover:translate-x-1 hover:translate-y-1 transition-all duration-200 group">
        <Phone :size="24" class="group-hover:rotate-12 transition-transform shrink-0" />
        <div class="text-left leading-tight">
          <div class="font-display text-lg">Nous appeler</div>
          <div class="font-body text-sm opacity-90">{{ SITE_INFO.phone }}</div>
        </div>
      </a>

      <router-link to="/#services" class="w-full max-w-[280px] sm:max-w-xs md:max-w-sm bg-retro-cream dark:bg-retro-chocolate text-retro-chocolate dark:text-retro-cream py-4 px-8 rounded-[2rem] border-2 border-retro-chocolate dark:border-retro-cream flex items-center justify-center gap-3 shadow-[4px_4px_0px_0px_#4B2C20] dark:shadow-[4px_4px_0px_0px_#FDF5E6] hover:shadow-none hover:translate-x-1 hover:translate-y-1 transition-all duration-200 group">
        <Scissors :size="24" class="group-hover:-rotate-12 transition-transform shrink-0" />
        <div class="text-left leading-tight">
          <div class="font-display text-lg">Voir nos services</div>
          <div class="font-body text-sm opacity-90">Découvrez nos prestations</div>
        </div>
      </router-link>
    </div>

    <!-- text -->
    <p class="font-body text-retro-chocolate/80 dark:text-retro-cream/80 text-lg transition-colors">Ou remplissez ce directement ce formulaire.</p>

    <!-- Form -->
    <div class="bg-white/50 dark:bg-black/20 backdrop-blur-sm border-2 border-retro-chocolate dark:border-retro-cream rounded-2xl p-6 md:p-10 shadow-neo dark:shadow-[6px_6px_0px_0px_#FDF5E6]">
      <form @submit.prevent class="space-y-8">
        
        <!-- Client Info -->
        <div class="space-y-4">
          <h3 class="font-display text-2xl text-retro-chocolate dark:text-retro-cream flex items-center gap-2 transition-colors">
            <User class="text-retro-red dark:text-retro-yellow" /> Mes Coordonnées
          </h3>
          <div class="grid md:grid-cols-2 gap-4">
            <div class="space-y-2">
              <label class="font-body font-bold text-retro-chocolate dark:text-retro-cream text-sm">Votre Nom <span class="text-retro-red dark:text-retro-yellow">*</span></label>
              <input v-model="form.clientName" required type="text" class="w-full bg-retro-cream dark:bg-[#2A1810] border-2 border-retro-chocolate/20 dark:border-retro-cream/20 rounded-lg p-3 focus:outline-none focus:border-retro-chocolate dark:focus:border-retro-cream text-retro-chocolate dark:text-retro-cream transition-colors" placeholder="Jean Dupont">
            </div>
            <div class="space-y-2">
              <label class="font-body font-bold text-retro-chocolate dark:text-retro-cream text-sm">Téléphone <span class="text-retro-red dark:text-retro-yellow">*</span></label>
              <input 
                v-model="form.clientPhone" 
                required
                @input="(e) => { 
                  const target = e.target as HTMLInputElement;
                  target.value = target.value.replace(/[^0-9+\s()-]/g, '');
                  form.clientPhone = target.value;
                }"
                type="tel" 
                class="w-full bg-retro-cream dark:bg-[#2A1810] border-2 border-retro-chocolate/20 dark:border-retro-cream/20 rounded-lg p-3 focus:outline-none focus:border-retro-chocolate dark:focus:border-retro-cream text-retro-chocolate dark:text-retro-cream transition-colors" 
                placeholder="06 12 34 56 78"
              >
            </div>
            <div class="space-y-2 md:col-span-2">
              <label class="font-body font-bold text-retro-chocolate dark:text-retro-cream text-sm">Adresse Email <span class="text-retro-red dark:text-retro-yellow">*</span></label>
              <input v-model="form.clientEmail" required type="email" class="w-full bg-retro-cream dark:bg-[#2A1810] border-2 border-retro-chocolate/20 dark:border-retro-cream/20 rounded-lg p-3 focus:outline-none focus:border-retro-chocolate dark:focus:border-retro-cream text-retro-chocolate dark:text-retro-cream transition-colors" placeholder="jean.dupont@email.com">
            </div>
          </div>
        </div>

        <!-- Dog Info -->
        <div class="space-y-4 pt-4 border-t border-retro-chocolate/10 dark:border-retro-cream/10 animate-fade-in">
          <h3 class="font-display text-2xl text-retro-chocolate dark:text-retro-cream flex items-center gap-2 transition-colors">
            <Dog class="text-retro-red dark:text-retro-yellow" /> Informations du Chien
          </h3>
          <div class="grid md:grid-cols-2 gap-4">
            <div class="space-y-2">
              <label class="font-body font-bold text-retro-chocolate dark:text-retro-cream text-sm">Nom du chien</label>
              <input v-model="form.dogName" type="text" class="w-full bg-retro-cream dark:bg-[#2A1810] border-2 border-retro-chocolate/20 dark:border-retro-cream/20 rounded-lg p-3 focus:outline-none focus:border-retro-chocolate dark:focus:border-retro-cream text-retro-chocolate dark:text-retro-cream transition-colors" placeholder="Médor">
            </div>
            <div class="space-y-2">
              <label class="font-body font-bold text-retro-chocolate dark:text-retro-cream text-sm">Race du chien</label>
              <input v-model="form.dogBreed" type="text" class="w-full bg-retro-cream dark:bg-[#2A1810] border-2 border-retro-chocolate/20 dark:border-retro-cream/20 rounded-lg p-3 focus:outline-none focus:border-retro-chocolate dark:focus:border-retro-cream text-retro-chocolate dark:text-retro-cream transition-colors" placeholder="Caniche, Golden Retriever...">
            </div>
          </div>
          <div class="space-y-2">
            <label class="font-body font-bold text-retro-chocolate dark:text-retro-cream text-sm">Service souhaité</label>
            <input v-model="form.serviceDog" type="text" class="w-full bg-retro-cream dark:bg-[#2A1810] border-2 border-retro-chocolate/20 dark:border-retro-cream/20 rounded-lg p-3 focus:outline-none focus:border-retro-chocolate dark:focus:border-retro-cream text-retro-chocolate dark:text-retro-cream transition-colors" placeholder="Coupe ciseaux, tonte, soin...">
          </div>
        </div>

        <!-- General Info -->
        <div class="space-y-4 pt-4 border-t border-retro-chocolate/10 dark:border-retro-cream/10">
          <div class="space-y-2">
            <label class="font-body font-bold text-retro-chocolate dark:text-retro-cream text-sm">Disponibilités préférées</label>
            <input v-model="form.preferredDates" type="text" class="w-full bg-retro-cream dark:bg-[#2A1810] border-2 border-retro-chocolate/20 dark:border-retro-cream/20 rounded-lg p-3 focus:outline-none focus:border-retro-chocolate dark:focus:border-retro-cream text-retro-chocolate dark:text-retro-cream transition-colors" placeholder="Lundi matin, Jeudi après-midi...">
          </div>

          <div class="space-y-2">
            <label class="font-body font-bold text-retro-chocolate dark:text-retro-cream text-sm">Message (Facultatif)</label>
            <textarea v-model="form.message" rows="3" class="w-full bg-retro-cream dark:bg-[#2A1810] border-2 border-retro-chocolate/20 dark:border-retro-cream/20 rounded-lg p-3 focus:outline-none focus:border-retro-chocolate dark:focus:border-retro-cream text-retro-chocolate dark:text-retro-cream transition-colors" placeholder="Précisions particulières..."></textarea>
          </div>
        </div>

        <div class="pt-6 flex flex-col gap-4">
          <button 
            type="button"
            @click="handleEmailClick"
            :disabled="!isFormValid || isGeneratingEmail"
            :class="[
              'block w-full font-bold text-lg md:text-xl py-4 px-4 rounded-xl border-2 transition-all duration-200 text-center flex flex-wrap items-center justify-center gap-3',
              isGeneratingEmail
                ? 'pointer-events-none opacity-80 cursor-wait bg-retro-red text-retro-cream border-retro-chocolate dark:border-retro-cream shadow-none translate-x-1 translate-y-1'
                : isFormValid 
                  ? 'bg-retro-red text-retro-cream border-retro-chocolate dark:border-retro-cream shadow-[6px_6px_0px_0px_#4B2C20] dark:shadow-[6px_6px_0px_0px_#FDF5E6] hover:shadow-none hover:translate-x-1 hover:translate-y-1 cursor-pointer' 
                  : 'bg-gray-300 dark:bg-gray-700 text-gray-500 border-gray-400 cursor-not-allowed opacity-75 shadow-none'
            ]"
          >
            <div class="flex items-center gap-3 shrink-0">
               <Mail v-if="!isGeneratingEmail" />
            </div>
            <span v-if="isGeneratingEmail" class="flex items-center">
              Envoi en cours
              <span class="inline-flex ml-1 w-6 overflow-hidden">
                <span class="animate-bounce" style="animation-delay: 0ms">.</span>
                <span class="animate-bounce" style="animation-delay: 150ms">.</span>
                <span class="animate-bounce" style="animation-delay: 300ms">.</span>
              </span>
            </span>
            <span v-else>{{ isFormValid ? 'Envoyer la demande' : 'Remplissez vos coordonnées' }}</span>
          </button>
          
          <div v-if="emailSentSuccess" class="p-4 bg-green-100 dark:bg-green-900 border-2 border-green-600 rounded-xl text-green-800 dark:text-green-100 text-center font-bold animate-fade-in">
            Votre demande a été envoyée avec succès ! Nous vous recontacterons très bientôt.
          </div>
          
          <div v-if="emailSentError" class="p-4 bg-red-100 dark:bg-red-900 border-2 border-red-600 rounded-xl text-red-800 dark:text-red-100 text-center font-bold animate-fade-in">
            Une erreur s'est produite lors de l'envoi. Veuillez réessayer plus tard ou nous appeler directement.
          </div>
        </div>

      </form>
    </div>
  </div>
</template>

<style scoped>
.animate-fade-in {
  animation: fadeIn 0.5s ease-out;
}
@keyframes fadeIn {
  from { opacity: 0; transform: translateY(10px); }
  to { opacity: 1; transform: translateY(0); }
}
</style>
