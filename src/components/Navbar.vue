<template>
  <nav class="relative z-20 px-10 py-5 flex justify-between items-center text-white">
    
    <h1 class="text-2xl font-bold tracking-wide">AgroConnect</h1>

    <div class="space-x-6 text-lg font-medium">
      <router-link to="/" class="hover:text-green-300 transition">Accueil</router-link>
      <router-link to="/contact" class="hover:text-green-300 transition">Contact</router-link>

      <!-- Connexion / Déconnexion -->
      <button
        v-if="!auth.isAuthenticated"
        @click="$router.push('/login')"
        class="hover:text-green-300 transition"
      >
        Connexion
      </button>

      <button
        v-else
        @click="logout"
        class="hover:text-red-300 transition"
      >
        Déconnexion
      </button>
    </div>
  </nav>
</template>

<script setup>
import { useAuthStore } from "@/store/auth";
import { useRouter } from "vue-router";

const auth = useAuthStore();
const router = useRouter();

function logout() {
  auth.logout();
  router.push("/login");
}
</script>
