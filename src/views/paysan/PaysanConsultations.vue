<template>
  <div class="p-6">

    <!-- TITLE -->
    <h1 class="text-2xl font-bold text-gray-800 mb-6">
      Mes consultations
    </h1>

    <!-- LOADING -->
    <div v-if="loading" class="text-gray-500">
      Chargement des consultations...
    </div>

    <!-- EMPTY -->
    <div v-else-if="consultations.length === 0" class="text-gray-500">
      Aucune consultation pour le moment.
    </div>

    <!-- LIST -->
    <div v-else class="space-y-4">

      <div
        v-for="consultation in consultations"
        :key="consultation.id"
        class="bg-white rounded-lg shadow p-5 flex justify-between items-center"
      >
        <!-- LEFT -->
        <div>
          <h3 class="font-semibold text-lg text-gray-800">
            {{ consultation.sujet }}
          </h3>

          <p class="text-sm text-gray-500 mt-1">
            Expert :
            <span v-if="consultation.expert">
              {{ consultation.expert.username }}
            </span>
            <span v-else class="italic">
              Non assigné
            </span>
          </p>

          <p class="text-xs text-gray-400 mt-1">
            Créée le {{ formatDate(consultation.created_at) }}
          </p>
        </div>

        <!-- RIGHT -->
        <div class="flex items-center gap-3">

          <!-- STATUS -->
          <span
            class="px-3 py-1 text-xs rounded-full font-semibold"
            :class="statusClass(consultation.status)"
          >
            {{ statusLabel(consultation.status) }}
          </span>

          <!-- DISCUTER -->
          <router-link
            v-if="consultation.status === 'accepted'"
            :to="`/paysan/messages/${consultation.id}`"
            class="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 text-sm"
          >
            Discuter
          </router-link>

          <!-- SUPPRIMER -->
          <button
            v-if="consultation.status === 'pending'"
            @click="deleteConsultation(consultation.id)"
            class="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 text-sm"
          >
            Supprimer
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

/* =========================
   FETCH CONSULTATIONS
========================= */
const fetchConsultations = async () => {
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
   DELETE CONSULTATION
========================= */
const deleteConsultation = async (id) => {
  if (!confirm("Voulez-vous vraiment supprimer cette consultation ?")) return

  try {
    await api.delete(`/consultations/${id}/`)
    consultations.value = consultations.value.filter(c => c.id !== id)
    alert("Consultation supprimée avec succès.")
  } catch (e) {
    console.error("Erreur suppression consultation", e)
    alert("Impossible de supprimer la consultation.")
  }
}

/* =========================
   HELPERS
========================= */
const statusLabel = (status) => {
  return {
    pending: "En attente",
    accepted: "Acceptée",
    rejected: "Refusée",
    completed: "Terminée",
  }[status] || status
}

const statusClass = (status) => {
  return {
    pending: "bg-yellow-100 text-yellow-700",
    accepted: "bg-green-100 text-green-700",
    rejected: "bg-red-100 text-red-700",
    completed: "bg-gray-200 text-gray-700",
  }[status]
}

const formatDate = (date) => {
  return new Date(date).toLocaleDateString()
}

onMounted(fetchConsultations)
</script>
