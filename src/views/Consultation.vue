<template>
  <div class="page">
    <h1>Nouvelle consultation</h1>

    <form @submit.prevent="createConsultation">
      <input v-model="sujet" placeholder="Sujet" required />
      <textarea v-model="description" placeholder="Description"></textarea>

      <input v-model="expert" placeholder="ID de l'expert" />

      <button>Envoyer</button>
    </form>
  </div>
</template>

<script setup>
import { ref } from "vue";
import api from "../api/axios";
import { useAuthStore } from "../store/auth";

const sujet = ref("");
const description = ref("");
const expert = ref("");

const auth = useAuthStore();

const createConsultation = async () => {
  await api.post("consultations/", {
    sujet: sujet.value,
    description: description.value,
    expert: expert.value,
    paysan: auth.user.id,
  });

  alert("Consultation envoyée !");
};
</script>
