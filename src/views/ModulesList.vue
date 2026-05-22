<template>
  <div class="min-h-screen bg-gray-50 py-8">
    <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">

      <!-- Header -->
      <div class="mb-8">
        <h1 class="text-3xl font-bold text-gray-900 mb-2">Modules disponibles</h1>
        <p class="text-gray-600">Découvrez et consultez les modules pédagogiques partagés par nos experts</p>
      </div>

      <!-- Loading State -->
      <div v-if="isLoading" class="flex justify-center items-center py-12">
        <div class="animate-spin rounded-full h-12 w-12 border-b-2 border-green-600"></div>
        <span class="ml-3 text-gray-600">Chargement des modules...</span>
      </div>

      <!-- No Modules -->
      <div v-else-if="modules.length === 0" class="text-center py-12">
        <div class="mx-auto w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mb-4">
          <i class="fas fa-book text-3xl text-gray-400"></i>
        </div>
        <h3 class="text-lg font-medium text-gray-900 mb-2">Aucun module disponible</h3>
        <p class="text-gray-500">Les modules pédagogiques apparaîtront ici une fois publiés par les experts.</p>
      </div>

      <!-- Modules Grid -->
      <div v-else class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <div
          v-for="module in modules"
          :key="module.id"
          class="bg-white rounded-xl shadow-sm border border-gray-200 hover:shadow-md transition-shadow duration-200 overflow-hidden"
        >
          <!-- Module Header -->
          <div class="p-6">
            <div class="flex items-start justify-between mb-3">
              <div class="flex-1">
                <h3 class="text-lg font-semibold text-gray-900 mb-2 line-clamp-2">
                  {{ module.titre }}
                </h3>
                <p class="text-sm text-gray-600 line-clamp-3">
                  {{ module.description }}
                </p>
              </div>
            </div>

            <!-- Module Meta -->
            <div class="flex items-center text-xs text-gray-500 mb-4">
              <i class="fas fa-calendar mr-1"></i>
              <span>{{ formatDate(module.created_at) }}</span>
              <span class="mx-2">•</span>
              <i class="fas fa-user mr-1"></i>
              <span>{{ module.author || 'Expert' }}</span>
            </div>

            <!-- Actions -->
            <div class="flex space-x-3">
              <a
                :href="module.fichier"
                target="_blank"
                rel="noopener noreferrer"
                class="flex-1 inline-flex items-center justify-center px-4 py-2 border border-transparent text-sm font-medium rounded-lg text-white bg-green-600 hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500 transition-colors duration-200"
              >
                <i class="fas fa-eye mr-2"></i>
                Consulter
              </a>
              <button
                @click="downloadModule(module)"
                class="inline-flex items-center justify-center px-4 py-2 border border-gray-300 text-sm font-medium rounded-lg text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-500 transition-colors duration-200"
              >
                <i class="fas fa-download"></i>
              </button>
            </div>
          </div>
        </div>
      </div>

      <!-- Error Message -->
      <div v-if="errorMessage" class="mt-6 bg-red-50 border border-red-200 rounded-lg p-4">
        <div class="flex">
          <div class="flex-shrink-0">
            <i class="fas fa-exclamation-circle text-red-400"></i>
          </div>
          <div class="ml-3">
            <p class="text-sm font-medium text-red-800">{{ errorMessage }}</p>
          </div>
        </div>
      </div>

    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from "vue";
import moduleService from "@/services/moduleService";

const modules = ref([]);
const isLoading = ref(true);
const errorMessage = ref("");

const loadModules = async () => {
  try {
    isLoading.value = true;
    errorMessage.value = "";

    const response = await moduleService.getAll();
    modules.value = response.data || [];

  } catch (err) {
    console.error("Erreur lors du chargement des modules:", err);
    errorMessage.value = "Impossible de charger les modules. Veuillez réessayer.";
  } finally {
    isLoading.value = false;
  }
};

const formatDate = (dateString) => {
  if (!dateString) return "Date inconnue";

  try {
    const date = new Date(dateString);
    return date.toLocaleDateString('fr-FR', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  } catch (err) {
    return "Date inconnue";
  }
};

const downloadModule = (module) => {
  if (module.fichier) {
    // Créer un lien temporaire pour le téléchargement
    const link = document.createElement('a');
    link.href = module.fichier;
    link.download = `${module.titre}.pdf`;
    link.target = '_blank';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }
};

onMounted(() => {
  loadModules();
});
</script>