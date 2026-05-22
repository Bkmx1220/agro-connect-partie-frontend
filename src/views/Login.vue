<template>
  <div class="auth-container">
    <div class="auth-card">

      <h1>Connexion</h1>

      <form @submit.prevent="submitLogin">

        <input
          v-model="form.login_input"
          type="text"
          placeholder="Email ou Nom d’utilisateur"
          required
        />

        <input
          v-model="form.password"
          type="password"
          placeholder="Mot de passe"
          required
        />

        <button type="submit">Se connecter</button>
      </form>

      <p class="link">
        <router-link to="/forgot-password">
          Mot de passe oublié ?
        </router-link>
      </p>

      <p class="switch">
        Nouveau ici ?
        <router-link to="/register">
          Créer un compte
        </router-link>
      </p>

    </div>
  </div>
</template>

<script setup>
import { ref } from "vue"
import { useAuthStore } from "@/store/auth"
import { useRouter } from "vue-router"

const router = useRouter()
const authStore = useAuthStore()

const form = ref({
  login_input: "",
  password: ""
})

const submitLogin = async () => {
  try {
    if (!form.value.login_input || !form.value.password) {
      alert("Veuillez remplir tous les champs.")
      return
    }

    // 🔐 LOGIN JWT
    await authStore.login({
      login_input: form.value.login_input,
      password: form.value.password
    })

    const user = authStore.user

    // 🔥 BLOQUER SI NON VALIDÉ
   if (!user.is_verified && user.role !== "admin") {
  router.push("/waiting")
  return;
}

    // 🔁 Redirection selon le rôle
    if (user.role === "expert") {
      router.push("/expert/dashboard")
    } else if (user.role === "paysan") {
      router.push("/paysan/dashboard")
    }  
     else if (user.role === "eleveur") {
     router.push("/eleveur/dashboard") 
    } else if (user.role === "admin") {
      router.push("/admin/dashboard")
    } else {
      alert("Rôle utilisateur inconnu.")
    }

  } catch (err) {
    console.error(err)
    alert(
      err.response?.data?.detail ||
      "Email ou mot de passe incorrect."
    )
  }
}
</script>

<style scoped>
@import "../assets/auth.css";
</style>
