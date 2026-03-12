<template>
  <div class="p-6">

    <!-- CHARGEMENT -->
    <div v-if="loading" class="text-center text-gray-500">
      Chargement du profil expert...
    </div>

    <!-- ERREUR -->
    <div v-else-if="error" class="text-center text-red-500">
      {{ error }}
    </div>

    <!-- PROFIL / FORMULAIRE -->
    <div v-else class="max-w-xl mx-auto bg-white shadow rounded p-6">
      <h2 class="text-2xl font-bold mb-4">Profil Expert</h2>

      <!-- AFFICHAGE OU MODIFICATION -->
      <div v-if="!editMode">
        <p><strong>Nom :</strong> {{ expert.user.username }}</p>
        <p><strong>Email :</strong> {{ expert.user.email }}</p>
        <p><strong>Domaine :</strong> {{ expert.domaine }}</p>
        <p><strong>Expérience :</strong> {{ expert.experience }} ans</p>
        <p class="mt-2"><strong>Description :</strong></p>
        <p>{{ expert.description }}</p>

        <button @click="editMode = true"
                class="mt-4 bg-green-600 text-white px-4 py-2 rounded">
          Modifier
        </button>
      </div>

      <div v-else>
        <label class="block mt-2">
          Domaine :
          <input v-model="form.domaine" class="border rounded px-2 py-1 w-full"/>
        </label>

        <label class="block mt-2">
          Expérience (années) :
          <input type="number" v-model="form.experience" class="border rounded px-2 py-1 w-full"/>
        </label>

        <label class="block mt-2">
          Description :
          <textarea v-model="form.description" class="border rounded px-2 py-1 w-full"></textarea>
        </label>

        <div class="mt-4 flex gap-2">
          <button @click="updateProfile"
                  class="bg-blue-600 text-white px-4 py-2 rounded">
            Enregistrer
          </button>
          <button @click="cancelEdit"
                  class="bg-gray-400 text-white px-4 py-2 rounded">
            Annuler
          </button>
        </div>
      </div>
    </div>

  </div>
</template>

<script setup>
import { ref, onMounted } from "vue"
import api from "@/api/axios"

const expert = ref(null)
const loading = ref(true)
const error = ref(null)
const editMode = ref(false)

const form = ref({
  domaine: "",
  experience: 0,
  description: "",
})

async function loadProfile() {
  loading.value = true
  error.value = null

  try {
    // ✅ JWT → PAS de withCredentials
    const response = await api.get("/experts/me/")
    expert.value = response.data

    form.value.domaine = expert.value.domaine
    form.value.experience = expert.value.experience
    form.value.description = expert.value.description

  } catch (err) {
    console.error(err)

    if (err.response?.status === 401) {
      error.value = "Session expirée. Veuillez vous reconnecter."
    } else {
      error.value = "Impossible de charger le profil expert"
    }

  } finally {
    loading.value = false
  }
}

async function updateProfile() {
  loading.value = true
  error.value = null

  try {
    // ✅ JWT → PAS de withCredentials
    const response = await api.put("/experts/me/", form.value)
    expert.value = response.data
    editMode.value = false

  } catch (err) {
    console.error(err)
    error.value = "Impossible de mettre à jour le profil"

  } finally {
    loading.value = false
  }
}

function cancelEdit() {
  editMode.value = false
  form.value = {
    domaine: expert.value.domaine,
    experience: expert.value.experience,
    description: expert.value.description,
  }
}

onMounted(loadProfile)
</script>
