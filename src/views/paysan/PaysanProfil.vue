<template>
  <div class="p-6">

    <!-- CHARGEMENT -->
    <div v-if="loading" class="text-center text-gray-500">
      Chargement du profil paysan...
    </div>

    <!-- ERREUR -->
    <div v-else-if="error" class="text-center text-red-500">
      {{ error }}
    </div>

    <!-- PROFIL -->
    <div v-else class="max-w-xl mx-auto bg-white shadow rounded p-6">
      <h2 class="text-2xl font-bold mb-4">Profil Paysan</h2>

      <!-- AFFICHAGE -->
      <div v-if="!editMode">
        <p><strong>Nom d’utilisateur :</strong> {{ paysan.username }}</p>
        <p><strong>Email :</strong> {{ paysan.email }}</p>
        <p><strong>Téléphone :</strong> {{ paysan.phone || "—" }}</p>
        <p><strong>Prénom :</strong> {{ paysan.first_name || "—" }}</p>
        <p><strong>Nom :</strong> {{ paysan.last_name || "—" }}</p>

        <button
          @click="editMode = true"
          class="mt-4 bg-green-600 text-white px-4 py-2 rounded"
        >
          Modifier
        </button>
      </div>

      <!-- MODIFICATION -->
      <div v-else>
        <label class="block mt-2">
          Prénom :
          <input v-model="form.first_name" class="border rounded px-2 py-1 w-full" />
        </label>

        <label class="block mt-2">
          Nom :
          <input v-model="form.last_name" class="border rounded px-2 py-1 w-full" />
        </label>

        <label class="block mt-2">
          Téléphone :
          <input v-model="form.phone" class="border rounded px-2 py-1 w-full" />
        </label>

        <div class="mt-4 flex gap-2">
          <button
            @click="updateProfile"
            class="bg-blue-600 text-white px-4 py-2 rounded"
          >
            Enregistrer
          </button>

          <button
            @click="cancelEdit"
            class="bg-gray-400 text-white px-4 py-2 rounded"
          >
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

const paysan = ref(null)
const loading = ref(true)
const error = ref(null)
const editMode = ref(false)

const form = ref({
  first_name: "",
  last_name: "",
  phone: "",
})

async function loadProfile() {
  loading.value = true
  error.value = null

  try {
    const res = await api.get("/paysans/me/")
    paysan.value = res.data

    form.value.first_name = paysan.value.first_name
    form.value.last_name = paysan.value.last_name
    form.value.phone = paysan.value.phone

  } catch (err) {
    console.error(err)

    if (err.response?.status === 401) {
      error.value = "Session expirée. Veuillez vous reconnecter."
    } else {
      error.value = "Impossible de charger le profil paysan."
    }

  } finally {
    loading.value = false
  }
}

async function updateProfile() {
  loading.value = true
  error.value = null

  try {
    const res = await api.put("/paysans/me/", form.value)
    paysan.value = res.data
    editMode.value = false

  } catch (err) {
    console.error(err)
    error.value = "Impossible de mettre à jour le profil."

  } finally {
    loading.value = false
  }
}

function cancelEdit() {
  editMode.value = false
  form.value = {
    first_name: paysan.value.first_name,
    last_name: paysan.value.last_name,
    phone: paysan.value.phone,
  }
}

onMounted(loadProfile)
</script>

<style scoped>
/* optionnel */
</style>
