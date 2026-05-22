<template>
  <div class="min-h-screen bg-gray-50 py-8">
    <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">

      <!-- Header -->
      <div class="mb-8">
        <h1 class="text-3xl font-bold text-gray-900 mb-2">Publier un module</h1>
        <p class="text-gray-600">Partagez vos connaissances avec la communauté agricole</p>
      </div>

      <!-- Form Card -->
      <div class="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        <div class="px-6 py-8">

          <form @submit.prevent="submit" class="space-y-6">

            <!-- Titre -->
            <div>
              <label for="titre" class="block text-sm font-medium text-gray-700 mb-2">
                <i class="fas fa-heading mr-2 text-green-600"></i>
                Titre du module
              </label>
              <input
                id="titre"
                v-model="titre"
                type="text"
                required
                placeholder="Ex: Techniques de culture durable"
                class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 transition-colors duration-200 bg-gray-50 focus:bg-white"
              />
            </div>

            <!-- Description -->
            <div>
              <label for="description" class="block text-sm font-medium text-gray-700 mb-2">
                <i class="fas fa-align-left mr-2 text-green-600"></i>
                Description
              </label>
              <textarea
                id="description"
                v-model="description"
                required
                rows="4"
                placeholder="Décrivez le contenu de votre module, ses objectifs et le public cible..."
                class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 transition-colors duration-200 bg-gray-50 focus:bg-white resize-vertical"
              ></textarea>
            </div>

            <!-- Fichier -->
            <div>
              <label for="file" class="block text-sm font-medium text-gray-700 mb-2">
                <i class="fas fa-file-pdf mr-2 text-green-600"></i>
                Document PDF
              </label>
              <div class="mt-1 flex justify-center px-6 pt-5 pb-6 border-2 border-gray-300 border-dashed rounded-lg hover:border-green-400 transition-colors duration-200 bg-gray-50 hover:bg-gray-100">
                <div class="space-y-1 text-center">
                  <svg class="mx-auto h-12 w-12 text-gray-400" stroke="currentColor" fill="none" viewBox="0 0 48 48" aria-hidden="true">
                    <path d="M28 8H12a4 4 0 00-4 4v20m32-12v8m0 0v8a4 4 0 01-4 4H12a4 4 0 01-4-4v-4m32-4l-3.172-3.172a4 4 0 00-5.656 0L28 28M8 32l9.172-9.172a4 4 0 015.656 0L28 28m0 0l4 4m4-24h8m-4-4v8m-12 4h.02" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
                  </svg>
                  <div class="flex text-sm text-gray-600">
                    <label for="file-upload" class="relative cursor-pointer bg-white rounded-md font-medium text-green-600 hover:text-green-500 focus-within:outline-none focus-within:ring-2 focus-within:ring-offset-2 focus-within:ring-green-500">
                      <span>Télécharger un fichier</span>
                      <input id="file-upload" name="file-upload" type="file" @change="handleFile" accept=".pdf" class="sr-only" />
                    </label>
                    <p class="pl-1">ou glisser-déposer</p>
                  </div>
                  <p class="text-xs text-gray-500">PDF jusqu'à 100MB</p>
                </div>
              </div>
              <p v-if="file" class="mt-2 text-sm text-green-600">
                <i class="fas fa-check-circle mr-1"></i>
                Fichier sélectionné : {{ file.name }}
              </p>
            </div>

            <!-- Boutons -->
            <div class="flex justify-end space-x-4 pt-6 border-t border-gray-200">
              <button
                type="button"
                @click="$router.back()"
                class="px-6 py-3 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-500 transition-colors duration-200"
              >
                <i class="fas fa-arrow-left mr-2"></i>
                Annuler
              </button>
              <button
                type="submit"
                :disabled="isSubmitting || !titre || !description || !file"
                class="px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500 disabled:opacity-50 disabled:cursor-not-allowed transition-colors duration-200 flex items-center"
              >
                <i v-if="isSubmitting" class="fas fa-spinner fa-spin mr-2"></i>
                <i v-else class="fas fa-upload mr-2"></i>
                {{ isSubmitting ? 'Publication...' : 'Publier le module' }}
              </button>
            </div>

          </form>

        </div>
      </div>

      <!-- Success Message -->
      <div v-if="successMessage" class="mt-6 bg-green-50 border border-green-200 rounded-lg p-4">
        <div class="flex">
          <div class="flex-shrink-0">
            <i class="fas fa-check-circle text-green-400"></i>
          </div>
          <div class="ml-3">
            <p class="text-sm font-medium text-green-800">{{ successMessage }}</p>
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
import { ref, computed } from "vue";
import { useRouter } from "vue-router";
import moduleService from "@/services/moduleService";

const router = useRouter();

const titre = ref("");
const description = ref("");
const file = ref(null);
const isSubmitting = ref(false);
const successMessage = ref("");
const errorMessage = ref("");

const handleFile = (e) => {
  const selectedFile = e.target.files[0];
  if (selectedFile) {
    // Vérifier que c'est un PDF
    if (selectedFile.type !== 'application/pdf') {
      errorMessage.value = "Veuillez sélectionner un fichier PDF uniquement.";
      file.value = null;
      return;
    }

    // Vérifier la taille (100MB max)
    if (selectedFile.size > 100 * 1024 * 1024) {
      errorMessage.value = "Le fichier ne doit pas dépasser 100MB.";
      file.value = null;
      return;
    }

    file.value = selectedFile;
    errorMessage.value = "";
  }
};

const submit = async () => {
  if (!titre.value || !description.value || !file.value) {
    errorMessage.value = "Veuillez remplir tous les champs.";
    return;
  }

  isSubmitting.value = true;
  successMessage.value = "";
  errorMessage.value = "";

  try {
    const formData = new FormData();
    formData.append("titre", titre.value.trim());
    formData.append("description", description.value.trim());
    formData.append("fichier", file.value);

    await moduleService.create(formData);

    successMessage.value = "Module publié avec succès !";
    errorMessage.value = "";

    // Reset form
    titre.value = "";
    description.value = "";
    file.value = null;

    // Clear success message after 5 seconds
    setTimeout(() => {
      successMessage.value = "";
    }, 5000);

  } catch (err) {
    console.error("Erreur lors de la publication:", err);
    errorMessage.value = err.response?.data?.message || "Une erreur est survenue lors de la publication du module.";
    successMessage.value = "";
  } finally {
    isSubmitting.value = false;
  }
};

// Computed pour valider le formulaire
const isFormValid = computed(() => {
  return titre.value.trim() && description.value.trim() && file.value;
});
</script>