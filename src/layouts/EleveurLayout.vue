<template>
  <!-- ✅ NAVBAR ICI (TOUT EN HAUT) -->
  <header class="fixed top-0 left-0 w-full bg-white shadow z-50">
    <div class="flex justify-between items-center px-8 py-4">

      <h1 class="text-xl font-bold text-green-600">AgroConnect</h1>

      <nav class="flex items-center space-x-6 text-gray-700 font-medium">
        <router-link to="/" class="hover:text-green-600">Accueil</router-link>
        <router-link to="/contact" class="hover:text-green-600">Contact</router-link>
        <router-link to="/eleveur/dashboard" class="hover:text-green-600">Espace Éleveur</router-link>

        <button @click="logout" class="text-red-500 hover:text-red-600">
          Déconnexion
        </button>
      </nav>

    </div>
  </header>

  <div class="flex pt-20">

    <!-- SIDEBAR -->
    <BaseSidebar
      title="Éleveur"
      :menu="menu"
      color="bg-green-600"
      activeColor="bg-green-500 text-white"
    />

    <!-- MAIN -->
    <div class="ml-64 w-full">
      

      <main class="pt-20 p-6 min-h-screen bg-gray-50" :class="pageAnimation">
        <router-view />
      </main>
    </div>
  </div>
</template>

<script setup>
import { computed } from "vue"
import { useRoute } from "vue-router"
import { useAuthStore } from "@/store/auth"
import BaseSidebar from "@/components/BaseSidebar.vue"
import BaseTopbar from "@/components/BaseTopbar.vue"

const auth = useAuthStore()
const route = useRoute()

const logout = () => {
  auth.logout()
}

const menu = [
  { label: "Dashboard", to: "/eleveur/dashboard", icon: "fa-solid fa-leaf" },
  { label: "Consultations", to: "/eleveur/consultations", icon: "fa-solid fa-list" },
  { label: "Messages", to: "/eleveur/messages", icon: "fa-regular fa-comments" },
  { label: "Profil", to: "/eleveur/profil", icon: "fa-regular fa-user" },
  { label: "Experts", to: "/eleveur/experts", icon: "fa-solid fa-user-doctor" },
]

const pageTitle = computed(() => route.meta.title || "Éleveur")

const pageAnimation = computed(() => "animate-[fadeIn_0.4s_ease-in-out]")
</script>

<style>
@keyframes fadeIn {
  from { opacity: 0; transform: translateY(10px); }
  to   { opacity: 1; transform: translateY(0); }
}
</style>
