<template>
  <div class="min-h-screen bg-gray-50 py-8">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

      <!-- Header -->
      <div class="mb-8">
        <h1 class="text-3xl font-bold text-gray-900 mb-2">
          <i class="fas fa-users mr-3 text-green-600"></i>
          Experts agricoles disponibles
        </h1>
        <p class="text-gray-600">Trouvez l'expert idéal pour vos besoins agricoles</p>
      </div>

      <!-- Search Bar -->
      <div class="mb-8 bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <div class="flex items-center space-x-4">
          <div class="flex-shrink-0">
            <i class="fas fa-search text-green-600 text-xl"></i>
          </div>
          <div class="flex-1">
            <input
              v-model="searchTerm"
              type="text"
              placeholder="Rechercher un expert par nom, domaine ou spécialité..."
              class="w-full text-lg placeholder-gray-400 border-0 focus:ring-0 focus:outline-none bg-transparent"
            />
          </div>
          <div v-if="searchTerm" class="flex-shrink-0">
            <button
              @click="searchTerm = ''"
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
                    <span class="ml-1 text-sm text-gray-600">(4.8)</span>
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
          {{ searchTerm ? 'Aucun expert trouvé' : 'Aucun expert disponible' }}
        </h3>
        <p class="text-gray-500">
          {{ searchTerm ? 'Essayez de modifier vos critères de recherche.' : 'Les experts agricoles apparaîtront ici une fois inscrits.' }}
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

              <!-- Info -->
              <div class="bg-blue-50 border border-blue-200 rounded-lg p-4">
                <div class="flex">
                  <div class="flex-shrink-0">
                    <i class="fas fa-info-circle text-blue-400"></i>
                  </div>
                  <div class="ml-3">
                    <p class="text-sm text-blue-700">
                      Votre demande sera examinée par l'expert. Vous recevrez une réponse sous 24-48h.
                    </p>
                  </div>
                </div>
              </div>

              <!-- Actions -->
              <div class="flex justify-end space-x-4 pt-4 border-t border-gray-200">
                <button
                  type="button"
                  @click="closeModal"
                  class="px-6 py-3 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-500 transition-colors duration-200"
                >
                  <i class="fas fa-times mr-2"></i>
                  Annuler
                </button>
                <button
                  type="submit"
                  :disabled="isSubmitting"
                  class="px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500 disabled:opacity-50 disabled:cursor-not-allowed transition-colors duration-200 flex items-center"
                >
                  <i v-if="isSubmitting" class="fas fa-spinner fa-spin mr-2"></i>
                  <i v-else class="fas fa-paper-plane mr-2"></i>
                  {{ isSubmitting ? 'Envoi...' : 'Envoyer la demande' }}
                </button>
              </div>

            </form>
          </div>

        </div>
      </div>

      <!-- Success Message -->
      <div v-if="successMessage" class="fixed bottom-4 right-4 bg-green-50 border border-green-200 rounded-lg p-4 shadow-lg z-50">
        <div class="flex">
          <div class="flex-shrink-0">
            <i class="fas fa-check-circle text-green-400"></i>
          </div>
          <div class="ml-3">
            <p class="text-sm font-medium text-green-800">{{ successMessage }}</p>
          </div>
          <button @click="successMessage = ''" class="ml-4 text-green-400 hover:text-green-600">
            <i class="fas fa-times"></i>
          </button>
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
const searchTerm = ref("")

const selectedExpert = ref(null)
const sendingId = ref(null)
const isSubmitting = ref(false)
const successMessage = ref("")

const form = ref({
  sujet: "",
  description: "",
})

// Filtered experts based on search term
const filteredExperts = computed(() => {
  if (!searchTerm.value) return experts.value

  const term = searchTerm.value.toLowerCase()
  return experts.value.filter(expert =>
    expert.user.username.toLowerCase().includes(term) ||
    (expert.domaine && expert.domaine.toLowerCase().includes(term)) ||
    (expert.description && expert.description.toLowerCase().includes(term))
  )
})

/* =========================
   FETCH EXPERTS
========================= */
const fetchExperts = async () => {
  try {
    const res = await api.get("/experts/")
    experts.value = res.data
  } catch (e) {
    console.error("Erreur chargement experts:", e)
  } finally {
    loading.value = false
  }
}

/* =========================
   MODAL
========================= */
const openModal = (expert) => {
  selectedExpert.value = expert
  form.value.sujet = ""
  form.value.description = ""
  successMessage.value = ""
}

const closeModal = () => {
  selectedExpert.value = null
  form.value.sujet = ""
  form.value.description = ""
}

/* =========================
   SEND CONSULTATION
========================= */
const sendConsultation = async () => {
  if (!selectedExpert.value || !form.value.sujet.trim() || !form.value.description.trim()) return

  isSubmitting.value = true

  try {
    await api.post("/consultations/", {
      sujet: form.value.sujet.trim(),
      description: form.value.description.trim(),
      expert: selectedExpert.value.user.id,
    })

    successMessage.value = "Demande de consultation envoyée avec succès !"
    closeModal()

    // Clear success message after 5 seconds
    setTimeout(() => {
      successMessage.value = ""
    }, 5000)

  } catch (e) {
    console.error("Erreur envoi consultation:", e)
    alert("Erreur lors de l'envoi de la demande. Veuillez réessayer.")
  } finally {
    isSubmitting.value = false
  }
}

onMounted(fetchExperts)
</script>
