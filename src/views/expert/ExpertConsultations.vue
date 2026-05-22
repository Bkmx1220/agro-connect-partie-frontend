<template>
  <div class="min-h-screen bg-gray-50 py-8">
    <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">

      <!-- Header -->
      <div class="mb-8">
        <h1 class="text-3xl font-bold text-gray-900 mb-2">
          <i class="fas fa-stethoscope mr-3 text-green-600"></i>
          Demandes de consultation
        </h1>
        <p class="text-gray-600">Gérez les demandes de consultation des paysans</p>
      </div>

      <!-- Loading State -->
      <div v-if="loading" class="flex justify-center items-center py-12">
        <div class="animate-spin rounded-full h-12 w-12 border-b-2 border-green-600"></div>
        <span class="ml-3 text-gray-600 text-lg">Chargement des consultations...</span>
      </div>

      <!-- Empty State -->
      <div v-else-if="consultations.length === 0" class="text-center py-12">
        <div class="mx-auto w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mb-4">
          <i class="fas fa-inbox text-4xl text-gray-400"></i>
        </div>
        <h3 class="text-lg font-medium text-gray-900 mb-2">Aucune demande</h3>
        <p class="text-gray-500">Il n'y a pas de demandes de consultation pour le moment.</p>
      </div>

      <!-- Consultations List -->
      <div v-else class="space-y-6">
        <div
          v-for="consultation in consultations"
          :key="consultation.id"
          class="bg-white rounded-xl shadow-sm border border-gray-200 hover:shadow-md transition-all duration-200 overflow-hidden"
        >

          <!-- Consultation Header -->
          <div class="px-6 py-4 border-b border-gray-200 bg-gray-50">
            <div class="flex items-center justify-between">
              <div class="flex items-center space-x-3">
                <div class="flex-shrink-0">
                  <div class="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                    <i class="fas fa-user text-green-600"></i>
                  </div>
                </div>
                <div>
                  <h3 class="text-lg font-semibold text-gray-900">
                    {{ consultation.paysan?.username || consultation.paysan?.email || 'Utilisateur inconnu' }}
                  </h3>
                  <p class="text-sm text-gray-500">
                    <i class="fas fa-calendar mr-1"></i>
                    {{ formatDate(consultation.created_at) }}
                  </p>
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
            <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">

              <!-- Main Info -->
              <div class="lg:col-span-2">
                <div class="mb-4">
                  <h4 class="text-sm font-medium text-gray-500 mb-1">Sujet de la consultation</h4>
                  <p class="text-lg font-semibold text-gray-900">{{ consultation.sujet }}</p>
                </div>

                <div>
                  <h4 class="text-sm font-medium text-gray-500 mb-2">Description détaillée</h4>
                  <p class="text-gray-700 leading-relaxed">{{ consultation.description }}</p>
                </div>
              </div>

              <!-- Actions -->
              <div class="lg:col-span-1 flex flex-col justify-center">
                <div v-if="consultation.status === 'pending'" class="space-y-3">
                  <button
                    @click="acceptConsultation(consultation.id)"
                    :disabled="isProcessing === consultation.id"
                    class="w-full inline-flex items-center justify-center px-4 py-3 border border-transparent text-sm font-medium rounded-lg text-white bg-green-600 hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500 disabled:opacity-50 disabled:cursor-not-allowed transition-colors duration-200"
                  >
                    <i v-if="isProcessing === consultation.id" class="fas fa-spinner fa-spin mr-2"></i>
                    <i v-else class="fas fa-check mr-2"></i>
                    Accepter la demande
                  </button>

                  <button
                    @click="rejectConsultation(consultation.id)"
                    :disabled="isProcessing === consultation.id"
                    class="w-full inline-flex items-center justify-center px-4 py-3 border border-gray-300 text-sm font-medium rounded-lg text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-500 disabled:opacity-50 disabled:cursor-not-allowed transition-colors duration-200"
                  >
                    <i class="fas fa-times mr-2"></i>
                    Refuser la demande
                  </button>
                </div>

                <div v-else class="text-center">
                  <div class="inline-flex items-center px-4 py-2 bg-gray-100 rounded-lg">
                    <i class="fas fa-info-circle text-gray-500 mr-2"></i>
                    <span class="text-sm text-gray-600">
                      {{ consultation.status === 'accepted' ? 'Demande acceptée' : 'Demande traitée' }}
                    </span>
                  </div>
                </div>
              </div>

            </div>
          </div>

        </div>
      </div>

      <!-- Stats Footer -->
      <div v-if="consultations.length > 0" class="mt-8 bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <div class="grid grid-cols-1 md:grid-cols-3 gap-4 text-center">
          <div>
            <div class="text-2xl font-bold text-gray-900">{{ consultations.length }}</div>
            <div class="text-sm text-gray-500">Total demandes</div>
          </div>
          <div>
            <div class="text-2xl font-bold text-yellow-600">
              {{ consultations.filter(c => c.status === 'pending').length }}
            </div>
            <div class="text-sm text-gray-500">En attente</div>
          </div>
          <div>
            <div class="text-2xl font-bold text-green-600">
              {{ consultations.filter(c => c.status === 'accepted').length }}
            </div>
            <div class="text-sm text-gray-500">Acceptées</div>
          </div>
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
const isProcessing = ref(null)

/* =========================
   FETCH CONSULTATIONS
========================= */
const fetchConsultations = async () => {
  loading.value = true
  try {
    const res = await api.get("/consultations/")
    consultations.value = res.data
  } catch (e) {
    console.error("Erreur chargement consultations", e)
  } finally {
    loading.value = false
  }
}

/* =========================
   ACCEPT
========================= */
const acceptConsultation = async (id) => {
  try {
    isProcessing.value = id
    await api.post(`/consultations/${id}/accept/`)
    await fetchConsultations()
  } catch (e) {
    console.error("Erreur acceptation", e)
    alert("Erreur lors de l'acceptation de la consultation")
  } finally {
    isProcessing.value = null
  }
}

/* =========================
   REJECT
========================= */
const rejectConsultation = async (id) => {
  try {
    isProcessing.value = id
    await api.post(`/consultations/${id}/reject/`)
    await fetchConsultations()
  } catch (e) {
    console.error("Erreur refus", e)
    alert("Erreur lors du refus de la consultation")
  } finally {
    isProcessing.value = null
  }
}

/* =========================
   STATUS UTILITIES
========================= */
const getStatusClasses = (status) => {
  const statusMap = {
    'pending': 'bg-yellow-100 text-yellow-800',
    'accepted': 'bg-green-100 text-green-800',
    'rejected': 'bg-red-100 text-red-800',
    'completed': 'bg-blue-100 text-blue-800'
  }
  return statusMap[status] || 'bg-gray-100 text-gray-800'
}

const getStatusIcon = (status) => {
  const iconMap = {
    'pending': 'fas fa-clock',
    'accepted': 'fas fa-check-circle',
    'rejected': 'fas fa-times-circle',
    'completed': 'fas fa-check-double'
  }
  return iconMap[status] || 'fas fa-question-circle'
}

const getStatusLabel = (status) => {
  const labelMap = {
    'pending': 'En attente',
    'accepted': 'Acceptée',
    'rejected': 'Refusée',
    'completed': 'Terminée'
  }
  return labelMap[status] || status
}

const formatDate = (dateString) => {
  if (!dateString) return 'Date inconnue'

  try {
    const date = new Date(dateString)
    return date.toLocaleDateString('fr-FR', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    })
  } catch (err) {
    return 'Date inconnue'
  }
}

onMounted(fetchConsultations)
</script>
