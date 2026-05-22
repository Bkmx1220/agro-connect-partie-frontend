<template>
  <div class="min-h-screen bg-gray-50 py-8">
    <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">

      <!-- Header -->
      <div class="mb-8">
        <div class="flex items-center justify-between">
          <div>
            <h1 class="text-3xl font-bold text-gray-900 mb-2">
              <i class="fas fa-comments mr-3 text-green-600"></i>
              Mes consultations
            </h1>
            <p class="text-gray-600">Suivez l'évolution de vos demandes de consultation</p>
          </div>
          <div class="flex items-center space-x-3">
            <router-link
              to="/paysan/experts"
              class="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-green-600 hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500 transition-colors duration-200"
            >
              <i class="fas fa-plus mr-2"></i>
              Nouvelle consultation
            </router-link>
          </div>
        </div>
      </div>

      <!-- Stats Cards -->
      <div v-if="!loading && consultations.length > 0" class="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
        <div class="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
          <div class="flex items-center">
            <div class="p-2 rounded-lg bg-gray-100">
              <i class="fas fa-list text-gray-600 text-sm"></i>
            </div>
            <div class="ml-3">
              <p class="text-sm font-medium text-gray-600">Total</p>
              <p class="text-lg font-bold text-gray-900">{{ consultations.length }}</p>
            </div>
          </div>
        </div>
        <div class="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
          <div class="flex items-center">
            <div class="p-2 rounded-lg bg-yellow-100">
              <i class="fas fa-clock text-yellow-600 text-sm"></i>
            </div>
            <div class="ml-3">
              <p class="text-sm font-medium text-gray-600">En attente</p>
              <p class="text-lg font-bold text-gray-900">{{ getStatusCount('pending') }}</p>
            </div>
          </div>
        </div>
        <div class="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
          <div class="flex items-center">
            <div class="p-2 rounded-lg bg-green-100">
              <i class="fas fa-check-circle text-green-600 text-sm"></i>
            </div>
            <div class="ml-3">
              <p class="text-sm font-medium text-gray-600">Actives</p>
              <p class="text-lg font-bold text-gray-900">{{ getStatusCount('accepted') }}</p>
            </div>
          </div>
        </div>
        <div class="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
          <div class="flex items-center">
            <div class="p-2 rounded-lg bg-blue-100">
              <i class="fas fa-check-double text-blue-600 text-sm"></i>
            </div>
            <div class="ml-3">
              <p class="text-sm font-medium text-gray-600">Terminées</p>
              <p class="text-lg font-bold text-gray-900">{{ getStatusCount('completed') }}</p>
            </div>
          </div>
        </div>
      </div>

      <!-- Loading State -->
      <div v-if="loading" class="flex justify-center items-center py-12">
        <div class="animate-spin rounded-full h-12 w-12 border-b-2 border-green-600"></div>
        <span class="ml-3 text-gray-600 text-lg">Chargement des consultations...</span>
      </div>

      <!-- Empty State -->
      <div v-else-if="consultations.length === 0" class="text-center py-12">
        <div class="mx-auto w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mb-4">
          <i class="fas fa-comments text-4xl text-gray-400"></i>
        </div>
        <h3 class="text-lg font-medium text-gray-900 mb-2">Aucune consultation</h3>
        <p class="text-gray-500 mb-6">Vous n'avez pas encore créé de consultation.</p>
        <router-link
          to="/paysan/experts"
          class="inline-flex items-center px-6 py-3 border border-transparent text-base font-medium rounded-md text-white bg-green-600 hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500 transition-colors duration-200"
        >
          <i class="fas fa-plus mr-2"></i>
          Créer ma première consultation
        </router-link>
      </div>

      <!-- Consultations List -->
      <div v-else class="space-y-4">
        <div
          v-for="consultation in consultations"
          :key="consultation.id"
          class="bg-white rounded-xl shadow-sm border border-gray-200 hover:shadow-md transition-all duration-200 overflow-hidden"
        >

          <!-- Consultation Header -->
          <div class="px-6 py-4 border-b border-gray-100 bg-gray-50">
            <div class="flex items-center justify-between">
              <div class="flex items-center space-x-3">
                <div class="flex-shrink-0">
                  <div class="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                    <i class="fas fa-seedling text-green-600"></i>
                  </div>
                </div>
                <div>
                  <h3 class="text-lg font-semibold text-gray-900">
                    {{ consultation.sujet }}
                  </h3>
                  <div class="flex items-center space-x-4 mt-1">
                    <p class="text-sm text-gray-600 flex items-center">
                      <i class="fas fa-user-md mr-1"></i>
                      {{ consultation.expert?.username || 'Expert non assigné' }}
                    </p>
                    <p class="text-sm text-gray-500 flex items-center">
                      <i class="fas fa-calendar mr-1"></i>
                      {{ formatDate(consultation.created_at) }}
                    </p>
                  </div>
                </div>
              </div>
              <div class="flex items-center space-x-3">
                <span
                  :class="getStatusClasses(consultation.status)"
                  class="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium"
                >
                  <i :class="getStatusIcon(consultation.status)" class="mr-2"></i>
                  {{ getStatusLabel(consultation.status) }}
                </span>
              </div>
            </div>
          </div>

          <!-- Consultation Content -->
          <div class="px-6 py-4">
            <div class="flex items-center justify-between">
              <div class="flex-1">
                <p class="text-sm text-gray-600 mb-4 line-clamp-2">
                  {{ consultation.description }}
                </p>
              </div>
              <div class="flex items-center space-x-3 ml-6">

                <!-- Discuter Button -->
                <router-link
                  v-if="consultation.status === 'accepted'"
                  :to="`/paysan/messages/${consultation.id}`"
                  class="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-lg text-white bg-green-600 hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500 transition-colors duration-200"
                >
                  <i class="fas fa-comments mr-2"></i>
                  Discuter
                </router-link>

                <!-- Supprimer Button -->
                <button
                  v-if="consultation.status === 'pending'"
                  @click="confirmDelete(consultation)"
                  class="inline-flex items-center px-4 py-2 border border-gray-300 text-sm font-medium rounded-lg text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-500 transition-colors duration-200"
                >
                  <i class="fas fa-trash mr-2"></i>
                  Supprimer
                </button>

                <!-- Voir détails -->
                <button
                  @click="toggleDetails(consultation)"
                  class="inline-flex items-center px-3 py-2 border border-gray-300 text-sm font-medium rounded-lg text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-500 transition-colors duration-200"
                >
                  <i :class="consultation.showDetails ? 'fas fa-chevron-up' : 'fas fa-chevron-down'" class="mr-1"></i>
                  {{ consultation.showDetails ? 'Masquer' : 'Détails' }}
                </button>

              </div>
            </div>

            <!-- Expanded Details -->
            <div v-if="consultation.showDetails" class="mt-4 pt-4 border-t border-gray-200">
              <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <h4 class="text-sm font-medium text-gray-500 mb-2">Description complète</h4>
                  <p class="text-sm text-gray-700">{{ consultation.description }}</p>
                </div>
                <div>
                  <h4 class="text-sm font-medium text-gray-500 mb-2">Informations</h4>
                  <div class="space-y-1 text-sm">
                    <p><span class="font-medium">ID:</span> {{ consultation.id }}</p>
                    <p><span class="font-medium">Statut:</span> {{ getStatusLabel(consultation.status) }}</p>
                    <p><span class="font-medium">Créée le:</span> {{ formatDateTime(consultation.created_at) }}</p>
                    <p v-if="consultation.updated_at"><span class="font-medium">Modifiée le:</span> {{ formatDateTime(consultation.updated_at) }}</p>
                  </div>
                </div>
              </div>
            </div>

          </div>

        </div>
      </div>

      <!-- Delete Confirmation Modal -->
      <div
        v-if="deleteModal.show"
        class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4"
        @click.self="cancelDelete"
      >
        <div class="bg-white rounded-xl shadow-xl w-full max-w-md overflow-hidden">

          <!-- Modal Header -->
          <div class="px-6 py-4 border-b border-gray-200 bg-red-50">
            <div class="flex items-center">
              <div class="flex-shrink-0">
                <div class="w-10 h-10 bg-red-100 rounded-full flex items-center justify-center">
                  <i class="fas fa-exclamation-triangle text-red-600"></i>
                </div>
              </div>
              <div class="ml-3">
                <h3 class="text-lg font-semibold text-gray-900">Confirmer la suppression</h3>
                <p class="text-sm text-gray-600">Cette action est irréversible.</p>
              </div>
            </div>
          </div>

          <!-- Modal Body -->
          <div class="px-6 py-6">
            <p class="text-sm text-gray-700 mb-6">
              Êtes-vous sûr de vouloir supprimer la consultation "<strong>{{ deleteModal.consultation?.sujet }}</strong>" ?
            </p>

            <!-- Actions -->
            <div class="flex justify-end space-x-4">
              <button
                @click="cancelDelete"
                class="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-500 transition-colors duration-200"
              >
                Annuler
              </button>
              <button
                @click="deleteConsultation(deleteModal.consultation.id)"
                :disabled="isDeleting"
                class="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500 disabled:opacity-50 disabled:cursor-not-allowed transition-colors duration-200 flex items-center"
              >
                <i v-if="isDeleting" class="fas fa-spinner fa-spin mr-2"></i>
                <i v-else class="fas fa-trash mr-2"></i>
                {{ isDeleting ? 'Suppression...' : 'Supprimer' }}
              </button>
            </div>
          </div>

        </div>
      </div>

      <!-- Success/Error Messages -->
      <div v-if="message.show" :class="message.type === 'success' ? 'bg-green-50 border-green-200' : 'bg-red-50 border-red-200'" class="fixed bottom-4 right-4 border rounded-lg p-4 shadow-lg z-50">
        <div class="flex">
          <div class="flex-shrink-0">
            <i :class="message.type === 'success' ? 'fas fa-check-circle text-green-400' : 'fas fa-exclamation-circle text-red-400'"></i>
          </div>
          <div class="ml-3">
            <p class="text-sm font-medium" :class="message.type === 'success' ? 'text-green-800' : 'text-red-800'">{{ message.text }}</p>
          </div>
          <button @click="message.show = false" :class="message.type === 'success' ? 'text-green-400 hover:text-green-600' : 'text-red-400 hover:text-red-600'" class="ml-4">
            <i class="fas fa-times"></i>
          </button>
        </div>
      </div>

    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from "vue"
import api from "@/api/axios"

const consultations = ref([])
const loading = ref(true)
const isDeleting = ref(false)

const deleteModal = ref({
  show: false,
  consultation: null
})

const message = ref({
  show: false,
  type: 'success',
  text: ''
})

/* =========================
   FETCH CONSULTATIONS
========================= */
const fetchConsultations = async () => {
  try {
    const res = await api.get("/consultations/")
    consultations.value = res.data
  } catch (e) {
    console.error("Erreur chargement consultations:", e)
    showMessage('Erreur lors du chargement des consultations', 'error')
  } finally {
    loading.value = false
  }
}

/* =========================
   DELETE CONSULTATION
========================= */
const confirmDelete = (consultation) => {
  deleteModal.value = {
    show: true,
    consultation: consultation
  }
}

const cancelDelete = () => {
  deleteModal.value = {
    show: false,
    consultation: null
  }
}

const deleteConsultation = async (id) => {
  isDeleting.value = true

  try {
    await api.delete(`/consultations/${id}/`)
    consultations.value = consultations.value.filter(c => c.id !== id)
    deleteModal.value.show = false
    showMessage('Consultation supprimée avec succès', 'success')
  } catch (e) {
    console.error("Erreur suppression consultation:", e)
    showMessage('Impossible de supprimer la consultation', 'error')
  } finally {
    isDeleting.value = false
  }
}

/* =========================
   TOGGLE DETAILS
========================= */
const toggleDetails = (consultation) => {
  consultation.showDetails = !consultation.showDetails
}

/* =========================
   HELPERS
========================= */
const getStatusLabel = (status) => {
  const labels = {
    pending: "En attente",
    accepted: "Acceptée",
    rejected: "Refusée",
    completed: "Terminée",
  }
  return labels[status] || status
}

const getStatusClasses = (status) => {
  const classes = {
    pending: 'bg-yellow-100 text-yellow-800',
    accepted: 'bg-green-100 text-green-800',
    rejected: 'bg-red-100 text-red-800',
    completed: 'bg-blue-100 text-blue-800',
  }
  return classes[status] || 'bg-gray-100 text-gray-800'
}

const getStatusIcon = (status) => {
  const icons = {
    pending: 'fas fa-clock',
    accepted: 'fas fa-check-circle',
    rejected: 'fas fa-times-circle',
    completed: 'fas fa-check-double',
  }
  return icons[status] || 'fas fa-question-circle'
}

const getStatusCount = (status) => {
  return consultations.value.filter(c => c.status === status).length
}

const formatDate = (date) => {
  if (!date) return 'Date inconnue'
  try {
    return new Date(date).toLocaleDateString('fr-FR', {
      day: '2-digit',
      month: 'short',
      year: 'numeric'
    })
  } catch (e) {
    return 'Date inconnue'
  }
}

const formatDateTime = (date) => {
  if (!date) return 'Date inconnue'
  try {
    return new Date(date).toLocaleString('fr-FR', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    })
  } catch (e) {
    return 'Date inconnue'
  }
}

const showMessage = (text, type = 'success') => {
  message.value = {
    show: true,
    type,
    text
  }
  setTimeout(() => {
    message.value.show = false
  }, 5000)
}

onMounted(fetchConsultations)
</script>
