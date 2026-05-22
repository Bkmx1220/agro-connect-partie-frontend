<template>
  <div class="p-6 bg-gray-50 min-h-screen">

    <!-- HEADER -->
    <div class="flex justify-between items-center mb-6">
      <h1 class="text-2xl font-bold text-gray-800">
        🐄 Mes Consultations Élevage
      </h1>

      <button
        @click="showForm = true"
        class="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700"
      >
        + Nouvelle consultation
      </button>
    </div>

    <!-- LISTE -->
    <div v-if="loading" class="text-center py-10">
      Chargement...
    </div>

    <div v-else class="grid gap-4">
      <div
        v-for="c in consultations"
        :key="c.id"
        class="bg-white p-4 rounded-xl shadow"
      >
        <div class="flex justify-between">
          <div>
            <h3 class="font-semibold text-lg">
              {{ c.title }}
            </h3>
            <p class="text-gray-600 text-sm">
              {{ c.description }}
            </p>
          </div>

          <span
            class="px-3 py-1 text-sm rounded-full"
            :class="statusClass(c.status)"
          >
            {{ c.status }}
          </span>
        </div>

        <div class="mt-3 text-sm text-gray-500">
          📅 {{ formatDate(c.created_at) }}
        </div>
      </div>
    </div>

    <!-- FORMULAIRE -->
    <div v-if="showForm" class="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center">
      <div class="bg-white w-full max-w-md p-6 rounded-xl shadow-xl">

        <h2 class="text-xl font-bold mb-4">
          Nouvelle consultation
        </h2>

        <form @submit.prevent="createConsultation">

          <input
            v-model="form.title"
            placeholder="Titre"
            class="w-full mb-3 p-2 border rounded"
            required
          />

          <textarea
            v-model="form.description"
            placeholder="Décris ton problème"
            class="w-full mb-3 p-2 border rounded"
            required
          ></textarea>

          <select
            v-model="form.type_animal"
            class="w-full mb-3 p-2 border rounded"
          >
            <option value="">Type d'animal</option>
            <option value="bovin">Bovin</option>
            <option value="volaille">Volaille</option>
            <option value="caprin">Caprin</option>
          </select>

          <div class="flex justify-end gap-2">
            <button
              type="button"
              @click="showForm = false"
              class="px-4 py-2 bg-gray-200 rounded"
            >
              Annuler
            </button>

            <button
              type="submit"
              class="px-4 py-2 bg-green-600 text-white rounded"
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

const consultations = ref([])
const loading = ref(true)
const showForm = ref(false)

const form = ref({
  title: "",
  description: "",
  type_animal: ""
})

async function loadConsultations() {
  try {
    const res = await api.get("/consultations/")
    consultations.value = res.data
  } catch (err) {
    console.error(err)
  } finally {
    loading.value = false
  }
}

async function createConsultation() {
  try {
    await api.post("/consultations/", form.value)

    showForm.value = false
    form.value = {
      title: "",
      description: "",
      type_animal: ""
    }

    loadConsultations()

  } catch (err) {
    console.error(err)
  }
}

function formatDate(date) {
  return new Date(date).toLocaleDateString()
}

function statusClass(status) {
  switch (status) {
    case "pending":
      return "bg-yellow-100 text-yellow-700"
    case "accepted":
      return "bg-blue-100 text-blue-700"
    case "completed":
      return "bg-green-100 text-green-700"
    default:
      return "bg-gray-100 text-gray-700"
  }
}

onMounted(loadConsultations)
</script>