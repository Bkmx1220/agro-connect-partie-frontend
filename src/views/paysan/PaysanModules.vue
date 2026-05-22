<template>
  <div class="min-h-screen bg-gray-50">
    <div class="max-w-6xl mx-auto px-4 py-10">

      <!-- Header -->
      <div class="mb-8">
        <h1 class="text-3xl font-bold text-gray-900 mb-2">
          <i class="fas fa-book mr-3 text-green-600"></i>
          Modules éducatifs
        </h1>
        <p class="text-gray-600">Apprenez avec les experts agricoles</p>
      </div>

      <!-- Loading -->
      <div v-if="loading" class="flex justify-center py-10">
        <div class="animate-spin h-10 w-10 border-b-2 border-green-600 rounded-full"></div>
      </div>

      <!-- Empty -->
      <div v-else-if="modules.length === 0" class="text-center py-10">
        <i class="fas fa-book text-4xl text-gray-300 mb-3"></i>
        <p class="text-gray-500">Aucun module disponible</p>
      </div>

      <!-- Modules list -->
      <div v-else class="grid md:grid-cols-2 lg:grid-cols-3 gap-6">

        <div
          v-for="module in modules"
          :key="module.id"
          class="bg-white rounded-xl border shadow-sm p-5 hover:shadow-md transition"
        >
          <h3 class="font-bold text-lg text-gray-900 mb-2">
            {{ module.titre }}
          </h3>

          <p class="text-sm text-gray-600 mb-4 line-clamp-3">
            {{ module.description }}
          </p>

          <div class="text-xs text-gray-500 mb-4">
            <i class="fas fa-user mr-1"></i>
            {{ module.expert?.username }}
          </div>

          <div class="flex gap-2">

            <!-- Voir -->
            <a
              :href="module.fichier_url"
              target="_blank"
              class="flex-1 text-center px-3 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700"
            >
              <i class="fas fa-eye mr-1"></i>
              Voir
            </a>

            <!-- Télécharger -->
            <a
              :href="module.fichier_url"
              download
              class="flex-1 text-center px-3 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300"
            >
              <i class="fas fa-download mr-1"></i>
              Télécharger
            </a>

          </div>

        </div>

      </div>

    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from "vue"
import api from "@/api/axios"

const modules = ref([])
const loading = ref(true)

const fetchModules = async () => {
  try {
    const res = await api.get("/modules/")
    modules.value = res.data
  } catch (e) {
    console.error("Erreur modules:", e)
  } finally {
    loading.value = false
  }
}

onMounted(fetchModules)
</script>