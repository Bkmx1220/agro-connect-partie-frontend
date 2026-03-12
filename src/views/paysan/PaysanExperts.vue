<template>
  <div>
    <h1 class="text-2xl font-bold mb-6 text-gray-800">
      Experts agricoles disponibles
    </h1>

    <!-- LOADING -->
    <div v-if="loading" class="text-gray-500">
      Chargement des experts...
    </div>

    <!-- LISTE DES EXPERTS -->
    <div
      v-else
      class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
    >
      <div
        v-for="expert in experts"
        :key="expert.id"
        class="bg-white rounded-xl shadow p-5 flex flex-col justify-between"
      >
        <div>
          <h3 class="font-semibold text-lg text-gray-800">
            {{ expert.user.username }}
          </h3>

          <p class="text-sm text-gray-500">
            Domaine : {{ expert.domaine }}
          </p>

          <p class="text-sm text-gray-500">
            Expérience : {{ expert.experience }} ans
          </p>

          <p class="text-sm text-gray-600 mt-2">
            {{ expert.description }}
          </p>
        </div>

        <button
          class="mt-4 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition disabled:opacity-50"
          :disabled="sendingId === expert.id"
          @click="openModal(expert)"
        >
          Demander une consultation
        </button>
      </div>
    </div>

    <!-- MODAL DEMANDE -->
    <div
      v-if="selectedExpert"
      class="fixed inset-0 bg-black/40 flex items-center justify-center z-50"
    >
      <div class="bg-white rounded-xl w-full max-w-md p-6">
        <h2 class="font-bold text-lg mb-4">
          Consultation avec {{ selectedExpert.user.username }}
        </h2>

        <form @submit.prevent="sendConsultation" class="space-y-4">
          <input
            v-model="form.sujet"
            type="text"
            placeholder="Sujet"
            class="w-full border rounded-lg px-4 py-2"
            required
          />

          <textarea
            v-model="form.description"
            placeholder="Décrivez votre problème"
            class="w-full border rounded-lg px-4 py-2"
            rows="4"
            required
          ></textarea>

          <div class="flex justify-end gap-3">
            <button
              type="button"
              @click="closeModal"
              class="px-4 py-2 border rounded-lg"
            >
              Annuler
            </button>

            <button
              type="submit"
              class="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700"
            >
              Envoyer
            </button>
          </div>
        </form>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from "vue"
import api from "@/api/axios"

const experts = ref([])
const loading = ref(true)

const selectedExpert = ref(null)
const sendingId = ref(null)

const form = ref({
  sujet: "",
  description: "",
})

/* =========================
   FETCH EXPERTS
========================= */
const fetchExperts = async () => {
  try {
    const res = await api.get("/experts/")
    experts.value = res.data
  } catch (e) {
    console.error("Erreur chargement experts", e)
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
}

const closeModal = () => {
  selectedExpert.value = null
}

/* =========================
   SEND CONSULTATION
========================= */
const sendConsultation = async () => {
  if (!selectedExpert.value) return

  sendingId.value = selectedExpert.value.id

  try {
    await api.post("/consultations/", {
      sujet: form.value.sujet,
      description: form.value.description,
      expert: selectedExpert.value.user.id,
    })

    alert("Demande envoyée avec succès")
    closeModal()
  } catch (e) {
    console.error("Erreur consultation", e)
    alert("Erreur lors de l'envoi")
  } finally {
    sendingId.value = null
  }
}

onMounted(fetchExperts)
</script>
