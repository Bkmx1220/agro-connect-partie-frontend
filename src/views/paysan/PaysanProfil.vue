<template>
  <div class="min-h-screen bg-gray-50 py-10">
    <div class="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">

      <header class="mb-8 rounded-3xl overflow-hidden bg-gradient-to-r from-emerald-600 via-green-600 to-lime-500 shadow-xl">
        <div class="p-8 text-white">
          <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <h1 class="text-3xl sm:text-4xl font-semibold">Mon Profil Paysan</h1>
              <p class="mt-2 text-sm sm:text-base text-emerald-100 max-w-2xl">
                Gérez vos informations personnelles, suivez votre profil et restez visible pour les experts.
              </p>
            </div>
            <div class="inline-flex items-center rounded-full bg-white/10 px-4 py-3 text-sm font-medium text-white">
              <i class="fas fa-tractor mr-2"></i>
              Espace Paysan
            </div>
          </div>
        </div>
      </header>

      <div v-if="loading" class="rounded-3xl bg-white shadow-sm border border-gray-200 p-10 text-center">
        <div class="inline-flex items-center justify-center h-12 w-12 rounded-full bg-green-100 text-green-600 mb-4">
          <i class="fas fa-spinner fa-spin"></i>
        </div>
        <p class="text-gray-700 text-lg">Chargement de votre profil...</p>
      </div>

      <div v-else-if="error" class="rounded-3xl bg-red-50 border border-red-200 p-6 shadow-sm">
        <div class="flex items-start gap-3">
          <div class="mt-1 h-10 w-10 rounded-2xl bg-red-100 flex items-center justify-center text-red-600">
            <i class="fas fa-exclamation-circle"></i>
          </div>
          <p class="text-red-700">{{ error }}</p>
        </div>
      </div>

      <div v-else class="grid gap-8 lg:grid-cols-[1.3fr_0.7fr]">

        <div class="space-y-6">
          <div class="rounded-3xl bg-white border border-gray-200 shadow-sm overflow-hidden">
            <div class="bg-gray-50 p-6">
              <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div class="flex items-center gap-5">
                  <div class="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center text-3xl text-green-600">
                    <i class="fas fa-user"></i>
                  </div>
                  <div>
                    <h2 class="text-2xl font-semibold text-gray-900">{{ paysan.username }}</h2>
                    <p class="text-sm text-gray-500 mt-1">{{ paysan.email }}</p>
                    <span class="inline-flex items-center rounded-full bg-green-100 px-3 py-1 text-xs font-semibold text-green-700 mt-3">
                      <i class="fas fa-leaf mr-2"></i>
                      Paysan
                    </span>
                  </div>
                </div>
                <button
                  v-if="!editMode"
                  @click="editMode = true"
                  class="inline-flex items-center rounded-full bg-blue-600 px-5 py-3 text-sm font-semibold text-white shadow hover:bg-blue-700 transition-colors duration-200"
                >
                  <i class="fas fa-edit mr-2"></i>
                  Modifier
                </button>
              </div>
            </div>

            <div class="p-6 space-y-4">
              <div class="grid gap-4 sm:grid-cols-2">
                <div class="rounded-3xl bg-green-50 p-5 border border-green-100">
                  <p class="text-sm uppercase tracking-wide text-gray-500">Prénom</p>
                  <p class="mt-2 text-lg font-semibold text-gray-900">{{ paysan.first_name || 'Non renseigné' }}</p>
                </div>
                <div class="rounded-3xl bg-blue-50 p-5 border border-blue-100">
                  <p class="text-sm uppercase tracking-wide text-gray-500">Nom</p>
                  <p class="mt-2 text-lg font-semibold text-gray-900">{{ paysan.last_name || 'Non renseigné' }}</p>
                </div>
              </div>

              <div class="rounded-3xl bg-gray-50 p-5 border border-gray-100">
                <p class="text-sm uppercase tracking-wide text-gray-500">Téléphone</p>
                <p class="mt-3 text-gray-700 leading-7">{{ paysan.phone || 'Non renseigné' }}</p>
              </div>
            </div>
          </div>

          <div class="rounded-3xl bg-white border border-gray-200 shadow-sm p-6">
            <h3 class="text-lg font-semibold text-gray-900">Informations complémentaires</h3>
            <p class="mt-2 text-sm text-gray-600">
              Mettez à jour vos coordonnées pour faciliter les contacts avec les experts et améliorer la qualité des demandes.
            </p>
            <div class="mt-6 grid gap-3 sm:grid-cols-2">
              <div class="rounded-2xl bg-gray-50 p-4 border border-gray-100">
                <p class="text-xs uppercase tracking-wide text-gray-500">E-mail</p>
                <p class="mt-2 text-gray-900">{{ paysan.email }}</p>
              </div>
              <div class="rounded-2xl bg-gray-50 p-4 border border-gray-100">
                <p class="text-xs uppercase tracking-wide text-gray-500">Statut</p>
                <p class="mt-2 text-gray-900">Paysan actif</p>
              </div>
            </div>
          </div>
        </div>

        <aside class="space-y-6">
          <div class="rounded-3xl bg-white border border-gray-200 shadow-sm p-6">
            <h3 class="text-lg font-semibold text-gray-900">Résumé rapide</h3>
            <p class="mt-2 text-sm text-gray-600">Votre profil est le point de départ pour recevoir des conseils d’experts. Assurez-vous que vos informations sont complètes.</p>
            <div class="mt-6 space-y-3">
              <div class="rounded-2xl bg-green-50 p-4 border border-green-100">
                <p class="text-sm text-gray-500">Nom complet</p>
                <p class="mt-2 text-gray-900">{{ paysan.first_name || '—' }} {{ paysan.last_name || '' }}</p>
              </div>
              <div class="rounded-2xl bg-green-50 p-4 border border-green-100">
                <p class="text-sm text-gray-500">Téléphone</p>
                <p class="mt-2 text-gray-900">{{ paysan.phone || '—' }}</p>
              </div>
            </div>
          </div>

          <div class="rounded-3xl bg-white border border-gray-200 shadow-sm p-6">
            <h3 class="text-lg font-semibold text-gray-900">Actions rapides</h3>
            <div class="mt-4 space-y-3">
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
          <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
            <div>
              <h2 class="text-2xl font-semibold text-gray-900">Modifier mon profil</h2>
              <p class="mt-2 text-sm text-gray-500">Mettez à jour vos coordonnées pour que les experts puissent vous contacter facilement.</p>
            </div>
            <button
              @click="cancelEdit"
              class="inline-flex items-center rounded-full border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors duration-200"
            >
              Annuler
            </button>
          </div>

          <form @submit.prevent="updateProfile" class="space-y-6">
            <div class="grid gap-6 md:grid-cols-2">
              <label class="space-y-2">
                <span class="text-sm font-medium text-gray-700">Prénom</span>
                <input
                  v-model="form.first_name"
                  class="w-full rounded-3xl border border-gray-300 bg-gray-50 px-4 py-3 text-gray-900 focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-100 transition-colors duration-200"
                />
              </label>

              <label class="space-y-2">
                <span class="text-sm font-medium text-gray-700">Nom</span>
                <input
                  v-model="form.last_name"
                  class="w-full rounded-3xl border border-gray-300 bg-gray-50 px-4 py-3 text-gray-900 focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-100 transition-colors duration-200"
                />
              </label>
            </div>

            <label class="space-y-2">
              <span class="text-sm font-medium text-gray-700">Téléphone</span>
              <input
                v-model="form.phone"
                class="w-full rounded-3xl border border-gray-300 bg-gray-50 px-4 py-3 text-gray-900 focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-100 transition-colors duration-200"
              />
            </label>

            <div class="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <button
                type="submit"
                :disabled="loading"
                class="inline-flex items-center justify-center rounded-full bg-green-600 px-6 py-3 text-sm font-semibold text-white shadow hover:bg-green-700 transition-colors duration-200"
              >
                <i v-if="loading" class="fas fa-spinner fa-spin mr-2"></i>
                Enregistrer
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

const paysan = ref({})
const loading = ref(true)
const error = ref(null)
const editMode = ref(false)

const form = ref({
  first_name: "",
  last_name: "",
  phone: ""
})

const loadProfile = async () => {
  loading.value = true
  try {
    const res = await api.get("/paysans/me/")
    paysan.value = res.data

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

const updateProfile = async () => {
  loading.value = true
  try {
    const res = await api.put("/paysans/me/", form.value)
    paysan.value = res.data
    editMode.value = false
  } catch (err) {
    error.value = "Erreur mise à jour"
  } finally {
    loading.value = false
  }
}

const cancelEdit = () => {
  editMode.value = false
  form.value = {
    first_name: paysan.value.first_name,
    last_name: paysan.value.last_name,
    phone: paysan.value.phone
  }
}

onMounted(loadProfile)
</script>