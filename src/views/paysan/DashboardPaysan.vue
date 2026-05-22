<template>
  <div class="min-h-screen bg-gray-50">
    <GlobalNavbar :solid="true" />

    <div class="pt-24 pb-10">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <!-- Header Section -->
        <div class="mb-8">
          <div class="flex items-center justify-between">
            <div>
              <h1 class="text-3xl font-bold text-gray-900 mb-2">
                <i class="fas fa-tractor mr-3 text-green-600"></i>
                Mon Espace Paysan
              </h1>
              <p class="text-gray-600">Bienvenue sur votre tableau de bord agricole</p>
            </div>
            <div class="flex items-center space-x-3">
              <div class="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm font-medium">
                <i class="fas fa-circle text-green-500 mr-2"></i>
                Connecté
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
                <i class="fas fa-comments text-blue-600 text-xl"></i>
              </div>
              <div class="ml-4">
                <p class="text-sm font-medium text-gray-600">Mes consultations</p>
                <p class="text-2xl font-bold text-gray-900">{{ consultations.length }}</p>
              </div>
            </div>
          </div>

          <!-- Unread Messages -->
          <div class="bg-white rounded-xl shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow duration-200">
            <div class="flex items-center">
              <div class="p-3 rounded-lg bg-yellow-100">
                <i class="fas fa-envelope text-yellow-600 text-xl"></i>
              </div>
              <div class="ml-4">
                <p class="text-sm font-medium text-gray-600">Messages non lus</p>
                <p class="text-2xl font-bold text-gray-900">{{ unread }}</p>
              </div>
            </div>
          </div>

          <!-- Available Experts -->
          <div class="bg-white rounded-xl shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow duration-200">
            <div class="flex items-center">
              <div class="p-3 rounded-lg bg-green-100">
                <i class="fas fa-user-md text-green-600 text-xl"></i>
              </div>
              <div class="ml-4">
                <p class="text-sm font-medium text-gray-600">Experts disponibles</p>
                <p class="text-2xl font-bold text-gray-900">{{ availableExperts }}</p>
              </div>
            </div>
          </div>

          <!-- Active Modules -->
          <div class="bg-white rounded-xl shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow duration-200">
            <div class="flex items-center">
              <div class="p-3 rounded-lg bg-purple-100">
                <i class="fas fa-book text-purple-600 text-xl"></i>
              </div>
              <div class="ml-4">
                <p class="text-sm font-medium text-gray-600">Modules actifs</p>
                <p class="text-2xl font-bold text-gray-900">{{ activeModules }}</p>
              </div>
            </div>
          </div>

        </div>

        <!-- Recent Consultations -->
        <div class="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">

          <!-- Table Header -->
          <div class="px-6 py-4 border-b border-gray-200">
            <div class="flex items-center justify-between">
              <h2 class="text-xl font-semibold text-gray-900">
                <i class="fas fa-history mr-2 text-green-600"></i>
                Mes consultations récentes
              </h2>
              <div class="flex space-x-2">
                <router-link
                  to="/paysan/consultations"
                  class="inline-flex items-center px-3 py-2 border border-gray-300 rounded-lg text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500 transition-colors duration-200"
                >
                  <i class="fas fa-plus mr-2"></i>
                  Nouvelle consultation
                </router-link>
                <button
                  @click="load"
                  class="inline-flex items-center px-3 py-2 border border-gray-300 rounded-lg text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-500 transition-colors duration-200"
                >
                  <i class="fas fa-sync-alt"></i>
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
              <i class="fas fa-comments text-3xl text-gray-400"></i>
            </div>
            <h3 class="text-lg font-medium text-gray-900 mb-2">Aucune consultation</h3>
            <p class="text-gray-500 mb-4">Vous n'avez pas encore créé de consultation.</p>
            <router-link
              to="/paysan/consultations"
              class="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-green-600 hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500"
            >
              <i class="fas fa-plus mr-2"></i>
              Créer ma première consultation
            </router-link>
          </div>

          <!-- Consultations List -->
          <div v-else class="divide-y divide-gray-200">
            <div
              v-for="consultation in consultations.slice(0, 5)"
              :key="consultation.id"
              class="px-6 py-4 hover:bg-gray-50 transition-colors duration-150"
            >
              <div class="flex items-center justify-between">
                <div class="flex-1">
                  <div class="flex items-center space-x-3">
                    <div class="flex-shrink-0">
                      <div class="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                        <i class="fas fa-seedling text-green-600"></i>
                      </div>
                    </div>
                    <div class="flex-1 min-w-0">
                      <h4 class="text-sm font-medium text-gray-900 truncate">
                        {{ consultation.sujet }}
                      </h4>
                      <div class="flex items-center space-x-4 mt-1">
                        <p class="text-sm text-gray-500 flex items-center">
                          <i class="fas fa-user-md mr-1"></i>
                          {{ consultation.expert?.username || "Expert non assigné" }}
                        </p>
                        <span
                          :class="getStatusClasses(consultation.status)"
                          class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium"
                        >
                          <i :class="getStatusIcon(consultation.status)" class="mr-1"></i>
                          {{ getStatusLabel(consultation.status) }}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
                <div class="flex items-center space-x-3">
                  <router-link
                    :to="`/paysan/messages/${consultation.id}`"
                    class="inline-flex items-center px-3 py-2 border border-gray-300 shadow-sm text-sm leading-4 font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-500 transition-colors duration-200"
                  >
                    <i class="fas fa-eye mr-2"></i>
                    Voir
                  </router-link>
                </div>
              </div>
            </div>
          </div>

          <!-- Show More -->
          <div v-if="consultations.length > 5" class="px-6 py-4 border-t border-gray-200 bg-gray-50">
            <div class="text-center">
              <router-link
                to="/paysan/consultations"
                class="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-green-600 bg-green-50 hover:bg-green-100 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500"
              >
                <i class="fas fa-arrow-right mr-2"></i>
                Voir toutes mes consultations ({{ consultations.length }})
              </router-link>
            </div>
          </div>

        </div>

        <!-- Quick Actions -->
        <div class="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
          <router-link
            to="/paysan/experts"
            class="bg-white rounded-xl shadow-sm border border-gray-200 p-6 hover:shadow-md transition-all duration-200 group"
          >
            <div class="flex items-center">
              <div class="p-3 rounded-lg bg-blue-100 group-hover:bg-blue-200 transition-colors duration-200">
                <i class="fas fa-user-md text-blue-600 text-xl"></i>
              </div>
              <div class="ml-4">
                <h3 class="text-lg font-semibold text-gray-900">Trouver un expert</h3>
                <p class="text-gray-600">Consultez la liste des experts disponibles</p>
              </div>
            </div>
          </router-link>

          <router-link
            to="/paysan/modules"
            class="bg-white rounded-xl shadow-sm border border-gray-200 p-6 hover:shadow-md transition-all duration-200 group"
          >
            <div class="flex items-center">
              <div class="p-3 rounded-lg bg-purple-100 group-hover:bg-purple-200 transition-colors duration-200">
                <i class="fas fa-book text-purple-600 text-xl"></i>
              </div>
              <div class="ml-4">
                <h3 class="text-lg font-semibold text-gray-900">Modules éducatifs</h3>
                <p class="text-gray-600">Accédez aux ressources pédagogiques</p>
              </div>
            </div>
          </router-link>

          <router-link
            to="/paysan/profil"
            class="bg-white rounded-xl shadow-sm border border-gray-200 p-6 hover:shadow-md transition-all duration-200 group"
          >
            <div class="flex items-center">
              <div class="p-3 rounded-lg bg-green-100 group-hover:bg-green-200 transition-colors duration-200">
                <i class="fas fa-cog text-green-600 text-xl"></i>
              </div>
              <div class="ml-4">
                <h3 class="text-lg font-semibold text-gray-900">Mon profil</h3>
                <p class="text-gray-600">Gérez vos informations personnelles</p>
              </div>
            </div>
          </router-link>
        </div>

      </div>
    </div>
  </div>
</template>

<script setup>
import GlobalNavbar from "@/components/GlobalNavbar.vue";
import { ref, onMounted, computed } from "vue";
import consultationService from "@/services/consultationService";

const consultations = ref([]);
const unread = ref(0);
const isLoading = ref(false);

// Computed stats
const availableExperts = computed(() => {
  // Placeholder - you can fetch this from API
  return 12; // Example value
});

const activeModules = computed(() => {
  // Placeholder - you can fetch this from API
  return 8; // Example value
});

async function load() {
  try {
    isLoading.value = true;
    const res = await consultationService.myList();
    const data = res.data || res;
    consultations.value = data;

    // Calculate unread messages (placeholder logic)
    unread.value = data.filter(c => c.hasUnreadMessages).length || 0;

  } catch (err) {
    console.error("Erreur chargement dashboard:", err);
  } finally {
    isLoading.value = false;
  }
}

function getStatusClasses(status) {
  const statusMap = {
    'pending': 'bg-yellow-100 text-yellow-800',
    'accepted': 'bg-green-100 text-green-800',
    'in_progress': 'bg-blue-100 text-blue-800',
    'completed': 'bg-gray-100 text-gray-800',
    'cancelled': 'bg-red-100 text-red-800'
  };
  return statusMap[status] || 'bg-gray-100 text-gray-800';
}

function getStatusIcon(status) {
  const iconMap = {
    'pending': 'fas fa-clock',
    'accepted': 'fas fa-check-circle',
    'in_progress': 'fas fa-play-circle',
    'completed': 'fas fa-check-double',
    'cancelled': 'fas fa-times-circle'
  };
  return iconMap[status] || 'fas fa-question-circle';
}

function getStatusLabel(status) {
  const labelMap = {
    'pending': 'En attente',
    'accepted': 'Acceptée',
    'in_progress': 'En cours',
    'completed': 'Terminée',
    'cancelled': 'Annulée'
  };
  return labelMap[status] || status;
}

onMounted(load);
</script>
