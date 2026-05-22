<template>
  <div class="min-h-screen bg-gray-50">
    <GlobalNavbar :solid="true" />

    <div class="pt-24 pb-10">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <!-- Header Section -->
        <div class="mb-8">
          <div class="flex items-center justify-between">
            <div>
              <h1 class="text-3xl font-bold text-gray-900 mb-2">Tableau de bord</h1>
              <p class="text-gray-600">Bienvenue sur votre espace expert agricole</p>
            </div>
            <div class="flex items-center space-x-3">
              <div class="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm font-medium">
                <i class="fas fa-circle text-green-500 mr-2"></i>
                En ligne
              </div>
            </div>
          </div>
        </div>

        <!-- Stats Cards -->
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">

          <!-- Total Consultations -->
          <div class="bg-white rounded-xl shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow duration-200">
            <div class="flex items-center">
              <div class="p-3 rounded-lg bg-blue-100">
                <i class="fas fa-stethoscope text-blue-600 text-xl"></i>
              </div>
              <div class="ml-4">
                <p class="text-sm font-medium text-gray-600">Consultations totales</p>
                <p class="text-2xl font-bold text-gray-900">{{ stats.total }}</p>
              </div>
            </div>
          </div>

          <!-- Pending Consultations -->
          <div class="bg-white rounded-xl shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow duration-200">
            <div class="flex items-center">
              <div class="p-3 rounded-lg bg-yellow-100">
                <i class="fas fa-clock text-yellow-600 text-xl"></i>
              </div>
              <div class="ml-4">
                <p class="text-sm font-medium text-gray-600">En attente</p>
                <p class="text-2xl font-bold text-gray-900">{{ stats.pending }}</p>
              </div>
            </div>
          </div>

          <!-- Completed Consultations -->
          <div class="bg-white rounded-xl shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow duration-200">
            <div class="flex items-center">
              <div class="p-3 rounded-lg bg-green-100">
                <i class="fas fa-check-circle text-green-600 text-xl"></i>
              </div>
              <div class="ml-4">
                <p class="text-sm font-medium text-gray-600">Terminées</p>
                <p class="text-2xl font-bold text-gray-900">{{ stats.completed }}</p>
              </div>
            </div>
          </div>

          <!-- Success Rate -->
          <div class="bg-white rounded-xl shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow duration-200">
            <div class="flex items-center">
              <div class="p-3 rounded-lg bg-purple-100">
                <i class="fas fa-chart-line text-purple-600 text-xl"></i>
              </div>
              <div class="ml-4">
                <p class="text-sm font-medium text-gray-600">Taux de réussite</p>
                <p class="text-2xl font-bold text-gray-900">
                  {{ stats.total > 0 ? Math.round((stats.completed / stats.total) * 100) : 0 }}%
                </p>
              </div>
            </div>
          </div>

        </div>

        <!-- Consultations Table -->
        <div class="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">

          <!-- Table Header -->
          <div class="px-6 py-4 border-b border-gray-200">
            <div class="flex items-center justify-between">
              <h2 class="text-xl font-semibold text-gray-900">
                <i class="fas fa-list mr-2 text-green-600"></i>
                Mes consultations récentes
              </h2>
              <div class="flex space-x-2">
                <button
                  @click="load"
                  class="inline-flex items-center px-3 py-2 border border-gray-300 rounded-lg text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500 transition-colors duration-200"
                >
                  <i class="fas fa-sync-alt mr-2"></i>
                  Actualiser
                </button>
              </div>
            </div>
          </div>

          <!-- Loading State -->
          <div v-if="isLoading" class="flex justify-center items-center py-12">
            <div class="animate-spin rounded-full h-8 w-8 border-b-2 border-green-600"></div>
            <span class="ml-3 text-gray-600">Chargement des consultations...</span>
          </div>

          <!-- Empty State -->
          <div v-else-if="consultations.length === 0" class="text-center py-12">
            <div class="mx-auto w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mb-4">
              <i class="fas fa-stethoscope text-3xl text-gray-400"></i>
            </div>
            <h3 class="text-lg font-medium text-gray-900 mb-2">Aucune consultation</h3>
            <p class="text-gray-500">Vous n'avez pas encore de consultations.</p>
          </div>

          <!-- Table Content -->
          <div v-else class="overflow-x-auto">
            <table class="min-w-full divide-y divide-gray-200">
              <thead class="bg-gray-50">
                <tr>
                  <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Paysan
                  </th>
                  <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Sujet
                  </th>
                  <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Statut
                  </th>
                  <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Date
                  </th>
                  <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody class="bg-white divide-y divide-gray-200">
                <tr
                  v-for="consultation in consultations"
                  :key="consultation.id"
                  class="hover:bg-gray-50 transition-colors duration-150"
                >
                  <td class="px-6 py-4 whitespace-nowrap">
                    <div class="flex items-center">
                      <div class="flex-shrink-0 h-10 w-10">
                        <div class="h-10 w-10 rounded-full bg-gray-200 flex items-center justify-center">
                          <i class="fas fa-user text-gray-500"></i>
                        </div>
                      </div>
                      <div class="ml-4">
                        <div class="text-sm font-medium text-gray-900">
                          {{ consultation.paysan?.username || consultation.paysan?.email || 'Utilisateur inconnu' }}
                        </div>
                      </div>
                    </div>
                  </td>
                  <td class="px-6 py-4">
                    <div class="text-sm text-gray-900 max-w-xs truncate">
                      {{ consultation.sujet }}
                    </div>
                  </td>
                  <td class="px-6 py-4 whitespace-nowrap">
                    <span
                      :class="getStatusClasses(consultation.status)"
                      class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium"
                    >
                      <i :class="getStatusIcon(consultation.status)" class="mr-1"></i>
                      {{ getStatusLabel(consultation.status) }}
                    </span>
                  </td>
                  <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {{ formatDate(consultation.created_at) }}
                  </td>
                  <td class="px-6 py-4 whitespace-nowrap text-sm font-medium space-x-2">
                    <router-link
                      :to="`/expert/messages/${consultation.id}`"
                      class="text-blue-600 hover:text-blue-900 transition-colors duration-200"
                    >
                      <i class="fas fa-eye mr-1"></i>
                      Voir
                    </router-link>
                    <button
                      v-if="consultation.status === 'pending' || consultation.status === 'En attente'"
                      @click="acceptConsultation(consultation.id)"
                      :disabled="isAccepting === consultation.id"
                      class="text-green-600 hover:text-green-900 transition-colors duration-200 disabled:opacity-50"
                    >
                      <i v-if="isAccepting === consultation.id" class="fas fa-spinner fa-spin mr-1"></i>
                      <i v-else class="fas fa-check mr-1"></i>
                      Accepter
                    </button>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

        </div>

      </div>
    </div>
  </div>
</template>

<script setup>
import GlobalNavbar from "@/components/GlobalNavbar.vue";
import { ref, onMounted } from "vue";
import consultationService from "@/services/consultationService";

const consultations = ref([]);
const stats = ref({ total: 0, pending: 0, completed: 0 });
const isLoading = ref(false);
const isAccepting = ref(null);

async function load() {
  try {
    isLoading.value = true;
    const res = await consultationService.list();
    const data = res.data || res;
    consultations.value = data;

    // Compute stats
    stats.value.total = data.length;
    stats.value.pending = data.filter(d =>
      d.status === "pending" ||
      d.status === "En attente" ||
      d.status === "pending_review"
    ).length;
    stats.value.completed = data.filter(d =>
      d.status === "completed" ||
      d.status === "Terminée" ||
      d.status === "resolved"
    ).length;
  } catch (err) {
    console.error("Erreur lors du chargement des consultations:", err);
  } finally {
    isLoading.value = false;
  }
}

async function acceptConsultation(id) {
  try {
    isAccepting.value = id;
    await consultationService.accept(id);
    await load(); // Reload data
  } catch (err) {
    console.error("Erreur lors de l'acceptation:", err);
    alert("Erreur lors de l'acceptation de la consultation");
  } finally {
    isAccepting.value = null;
  }
}

function getStatusClasses(status) {
  const statusMap = {
    'pending': 'bg-yellow-100 text-yellow-800',
    'En attente': 'bg-yellow-100 text-yellow-800',
    'pending_review': 'bg-yellow-100 text-yellow-800',
    'completed': 'bg-green-100 text-green-800',
    'Terminée': 'bg-green-100 text-green-800',
    'resolved': 'bg-green-100 text-green-800',
    'in_progress': 'bg-blue-100 text-blue-800',
    'cancelled': 'bg-red-100 text-red-800'
  };
  return statusMap[status] || 'bg-gray-100 text-gray-800';
}

function getStatusIcon(status) {
  const iconMap = {
    'pending': 'fas fa-clock',
    'En attente': 'fas fa-clock',
    'pending_review': 'fas fa-clock',
    'completed': 'fas fa-check-circle',
    'Terminée': 'fas fa-check-circle',
    'resolved': 'fas fa-check-circle',
    'in_progress': 'fas fa-play-circle',
    'cancelled': 'fas fa-times-circle'
  };
  return iconMap[status] || 'fas fa-question-circle';
}

function getStatusLabel(status) {
  const labelMap = {
    'pending': 'En attente',
    'En attente': 'En attente',
    'pending_review': 'En révision',
    'completed': 'Terminée',
    'Terminée': 'Terminée',
    'resolved': 'Résolue',
    'in_progress': 'En cours',
    'cancelled': 'Annulée'
  };
  return labelMap[status] || status;
}

function formatDate(dateString) {
  if (!dateString) return 'Date inconnue';

  try {
    const date = new Date(dateString);
    return date.toLocaleDateString('fr-FR', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric'
    });
  } catch (err) {
    return 'Date inconnue';
  }
}

onMounted(load);
</script>
