<template>
  <div class="p-6">

    <h1 class="text-2xl font-bold mb-6 text-gray-800">
      Demandes de consultation
    </h1>

    <!-- LOADING -->
    <div v-if="loading" class="text-gray-500">
      Chargement des consultations...
    </div>

    <!-- EMPTY -->
    <div v-else-if="consultations.length === 0" class="text-gray-500">
      Aucune demande pour le moment.
    </div>

    <!-- LIST -->
    <div
      v-else
      class="space-y-4"
    >
      <div
        v-for="consultation in consultations"
        :key="consultation.id"
        class="bg-white p-5 rounded-xl shadow flex justify-between items-center"
      >
        <!-- INFOS -->
        <div>
          <p class="font-semibold text-gray-800">
            Paysan :
            <span class="text-green-600">
              {{ consultation.paysan.username }}
            </span>
          </p>

          <p class="text-sm text-gray-600 mt-1">
            Sujet : {{ consultation.sujet }}
          </p>

          <p class="text-sm text-gray-500 mt-1">
            {{ consultation.description }}
          </p>

          <p class="mt-2 text-sm">
            Statut :
            <span
              :class="statusClass(consultation.status)"
              class="font-semibold"
            >
              {{ consultation.status }}
            </span>
          </p>
        </div>

        <!-- ACTIONS -->
        <div v-if="consultation.status === 'pending'" class="flex gap-3">
          <button
            @click="acceptConsultation(consultation.id)"
            class="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700"
          >
            Accepter
          </button>

          <button
            @click="rejectConsultation(consultation.id)"
            class="px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600"
          >
            Refuser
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
    await api.post(`/consultations/${id}/accept/`)
    fetchConsultations()
  } catch (e) {
    console.error("Erreur acceptation", e)
  }
}

/* =========================
   REJECT
========================= */
const rejectConsultation = async (id) => {
  try {
    await api.post(`/consultations/${id}/reject/`)
    fetchConsultations()
  } catch (e) {
    console.error("Erreur refus", e)
  }
}

/* =========================
   STATUS COLOR
========================= */
const statusClass = (status) => {
  switch (status) {
    case "pending":
      return "text-yellow-500"
    case "accepted":
      return "text-green-600"
    case "rejected":
      return "text-red-500"
    default:
      return "text-gray-500"
  }
}

onMounted(fetchConsultations)
</script>
