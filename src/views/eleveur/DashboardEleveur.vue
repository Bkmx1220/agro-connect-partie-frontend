<template>
  <div class="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-green-50 py-8 px-4 sm:px-6 lg:px-8">

    <!-- HEADER -->
    <header class="mb-10 rounded-2xl bg-gradient-to-r from-green-700 via-emerald-600 to-teal-600 p-8 text-white shadow-2xl">
      <div class="flex items-center gap-4">
        <i class="fas fa-tractor text-5xl opacity-90"></i>
        <div>
          <h1 class="text-4xl font-bold">Dashboard Éleveur</h1>
          <p class="mt-1 text-sm opacity-90">Gérez vos élevages et consultations</p>
        </div>
      </div>
    </header>

    <!-- ===================== -->
    <!-- KPIs -->
    <!-- ===================== -->
    <div class="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">

      <div class="kpi-card bg-gradient-to-br from-blue-50 to-blue-100 border border-blue-200">
        <div class="flex items-center justify-between mb-3">
          <p class="text-gray-600 font-semibold">Total Élevages</p>
          <i class="fas fa-barn text-2xl text-blue-600"></i>
        </div>
        <h2 class="text-4xl font-bold text-blue-700">{{ stats.elevages }}</h2>
      </div>

      <div class="kpi-card bg-gradient-to-br from-amber-50 to-amber-100 border border-amber-200">
        <div class="flex items-center justify-between mb-3">
          <p class="text-gray-600 font-semibold">Animaux</p>
          <i class="fas fa-cow text-2xl text-amber-600"></i>
        </div>
        <h2 class="text-4xl font-bold text-amber-700">{{ stats.animaux }}</h2>
      </div>

      <div class="kpi-card bg-gradient-to-br from-green-50 to-green-100 border border-green-200">
        <div class="flex items-center justify-between mb-3">
          <p class="text-gray-600 font-semibold">Production</p>
          <i class="fas fa-leaf text-2xl text-green-600"></i>
        </div>
        <h2 class="text-4xl font-bold text-green-700">{{ stats.production }}</h2>
      </div>

      <div class="kpi-card bg-gradient-to-br from-red-50 to-red-100 border border-red-200">
        <div class="flex items-center justify-between mb-3">
          <p class="text-gray-600 font-semibold">Alertes Santé</p>
          <i class="fas fa-exclamation-triangle text-2xl text-red-600"></i>
        </div>
        <h2 class="text-4xl font-bold text-red-700">{{ stats.alertes }}</h2>
      </div>

    </div>

    <!-- ===================== -->
    <!-- ACTIONS -->
    <!-- ===================== -->
    <div class="flex flex-wrap gap-4 mb-8">
      <button class="btn bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700">
        <i class="fas fa-plus"></i>Ajouter Élevage
      </button>
      <button class="btn bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700">
        <i class="fas fa-chart-line"></i>Ajouter Production
      </button>
      <button class="btn bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700">
        <i class="fas fa-heartbeat"></i>Suivi Santé
      </button>
      <button class="btn bg-gradient-to-r from-orange-600 to-red-600 hover:from-orange-700 hover:to-red-700">
        <i class="fas fa-stethoscope"></i>Consulter un expert
      </button>
    </div>

    <!-- ===================== -->
    <!-- MES ÉLEVAGES -->
    <!-- ===================== -->
    <div class="bg-white/90 backdrop-blur-sm p-8 rounded-2xl shadow-lg border border-gray-100 mb-8">
      <div class="flex items-center gap-3 mb-6">
        <i class="fas fa-paw text-2xl text-green-600"></i>
        <h2 class="text-2xl font-bold text-gray-800">Mes Élevages</h2>
      </div>

      <div class="overflow-x-auto">
        <table class="w-full text-left">
          <thead>
            <tr class="border-b-2 border-green-200 bg-gradient-to-r from-green-50 to-emerald-50">
              <th class="px-4 py-3 text-gray-700 font-semibold">Nom</th>
              <th class="px-4 py-3 text-gray-700 font-semibold">Type</th>
              <th class="px-4 py-3 text-gray-700 font-semibold">Nombre</th>
              <th class="px-4 py-3 text-gray-700 font-semibold">Système</th>
              <th class="px-4 py-3 text-gray-700 font-semibold">Actions</th>
            </tr>
          </thead>

          <tbody>
            <tr v-for="e in elevages" :key="e.id" class="border-b border-gray-200 hover:bg-green-50 transition-colors">
              <td class="px-4 py-3 font-medium text-gray-800">{{ e.nom }}</td>
              <td class="px-4 py-3 text-gray-600">{{ e.type_animal }}</td>
              <td class="px-4 py-3 text-gray-600">{{ e.nombre }}</td>
              <td class="px-4 py-3 text-gray-600">{{ e.systeme }}</td>

              <td class="px-4 py-3">
                <button class="text-green-600 hover:text-green-800 font-semibold mr-3">
                  <i class="fas fa-eye mr-1"></i>Voir
                </button>
                <button class="text-red-600 hover:text-red-800 font-semibold">
                  <i class="fas fa-trash mr-1"></i>Supprimer
                </button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

    <!-- ===================== -->
    <!-- SANTÉ ANIMALE -->
    <!-- ===================== -->
    <div class="bg-gradient-to-br from-purple-50 to-pink-50 p-8 rounded-2xl shadow-lg border border-purple-200 mb-8">
      <div class="flex items-center gap-3 mb-6">
        <i class="fas fa-heartbeat text-2xl text-purple-600"></i>
        <h2 class="text-2xl font-bold text-gray-800">Suivi Santé</h2>
      </div>

      <div v-if="sante.length === 0" class="text-center py-8">
        <i class="fas fa-check-circle text-5xl text-green-500 mb-3 opacity-50"></i>
        <p class="text-gray-500 font-medium">Aucun suivi enregistré</p>
      </div>

      <ul v-else class="space-y-3">
        <li
          v-for="s in sante"
          :key="s.id"
          class="p-4 bg-white/70 border border-purple-200 rounded-lg flex items-center justify-between hover:bg-white transition-colors"
        >
          <div class="flex items-center gap-3">
            <i class="fas fa-exclamation-circle text-orange-500 text-lg"></i>
            <span class="font-medium text-gray-800">{{ s.maladie }}</span>
          </div>
          <span class="text-sm text-gray-500 bg-white px-3 py-1 rounded-full">{{ s.date }}</span>
        </li>
      </ul>
    </div>

    <!-- ===================== -->
    <!-- MODULES EXPERTS -->
    <!-- ===================== -->
    <div class="bg-white/90 backdrop-blur-sm p-8 rounded-2xl shadow-lg border border-gray-100 mb-8">
      <div class="flex items-center gap-3 mb-6">
        <i class="fas fa-book-open text-2xl text-indigo-600"></i>
        <h2 class="text-2xl font-bold text-gray-800">
          Modules des Experts
        </h2>
      </div>

      <div v-if="modules.length === 0" class="text-center py-8">
        <i class="fas fa-folder-open text-5xl text-gray-400 mb-3 opacity-50"></i>
        <p class="text-gray-500 font-medium">
          Aucun module publié pour le moment
        </p>
      </div>

      <div
        v-else
        class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
      >
        <div
          v-for="m in modules"
          :key="m.id"
          class="bg-gradient-to-br from-indigo-50 to-blue-50 border border-indigo-100 rounded-xl p-5 hover:shadow-lg transition-all duration-300"
        >
          <div class="flex items-center justify-between mb-4">
            <i class="fas fa-book text-3xl text-indigo-600"></i>

            <span
              class="bg-indigo-100 text-indigo-700 text-xs px-3 py-1 rounded-full font-semibold"
            >
              Module
            </span>
          </div>

          <h3 class="text-lg font-bold text-gray-800 mb-2">
            {{ m.title }}
          </h3>

          <p class="text-sm text-gray-600 mb-4 line-clamp-3">
            {{ m.description }}
          </p>

          <div class="flex items-center justify-between">
            <span class="text-xs text-gray-500">
              Expert : {{ m.expert_name || "Expert" }}
            </span>

            <button
              class="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg text-sm font-semibold transition"
            >
              Voir
            </button>
          </div>
        </div>
      </div>
    </div>

    <!-- ===================== -->
    <!-- CONSULTATIONS -->
    <!-- ===================== -->
    <div class="bg-white/90 backdrop-blur-sm p-8 rounded-2xl shadow-lg border border-gray-100">
      <div class="flex items-center gap-3 mb-6">
        <i class="fas fa-comments text-2xl text-blue-600"></i>
        <h2 class="text-2xl font-bold text-gray-800">Mes Consultations</h2>
      </div>

      <div v-if="consultations.length === 0" class="text-center py-8">
        <i class="fas fa-inbox text-5xl text-gray-400 mb-3 opacity-50"></i>
        <p class="text-gray-500 font-medium">Aucune consultation pour le moment</p>
      </div>

      <div v-else class="space-y-4">
        <div
          v-for="c in consultations"
          :key="c.id"
          class="p-5 bg-gradient-to-r from-gray-50 to-white border-l-4 rounded-lg hover:shadow-md transition-all"
          :class="statusBorderColor(c.status)"
        >
          <div class="flex items-start justify-between">
            <div class="flex-1">
              <p class="font-semibold text-gray-800 text-lg">{{ c.sujet }}</p>
              <p class="text-sm text-gray-500 mt-1">
                Statut :
                <span :class="statusColor(c.status)" class="font-semibold ml-1">
                  {{ c.status }}
                </span>
              </p>
            </div>
            <i :class="statusIcon(c.status)" class="text-2xl"></i>
          </div>
        </div>
      </div>
    </div>

  </div>
  
</template>

<script setup>
import { ref, onMounted } from "vue"
import api from "@/api/axios"
import moduleService from "@/services/moduleService"

const stats = ref({
  elevages: 0,
  animaux: 0,
  production: 0,
  alertes: 0,
})

const elevages = ref([])
const sante = ref([])
const consultations = ref([])
const modules = ref([])

function statusColor(status) {
  if (status === "pending") return "text-yellow-500"
  if (status === "accepted") return "text-green-500"
  if (status === "rejected") return "text-red-500"
  return "text-gray-500"
}

function statusBorderColor(status) {
  if (status === "pending") return "border-yellow-500"
  if (status === "accepted") return "border-green-500"
  if (status === "rejected") return "border-red-500"
  return "border-gray-500"
}

function statusIcon(status) {
  if (status === "pending") return "fas fa-clock text-yellow-500"
  if (status === "accepted") return "fas fa-check-circle text-green-500"
  if (status === "rejected") return "fas fa-times-circle text-red-500"
  return "fas fa-circle text-gray-500"
}

async function loadDashboard() {
  try {
    const res = await api.get("/elevage/dashboard/")
    stats.value = res.data.stats
    elevages.value = res.data.elevages
    sante.value = res.data.sante
  } catch (err) {
    console.error(err)
  }
}

async function loadModules() {
  try {
    const res = await moduleService.getAll()
    modules.value = res.data || []
  } catch (err) {
    console.error("Erreur lors du chargement des modules:", err)
  }
}

async function loadConsultations() {
  try {
    const res = await api.get("/consultations/")
    consultations.value = res.data
  } catch (err) {
    console.error(err)
  }
}

onMounted(() => {
  loadDashboard()
  loadModules()
  loadConsultations()
})
</script>

<style scoped>
.kpi-card {
  @apply bg-white/80 backdrop-blur-sm p-6 rounded-xl shadow-md hover:shadow-lg transition-all duration-300 cursor-pointer transform hover:scale-105;
}

.btn {
  @apply text-white px-6 py-3 rounded-lg font-semibold transition-all duration-300 shadow-md hover:shadow-lg inline-flex items-center gap-2;
}
</style>