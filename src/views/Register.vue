<template>
  <div class="auth-container">
    <div class="auth-card">

      <h1>Créer un compte</h1>

      <form @submit.prevent="submitRegister">

        <input v-model="form.email" type="email" placeholder="Email" required />

        <input v-model="form.username" type="text" placeholder="Nom d’utilisateur (optionnel)" />

        <input v-model="form.first_name" type="text" placeholder="Prénom" />

        <input v-model="form.last_name" type="text" placeholder="Nom" />

        <select v-model="form.role" required>
          <option disabled value="">Choisir un rôle</option>
          <option value="paysan">Paysan</option>
          <option value="expert">Expert</option>
          <option value="eleveur">Éleveur</option>
        </select>

        <input v-model="form.phone" type="text" placeholder="Téléphone" />

        <input v-model="form.password" type="password" placeholder="Mot de passe" required />

        <input v-model="form.password2" type="password" placeholder="Confirmer mot de passe" required />

        <button type="submit">S’inscrire</button>
      </form>

      <p class="switch">
        Déjà un compte ?
        <router-link to="/login">Se connecter</router-link>
      </p>

    </div>
  </div>
</template>

<script setup>
import { ref } from "vue"
import { useAuthStore } from "../store/auth"
import { useRouter } from "vue-router"

const router = useRouter()
const authStore = useAuthStore()

const form = ref({
  email: "",
  username: "",
  first_name: "",
  last_name: "",
  role: "",
  phone: "",
  password: "",
  password2: ""
})

const submitRegister = async () => {
  try {
    if (form.value.password !== form.value.password2) {
      alert("Les mots de passe ne correspondent pas.")
      return
    }

    await authStore.register(form.value)
    alert("Compte créé avec succès ! Connectez-vous.")

    router.push("/login")

  } catch (err) {
    console.error(err)
    alert(err.email?.[0] || err.password?.[0] || "Erreur lors de l'inscription")
  }
}
</script>

<style scoped>
@import "../assets/auth.css";
</style>
