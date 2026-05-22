<template>
  <div class="min-h-screen bg-gray-50 py-8">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

      <!-- Header -->
      <div class="mb-8">
        <h1 class="text-3xl font-bold text-gray-900 mb-2 flex items-center gap-3">
          <i class="fas fa-users text-green-600"></i>
          Experts disponibles
        </h1>
        <p class="text-gray-600">Trouvez l'expert idéal pour vos besoins en élevage</p>
      </div>

      <!-- Search Bar -->
      <div class="mb-8 bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <div class="flex items-center space-x-4">
          <div class="flex-shrink-0">
            <i class="fas fa-search text-green-600 text-xl"></i>
          </div>
          <div class="flex-1">
            <input
              v-model="searchQuery"
              type="text"
              placeholder="Rechercher un expert par nom, domaine ou spécialité..."
              class="w-full text-lg placeholder-gray-400 border-0 focus:ring-0 focus:outline-none bg-transparent"
            />
          </div>
          <div v-if="searchQuery" class="flex-shrink-0">
            <button
              @click="searchQuery = ''"
              class="text-gray-400 hover:text-gray-600 transition-colors duration-200"
            >
              <i class="fas fa-times-circle text-lg"></i>
            </button>
          </div>
        </div>
      </div>

      <!-- Loading State -->
      <div v-if="loading" class="flex justify-center items-center py-12">
        <div class="animate-spin rounded-full h-12 w-12 border-b-2 border-green-600"></div>
        <span class="ml-3 text-gray-600 text-lg">Chargement des experts...</span>
      </div>

      <!-- Experts Grid -->
      <div v-else-if="filteredExperts.length > 0" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <div
          v-for="expert in filteredExperts"
          :key="expert.id"
          class="bg-white rounded-xl shadow-sm border border-gray-200 hover:shadow-lg transition-all duration-200 overflow-hidden"
        >

          <!-- Expert Header -->
          <div class="p-6 border-b border-gray-100 bg-gradient-to-r from-green-50 to-blue-50">
            <div class="flex items-center space-x-4">
              <div class="flex-shrink-0">
                <div class="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center">
                  <i class="fas fa-user-md text-2xl text-green-600"></i>
                </div>
              </div>
              <div class="flex-1 min-w-0">
                <h3 class="text-lg font-bold text-gray-900 truncate">
                  {{ expert.user.username }}
                </h3>
                <div class="flex items-center mt-1">
                  <span class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                    <i class="fas fa-check-circle mr-1"></i>
                    Expert certifié
                  </span>
                </div>
              </div>
            </div>
          </div>

          <!-- Expert Info -->
          <div class="p-6">
            <div class="space-y-3 mb-6">

              <!-- Domaine -->
              <div class="flex items-center text-sm">
                <div class="flex-shrink-0 w-8">
                  <i class="fas fa-seedling text-green-600"></i>
                </div>
                <div class="flex-1">
                  <span class="font-medium text-gray-500">Domaine:</span>
                  <span class="ml-2 text-gray-900">{{ expert.domaine || 'Non spécifié' }}</span>
                </div>
              </div>

              <!-- Experience -->
              <div class="flex items-center text-sm">
                <div class="flex-shrink-0 w-8">
                  <i class="fas fa-calendar-alt text-blue-600"></i>
                </div>
                <div class="flex-1">
                  <span class="font-medium text-gray-500">Expérience:</span>
                  <span class="ml-2 text-gray-900">{{ expert.experience || 0 }} ans</span>
                </div>
              </div>

              <!-- Rating -->
              <div class="flex items-center text-sm">
                <div class="flex-shrink-0 w-8">
                  <i class="fas fa-star text-yellow-500"></i>
                </div>
                <div class="flex-1">
                  <span class="font-medium text-gray-500">Note:</span>
                  <span class="ml-2 text-gray-900">
                    <i v-for="i in 5" :key="i" class="fas fa-star text-yellow-400"></i>
                    <span class="ml-1 text-sm text-gray-600">({{ expert.note || '4.8' }})</span>
                  </span>
                </div>
              </div>

            </div>

            <!-- Description -->
            <div class="mb-6">
              <p class="text-sm text-gray-600 leading-relaxed line-clamp-3">
                {{ expert.description || 'Aucune description disponible.' }}
              </p>
            </div>

            <!-- Action Button -->
            <button
              @click="openModal(expert)"
              :disabled="sendingId === expert.id"
              class="w-full inline-flex items-center justify-center px-4 py-3 border border-transparent text-sm font-medium rounded-lg text-white bg-green-600 hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500 disabled:opacity-50 disabled:cursor-not-allowed transition-colors duration-200"
            >
              <i v-if="sendingId === expert.id" class="fas fa-spinner fa-spin mr-2"></i>
              <i v-else class="fas fa-paper-plane mr-2"></i>
              Demander une consultation
            </button>
          </div>

        </div>
      </div>

      <!-- Empty State -->
      <div v-else class="text-center py-12">
        <div class="mx-auto w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mb-4">
          <i class="fas fa-users text-4xl text-gray-400"></i>
        </div>
        <h3 class="text-lg font-medium text-gray-900 mb-2">
          {{ searchQuery ? 'Aucun expert trouvé' : 'Aucun expert disponible' }}
        </h3>
        <p class="text-gray-500">
          {{ searchQuery ? 'Essayez de modifier vos critères de recherche.' : 'Les experts agricoles apparaîtront ici une fois inscrits.' }}
        </p>
      </div>

      <!-- Consultation Modal -->
      <div
        v-if="selectedExpert"
        class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4"
        @click.self="closeModal"
      >
        <div class="bg-white rounded-xl shadow-xl w-full max-w-md overflow-hidden">

          <!-- Modal Header -->
          <div class="px-6 py-4 border-b border-gray-200 bg-gradient-to-r from-green-50 to-blue-50">
            <div class="flex items-center justify-between">
              <div class="flex items-center space-x-3">
                <div class="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                  <i class="fas fa-user-md text-green-600"></i>
                </div>
                <div>
                  <h3 class="text-lg font-semibold text-gray-900">
                    Consultation avec {{ selectedExpert.user.username }}
                  </h3>
                  <p class="text-sm text-gray-600">{{ selectedExpert.domaine }}</p>
                </div>
              </div>
              <button
                @click="closeModal"
                class="text-gray-400 hover:text-gray-600 transition-colors duration-200"
              >
                <i class="fas fa-times text-xl"></i>
              </button>
            </div>
          </div>

          <!-- Modal Body -->
          <div class="px-6 py-6">
            <form @submit.prevent="sendConsultation" class="space-y-6">

              <!-- Sujet -->
              <div>
                <label for="sujet" class="block text-sm font-medium text-gray-700 mb-2">
                  <i class="fas fa-tag mr-2 text-green-600"></i>
                  Sujet de la consultation
                </label>
                <input
                  id="sujet"
                  v-model="form.sujet"
                  type="text"
                  required
                  placeholder="Ex: Problème de culture de tomates"
                  class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 transition-colors duration-200"
                />
              </div>

              <!-- Description -->
              <div>
                <label for="description" class="block text-sm font-medium text-gray-700 mb-2">
                  <i class="fas fa-align-left mr-2 text-green-600"></i>
                  Description détaillée
                </label>
                <textarea
                  id="description"
                  v-model="form.description"
                  required
                  rows="4"
                  placeholder="Décrivez en détail votre problème agricole, vos observations, et ce que vous attendez de l'expert..."
                  class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 transition-colors duration-200 resize-vertical"
                ></textarea>
              </div>

              <!-- Type d'animal -->
              <div>
                <label for="type_animal" class="block text-sm font-medium text-gray-700 mb-2">
                  <i class="fas fa-paw mr-2 text-green-600"></i>
                  Type d'animal concerné
                </label>
                <input
                  id="type_animal"
                  v-model="form.type_animal"
                  type="text"
                  required
                  placeholder="Ex: Poulets, Vaches, Chèvres..."
                  class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 transition-colors duration-200"
                />
              </div>

              <!-- Actions -->
              <div class="flex justify-end gap-3 pt-4 border-t">
                <button
                  type="button"
                  @click="closeModal"
                  class="px-4 py-2 text-gray-600 hover:text-gray-800 font-medium transition-colors duration-200"
                >
                  Annuler
                </button>
                <button
                  type="submit"
                  :disabled="sendingId === selectedExpert?.id"
                  class="bg-green-600 hover:bg-green-700 text-white font-medium py-2 px-6 rounded-lg transition-colors duration-200 flex items-center disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <i v-if="sendingId === selectedExpert?.id" class="fas fa-spinner fa-spin mr-2"></i>
                  <i v-else class="fas fa-paper-plane mr-2"></i>
                  Envoyer la demande
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>

    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, computed } from "vue"
import api from "@/api/axios"

const experts = ref([])
const loading = ref(true)
const selectedExpert = ref(null)
const sendingId = ref(null)
const searchQuery = ref("")

const form = ref({
  sujet: "",
  description: "",
  type_animal: ""
})

const filteredExperts = computed(() => {
  if (!searchQuery.value) {
    return experts.value
  }
  const query = searchQuery.value.toLowerCase()
  return experts.value.filter(expert =>
    expert.user.username.toLowerCase().includes(query) ||
    expert.domaine.toLowerCase().includes(query) ||
    (expert.localisation && expert.localisation.toLowerCase().includes(query))
  )
})

const fetchExperts = async () => {
  try {
    const res = await api.get("/experts/")
    experts.value = res.data
  } catch (error) {
    console.error("Erreur lors du chargement des experts:", error)
  } finally {
    loading.value = false
  }
}

const openModal = (expert) => {
  selectedExpert.value = expert
  form.value = {
    sujet: "",
    description: "",
    type_animal: ""
  }
}

const closeModal = () => {
  selectedExpert.value = null
  sendingId.value = null
}

const sendConsultation = async () => {
  if (!form.value.sujet || !form.value.description || !form.value.type_animal) {
    alert("Veuillez remplir tous les champs.")
    return
  }

  if (!selectedExpert.value) return

  sendingId.value = selectedExpert.value.id
  try {
    await api.post("/consultations/", {
      sujet: form.value.sujet,
      description: form.value.description,
      type_animal: form.value.type_animal,
      expert: selectedExpert.value.user.id
    })

    alert("Consultation envoyée avec succès ✅")
    closeModal()
  } catch (error) {
    console.error("Erreur lors de l'envoi:", error)
    alert("Une erreur s'est produite. Veuillez réessayer.")
  } finally {
    sendingId.value = null
  }
}

onMounted(fetchExperts)
</script>

<style scoped>
/* Custom animations for better UX */
@keyframes fadeIn {
  from { opacity: 0; transform: translateY(10px); }
  to { opacity: 1; transform: translateY(0); }
}

.expert-card {
  animation: fadeIn 0.3s ease-out;
}

/* Smooth transitions for modal */
.modal-enter-active, .modal-leave-active {
  transition: opacity 0.3s ease;
}

.modal-enter-from, .modal-leave-to {
  opacity: 0;
}

/* Custom scrollbar for modal */
.modal-content::-webkit-scrollbar {
  width: 6px;
}

.modal-content::-webkit-scrollbar-track {
  background: #f1f1f1;
  border-radius: 3px;
}

.modal-content::-webkit-scrollbar-thumb {
  background: #c1c1c1;
  border-radius: 3px;
}

.modal-content::-webkit-scrollbar-thumb:hover {
  background: #a8a8a8;
}
</style>