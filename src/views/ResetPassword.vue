<template>
  <div class="auth-container">
    <div class="auth-card">

      <h1>Nouveau mot de passe</h1>

      <form @submit.prevent="reset">
        <input v-model="password" type="password" placeholder="Nouveau mot de passe" required />
        <button type="submit">Confirmer</button>
      </form>

    </div>
  </div>
</template>

<script setup>
import { ref } from "vue"
import { useRoute, useRouter } from "vue-router"
import { useAuthStore } from "../store/auth"

const router = useRouter()
const route = useRoute()
const authStore = useAuthStore()

const password = ref("")
const token = route.query.token

const reset = async () => {
  await authStore.resetPassword({ token, password: password.value })
  router.push("/login")
}
</script>

<style scoped>
@import "../assets/auth.css";
</style>
