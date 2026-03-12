<template>
  <div class="auth-container">
    <div class="auth-card">

      <h1>Mot de passe oublié</h1>

      <form @submit.prevent="sendEmail">
        <input v-model="email" type="email" placeholder="Email" required />
        <button type="submit">Envoyer le lien</button>
      </form>

      <p class="switch">
        <router-link to="/login">Retour</router-link>
      </p>

    </div>
  </div>
</template>

<script setup>
import { ref } from "vue"
import { useAuthStore } from "../store/auth"

const authStore = useAuthStore()
const email = ref("")

const sendEmail = async () => {
  await authStore.forgotPassword(email.value)
  alert("Lien envoyé !")
}
</script>

<style scoped>
@import "../assets/auth.css";
</style>
