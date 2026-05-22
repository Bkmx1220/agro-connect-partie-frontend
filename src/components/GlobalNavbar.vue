<template>
  <nav :class="navbarClass">
    <h1 class="text-2xl font-bold tracking-wide" :class="textColor">
      AgroConnect
    </h1>

    <ul class="flex space-x-8 text-lg">

      <li>
        <router-link :class="[linkColor, 'duration-300']" to="/">
          Accueil
        </router-link>
      </li>

      <li>
        <router-link :class="[linkColor, 'duration-300']" to="/contact">
          Contact
        </router-link>
      </li>

      <!-- ESPACE EXPERT -->
      <li v-if="role === 'expert'">
        <router-link
          to="/expert/dashboard"
          :class="[linkColor, 'duration-300']"
        >
          Espace Expert
        </router-link>
      </li>

      <!-- ESPACE ELEVEUR -->
      <li v-if="role === 'eleveur'">
        <router-link
          to="/eleveur/dashboard"
          :class="[linkColor, 'duration-300']"
        >
          Espace Éleveur
        </router-link>
      </li>

      <!-- ESPACE ADMIN -->
      <li v-if="role === 'admin'">
        <router-link
          to="/admin/dashboard"
          :class="[linkColor, 'duration-300']"
        >
          Dashboard Admin
        </router-link>
      </li>

      <!-- ESPACE PAYSAN -->
      <li v-if="role === 'paysan'">
        <router-link
          to="/paysan/dashboard"
          :class="[linkColor, 'duration-300']"
        >
          Espace Paysan
        </router-link>
      </li>

      <!-- NON CONNECTÉ -->
      <li v-if="!isAuth">
        <router-link
          to="/login"
          :class="[linkColor, 'duration-300']"
        >
          Connexion
        </router-link>
      </li>

      <!-- CONNECTÉ -->
      <li v-if="isAuth">
        <button
          @click="logout"
          :class="[logoutColor, 'duration-300']"
        >
          Déconnexion
        </button>
      </li>

    </ul>
  </nav>
</template>

<script setup>
import { computed } from "vue"
import { useAuthStore } from "@/store/auth"

const auth = useAuthStore()

// -----------------------------------------------------
// 🔥 Props : permet d'avoir une navbar opaque dans les Dashboard
// -----------------------------------------------------
const props = defineProps({
  solid: { type: Boolean, default: false }
})

// -----------------------------------------------------
// 🔥 Styles conditionnels selon solid(true/false)
// -----------------------------------------------------
const navbarClass = computed(() =>
  props.solid
    ? "w-full bg-white shadow-sm fixed top-0 left-0 flex justify-between items-center px-10 py-5 z-50"
    : "w-full bg-transparent absolute top-0 left-0 flex justify-between items-center px-10 py-5 text-white z-50"
)

// Text colors depending on solid mode
const textColor = computed(() =>
  props.solid ? "text-gray-800" : "text-white"
)

const linkColor = computed(() =>
  props.solid ? "text-gray-700 hover:text-green-600" : "text-white hover:text-green-300"
)

const logoutColor = computed(() =>
  props.solid ? "text-red-500 hover:text-red-700" : "text-red-300 hover:text-red-500"
)

// -----------------------------------------------------
// 🔥 Récupérer rôle et état de connexion
// -----------------------------------------------------
const role = computed(() => auth.user?.role)
const isAuth = computed(() => auth.isAuthenticated)

const logout = () => auth.logout()
</script>

<style scoped>
/* Plus aucun style forcé ici, tout passe par props */
</style>
