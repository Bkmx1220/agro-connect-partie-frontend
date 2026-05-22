<template>
  <div class="min-h-screen bg-gray-50 py-10">
    <div class="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">

      <header class="mb-8">
        <div class="rounded-3xl overflow-hidden bg-gradient-to-r from-emerald-600 via-green-600 to-lime-500 shadow-xl">
          <div class="p-8 text-white">
            <h1 class="text-3xl sm:text-4xl font-semibold">Mon Profil Expert</h1>
            <p class="mt-2 text-sm sm:text-base text-emerald-100 max-w-2xl">
              Gérez vos informations de profil, mettez à jour votre domaine d'expertise et affirmez votre présence auprès des paysans et des éleveurs.
            </p>
          </div>
        </div>
      </header>

      <div v-if="loading" class="rounded-3xl bg-white shadow-sm border border-gray-200 p-10 text-center">
        <div class="inline-flex items-center justify-center h-12 w-12 rounded-full bg-green-100 text-green-600 mb-4">
          <i class="fas fa-spinner fa-spin"></i>
        </div>
        <p class="text-gray-700 text-lg">Chargement de votre profil...</p>
      </div>

      <div v-else-if="error" class="rounded-3xl bg-red-50 border border-red-200 p-6 text-red-700 shadow-sm">
        {{ error }}
      </div>

      <div v-else-if="!profileExists" class="rounded-3xl bg-white border border-dashed border-gray-300 p-10 text-center shadow-sm">
        <div class="mx-auto mb-6 h-24 w-24 rounded-full bg-green-50 text-green-600 flex items-center justify-center text-3xl">
          <i class="fas fa-user-plus"></i>
        </div>
        <h2 class="text-2xl font-semibold text-gray-900">Votre profil expert n'existe pas encore</h2>
        <p class="mt-2 text-gray-600 max-w-xl mx-auto">
          Créez votre profil pour commencer à recevoir des demandes de consultation et mettre en avant votre expertise.
        </p>
        <button
          @click="editMode = true"
          class="mt-8 inline-flex items-center justify-center rounded-full bg-green-600 px-6 py-3 text-white text-sm font-semibold shadow hover:bg-green-700 transition-colors duration-200"
        >
          <i class="fas fa-plus-circle mr-2"></i>
          Créer mon profil
        </button>
      </div>

      <div v-else class="grid gap-8 lg:grid-cols-2">

        <section class="space-y-6">
          <div class="rounded-3xl bg-white border border-gray-200 shadow-sm overflow-hidden">
            <div class="bg-gray-50 p-6">
              <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div>
                  <h2 class="text-2xl font-semibold text-gray-900">{{ expert?.user?.username }}</h2>
                  <p class="text-sm text-gray-500 mt-1">{{ expert?.user?.email }}</p>
                </div>
                <div class="inline-flex items-center rounded-full bg-emerald-100 px-4 py-2 text-sm font-medium text-emerald-700">
                  <i class="fas fa-seedling mr-2"></i>
                  Expert Agricole
                </div>
              </div>
            </div>

            <div class="p-6 space-y-4">
              <div class="grid gap-4 sm:grid-cols-2">
                <div class="rounded-3xl bg-green-50 p-5 border border-green-100">
                  <p class="text-sm uppercase tracking-wide text-gray-500">Domaine</p>
                  <p class="mt-2 text-lg font-semibold text-gray-900">{{ expert?.domaine || 'Non défini' }}</p>
                </div>
                <div class="rounded-3xl bg-blue-50 p-5 border border-blue-100">
                  <p class="text-sm uppercase tracking-wide text-gray-500">Expérience</p>
                  <p class="mt-2 text-lg font-semibold text-gray-900">{{ expert?.experience || 0 }} ans</p>
                </div>
              </div>

              <div class="rounded-3xl bg-gray-50 p-5 border border-gray-100">
                <p class="text-sm uppercase tracking-wide text-gray-500">Description</p>
                <p class="mt-3 text-gray-700 leading-7">{{ expert?.description || 'Aucune description disponible pour le moment.' }}</p>
              </div>
            </div>
          </div>

          <div class="rounded-3xl bg-white border border-gray-200 shadow-sm p-6">
            <div class="flex items-center justify-between">
              <div>
                <p class="text-sm text-gray-500">Dernière mise à jour</p>
                <p class="text-lg font-semibold text-gray-900">{{ expert?.updated_at ? new Date(expert.updated_at).toLocaleDateString('fr-FR') : 'Non renseignée' }}</p>
              </div>
              <button
                @click="editMode = true"
                class="inline-flex items-center rounded-full bg-blue-600 px-5 py-3 text-sm font-semibold text-white hover:bg-blue-700 transition-colors duration-200"
              >
                <i class="fas fa-edit mr-2"></i>
                Modifier
              </button>
            </div>
          </div>
        </section>

        <aside class="space-y-6">
          <div class="rounded-3xl bg-white border border-gray-200 shadow-sm p-6">
            <div class="flex items-center justify-between gap-3">
              <div>
                <h3 class="text-lg font-semibold text-gray-900">Résumé du profil</h3>
                <p class="mt-2 text-sm text-gray-600">
                  Gardez votre profil à jour pour aider les paysans à vous trouver plus facilement.
                </p>
              </div>
              <div class="h-12 w-12 rounded-2xl bg-emerald-100 text-emerald-700 flex items-center justify-center">
                <i class="fas fa-user-circle text-xl"></i>
              </div>
            </div>

            <div class="mt-6 space-y-3">
              <div class="rounded-2xl bg-gray-50 p-4 border border-gray-100">
                <p class="text-sm text-gray-500">Domaine principal</p>
                <p class="mt-2 text-gray-900">{{ expert?.domaine || 'Non défini' }}</p>
              </div>
              <div class="rounded-2xl bg-gray-50 p-4 border border-gray-100">
                <p class="text-sm text-gray-500">Niveau d'expérience</p>
                <p class="mt-2 text-gray-900">{{ expert?.experience || 0 }} ans</p>
              </div>
            </div>
          </div>

          <div class="rounded-3xl bg-white border border-gray-200 shadow-sm p-6">
            <h3 class="text-lg font-semibold text-gray-900">Actions rapides</h3>
            <p class="mt-2 text-sm text-gray-600">Accédez rapidement aux fonctions clés de votre profil.</p>
            <div class="mt-6 space-y-3">
              <button
                @click="editMode = true"
                class="w-full inline-flex items-center justify-center rounded-full bg-green-600 px-5 py-3 text-sm font-semibold text-white hover:bg-green-700 transition-colors duration-200"
              >
                <i class="fas fa-pencil-alt mr-2"></i>
                Mettre à jour mes informations
              </button>
              <button
                class="w-full inline-flex items-center justify-center rounded-full border border-gray-200 bg-white px-5 py-3 text-sm font-semibold text-gray-700 hover:bg-gray-50 transition-colors duration-200"
              >
                <i class="fas fa-info-circle mr-2"></i>
                Voir votre profil public
              </button>
            </div>
          </div>
        </aside>
      </div>

      <transition name="fade" mode="out-in">
        <div v-if="editMode" class="mt-8 rounded-3xl bg-white border border-gray-200 shadow-sm p-8">
          <div class="flex items-center justify-between gap-4 mb-8">
            <div>
              <h2 class="text-2xl font-semibold text-gray-900">{{ profileExists ? 'Modifier mon profil' : 'Créer mon profil' }}</h2>
              <p class="mt-2 text-sm text-gray-500">
                Fournissez vos informations d’expertise pour créer un profil convaincant.
              </p>
            </div>
            <button
              @click="editMode = false"
              class="inline-flex items-center rounded-full border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors duration-200"
            >
              Annuler
            </button>
          </div>

          <form @submit.prevent="profileExists ? updateProfile() : createProfile()" class="space-y-6">
            <div class="grid gap-6 md:grid-cols-2">
              <label class="space-y-2">
                <span class="text-sm font-medium text-gray-700">Domaine</span>
                <input
                  v-model="form.domaine"
                  type="text"
                  placeholder="Agriculture durable, arboriculture..."
                  class="w-full rounded-3xl border border-gray-300 bg-gray-50 px-4 py-3 text-gray-900 focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-100 transition-colors duration-200"
                  required
                />
              </label>

              <label class="space-y-2">
                <span class="text-sm font-medium text-gray-700">Expérience (années)</span>
                <input
                  v-model.number="form.experience"
                  type="number"
                  min="0"
                  placeholder="5"
                  class="w-full rounded-3xl border border-gray-300 bg-gray-50 px-4 py-3 text-gray-900 focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-100 transition-colors duration-200"
                  required
                />
              </label>
            </div>

            <label class="space-y-2">
              <span class="text-sm font-medium text-gray-700">Description</span>
              <textarea
                v-model="form.description"
                rows="6"
                placeholder="Présentez votre expérience, vos services et vos spécialités..."
                class="w-full rounded-3xl border border-gray-300 bg-gray-50 px-4 py-4 text-gray-900 focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-100 transition-colors duration-200 resize-none"
                required
              ></textarea>
            </label>

            <div class="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <button
                type="submit"
                class="inline-flex items-center justify-center rounded-full bg-green-600 px-6 py-3 text-sm font-semibold text-white shadow hover:bg-green-700 transition-colors duration-200"
              >
                <i class="fas fa-save mr-2"></i>
                Enregistrer mon profil
              </button>
              <p class="text-sm text-gray-500">Vos modifications seront enregistrées immédiatement après validation.</p>
            </div>
          </form>
        </div>
      </transition>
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
const profileExists = ref(true)

const form = ref({
  domaine: "",
  experience: 0,
  description: "",
})

// 🔍 Charger profil
async function loadProfile() {
  loading.value = true
  error.value = null

  try {
    const res = await api.get("/experts/me/")
    expert.value = res.data
    profileExists.value = true

    form.value = {
      domaine: res.data.domaine || "",
      experience: res.data.experience || 0,
      description: res.data.description || "",
    }

  } catch (err) {

    if (err.response?.status === 404) {
      profileExists.value = false
    } else {
      error.value = "Erreur chargement profil"
    }

  } finally {
    loading.value = false
  }
}

// ➕ Créer profil
async function createProfile() {
  try {
    loading.value = true

    const res = await api.post("/experts/me/", form.value)

    expert.value = res.data
    profileExists.value = true
    editMode.value = false

  } catch {
    error.value = "Erreur création profil"
  } finally {
    loading.value = false
  }
}

// ✏️ Modifier profil
async function updateProfile() {
  try {
    loading.value = true

    const res = await api.put("/experts/me/", form.value)

    expert.value = res.data
    editMode.value = false

  } catch {
    error.value = "Erreur modification profil"
  } finally {
    loading.value = false
  }
}

onMounted(loadProfile)
</script>