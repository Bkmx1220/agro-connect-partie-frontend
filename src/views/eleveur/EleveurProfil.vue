<template>
  <div class="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-green-50 py-12">
    <div class="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">

      <!-- HEADER -->
      <header class="mb-10 rounded-2xl bg-gradient-to-r from-green-700 via-emerald-600 to-teal-600 p-8 text-white shadow-2xl">
        <div class="flex items-center gap-4 mb-3">
          <i class="fas fa-user-circle text-5xl opacity-90"></i>
          <div>
            <h1 class="text-4xl font-bold">Mon Profil Éleveur</h1>
            <p class="mt-1 text-sm opacity-90">
              Gérez vos informations et suivez vos activités d'élevage
            </p>
          </div>
        </div>
      </header>

      <!-- LOADING -->
      <div v-if="loading" class="flex flex-col items-center justify-center py-16">
        <div class="mb-4">
          <i class="fas fa-spinner fa-spin text-5xl text-green-600"></i>
        </div>
        <p class="text-lg text-gray-600 font-medium">Chargement de votre profil...</p>
      </div>

      <!-- ERROR -->
      <div v-else-if="error" class="bg-gradient-to-r from-red-50 to-rose-50 border-l-4 border-red-500 p-6 rounded-lg shadow-md">
        <div class="flex items-center gap-3">
          <i class="fas fa-exclamation-circle text-2xl text-red-600"></i>
          <p class="text-red-700 font-medium">{{ error }}</p>
        </div>
      </div>

      <!-- PROFILE -->
      <div v-else>
        <!-- STATS CARDS -->
        <div class="grid md:grid-cols-3 gap-5 mb-8">
          <div class="bg-white/80 backdrop-blur-sm p-6 rounded-xl shadow-md border border-green-100 hover:shadow-lg transition-shadow">
            <div class="flex items-center gap-4">
              <div class="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                <i class="fas fa-leaf text-green-600 text-xl"></i>
              </div>
              <div>
                <p class="text-gray-500 text-sm">Statut</p>
                <p class="text-lg font-bold text-gray-800">Éleveur Actif</p>
              </div>
            </div>
          </div>

          <div class="bg-white/80 backdrop-blur-sm p-6 rounded-xl shadow-md border border-amber-100 hover:shadow-lg transition-shadow">
            <div class="flex items-center gap-4">
              <div class="w-12 h-12 bg-amber-100 rounded-lg flex items-center justify-center">
                <i class="fas fa-cow text-amber-600 text-xl"></i>
              </div>
              <div>
                <p class="text-gray-500 text-sm">Gestion</p>
                <p class="text-lg font-bold text-gray-800">Animaux</p>
              </div>
            </div>
          </div>

          <div class="bg-white/80 backdrop-blur-sm p-6 rounded-xl shadow-md border border-blue-100 hover:shadow-lg transition-shadow">
            <div class="flex items-center gap-4">
              <div class="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                <i class="fas fa-chart-line text-blue-600 text-xl"></i>
              </div>
              <div>
                <p class="text-gray-500 text-sm">Suivi</p>
                <p class="text-lg font-bold text-gray-800">Sanitaire</p>
              </div>
            </div>
          </div>
        </div>

        <!-- INFO & SUMMARY -->
        <div class="grid md:grid-cols-2 gap-6 mb-8">

          <!-- INFO CARD -->
          <div class="bg-white/90 backdrop-blur-sm p-8 rounded-2xl shadow-lg border border-gray-100 hover:shadow-xl transition-shadow">
            <div class="flex items-center gap-3 mb-6">
              <i class="fas fa-id-card text-2xl text-green-600"></i>
              <h2 class="text-2xl font-bold text-gray-800">Informations Personnelles</h2>
            </div>

            <div class="space-y-4">
              <div class="pb-4 border-b border-gray-200">
                <p class="text-gray-500 text-sm font-semibold uppercase">Prénom</p>
                <p class="text-lg text-gray-800 font-medium mt-1">{{ eleveur.first_name }}</p>
              </div>

              <div class="pb-4 border-b border-gray-200">
                <p class="text-gray-500 text-sm font-semibold uppercase">Nom</p>
                <p class="text-lg text-gray-800 font-medium mt-1">{{ eleveur.last_name }}</p>
              </div>

              <div class="pb-4 border-b border-gray-200">
                <p class="text-gray-500 text-sm font-semibold uppercase">Email</p>
                <p class="text-lg text-gray-800 font-medium mt-1 flex items-center gap-2">
                  <i class="fas fa-envelope text-green-500"></i>
                  {{ eleveur.email }}
                </p>
              </div>

              <div>
                <p class="text-gray-500 text-sm font-semibold uppercase">Téléphone</p>
                <p class="text-lg text-gray-800 font-medium mt-1 flex items-center gap-2">
                  <i class="fas fa-phone text-green-500"></i>
                  {{ eleveur.phone }}
                </p>
              </div>
            </div>

            <button
              v-if="!editMode"
              @click="editMode = true"
              class="mt-6 w-full bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 text-white px-6 py-3 rounded-lg font-semibold transition-all duration-300 shadow-md hover:shadow-lg flex items-center justify-center gap-2"
            >
              <i class="fas fa-edit"></i>
              Modifier le Profil
            </button>
          </div>

          <!-- SUMMARY CARD -->
          <div class="bg-gradient-to-br from-green-50 to-emerald-50 p-8 rounded-2xl shadow-lg border border-green-200">
            <div class="flex items-center gap-3 mb-6">
              <i class="fas fa-chart-pie text-2xl text-green-600"></i>
              <h2 class="text-2xl font-bold text-gray-800">Résumé d'Activité</h2>
            </div>

            <div class="space-y-4">
              <div class="bg-white/60 p-4 rounded-lg hover:bg-white/80 transition-colors">
                <div class="flex items-center gap-3">
                  <div class="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                    <i class="fas fa-check-circle text-green-600"></i>
                  </div>
                  <div>
                    <p class="font-semibold text-gray-800">Éleveur Actif</p>
                    <p class="text-sm text-gray-500">Statut vérifié</p>
                  </div>
                </div>
              </div>

              <div class="bg-white/60 p-4 rounded-lg hover:bg-white/80 transition-colors">
                <div class="flex items-center gap-3">
                  <div class="w-10 h-10 bg-amber-100 rounded-full flex items-center justify-center">
                    <i class="fas fa-cow text-amber-600"></i>
                  </div>
                  <div>
                    <p class="font-semibold text-gray-800">Gestion des Animaux</p>
                    <p class="text-sm text-gray-500">Suivi en temps réel</p>
                  </div>
                </div>
              </div>

              <div class="bg-white/60 p-4 rounded-lg hover:bg-white/80 transition-colors">
                <div class="flex items-center gap-3">
                  <div class="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                    <i class="fas fa-heartbeat text-blue-600"></i>
                  </div>
                  <div>
                    <p class="font-semibold text-gray-800">Suivi Sanitaire</p>
                    <p class="text-sm text-gray-500">Consultations actives</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

        </div>

        <!-- EDIT FORM -->
        <div v-if="editMode" class="bg-white/90 backdrop-blur-sm p-8 rounded-2xl shadow-xl border border-gray-100">
          <div class="flex items-center gap-3 mb-6">
            <i class="fas fa-pen text-2xl text-green-600"></i>
            <h2 class="text-2xl font-bold text-gray-800">Modifier Votre Profil</h2>
          </div>

          <form @submit.prevent="updateProfile" class="space-y-5">

            <div>
              <label class="block text-sm font-semibold text-gray-700 mb-2">Prénom</label>
              <input
                v-model="form.first_name"
                placeholder="Entrez votre prénom"
                class="w-full border-2 border-gray-300 focus:border-green-500 focus:outline-none focus:ring-2 focus:ring-green-200 p-3 rounded-lg transition-colors"
              />
            </div>

            <div>
              <label class="block text-sm font-semibold text-gray-700 mb-2">Nom</label>
              <input
                v-model="form.last_name"
                placeholder="Entrez votre nom"
                class="w-full border-2 border-gray-300 focus:border-green-500 focus:outline-none focus:ring-2 focus:ring-green-200 p-3 rounded-lg transition-colors"
              />
            </div>

            <div>
              <label class="block text-sm font-semibold text-gray-700 mb-2">Téléphone</label>
              <input
                v-model="form.phone"
                placeholder="Entrez votre numéro de téléphone"
                class="w-full border-2 border-gray-300 focus:border-green-500 focus:outline-none focus:ring-2 focus:ring-green-200 p-3 rounded-lg transition-colors"
              />
            </div>

            <div class="flex gap-3 pt-4">
              <button
                type="submit"
                class="flex-1 bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 text-white px-6 py-3 rounded-lg font-semibold transition-all duration-300 shadow-md hover:shadow-lg flex items-center justify-center gap-2"
              >
                <i class="fas fa-save"></i>
                Enregistrer
              </button>

              <button
                type="button"
                @click="cancelEdit"
                class="flex-1 bg-gray-200 hover:bg-gray-300 text-gray-800 px-6 py-3 rounded-lg font-semibold transition-all duration-300 flex items-center justify-center gap-2"
              >
                <i class="fas fa-times"></i>
                Annuler
              </button>
            </div>

          </form>
        </div>

      </div>

    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from "vue"
import api from "@/api/axios"

const eleveur = ref({})
const loading = ref(true)
const error = ref(null)
const editMode = ref(false)

const form = ref({
  first_name: "",
  last_name: "",
  phone: ""
})

/* =======================
   LOAD PROFILE
======================= */
const loadProfile = async () => {
  loading.value = true
  try {
    const res = await api.get("/me/")
    eleveur.value = res.data

    form.value = {
      first_name: res.data.first_name,
      last_name: res.data.last_name,
      phone: res.data.phone
    }

  } catch (err) {
    error.value = "Erreur chargement profil"
  } finally {
    loading.value = false
  }
}

/* =======================
   UPDATE PROFILE
======================= */
const updateProfile = async () => {
  try {
    const res = await api.put("/me/", form.value)
    eleveur.value = res.data
    editMode.value = false
  } catch (err) {
    error.value = "Erreur mise à jour"
  }
}

/* =======================
   CANCEL EDIT
======================= */
const cancelEdit = () => {
  editMode.value = false
  form.value = {
    first_name: eleveur.value.first_name,
    last_name: eleveur.value.last_name,
    phone: eleveur.value.phone
  }
}

onMounted(loadProfile)
</script>