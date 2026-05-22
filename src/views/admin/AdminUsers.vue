<template>
  <div>

    <h1 class="text-2xl font-bold mb-6">Utilisateurs à valider</h1>

    <div v-if="loading">Chargement...</div>

    <div v-else-if="users.length === 0">
      Aucun utilisateur en attente
    </div>

    <div v-else class="space-y-4">

      <div
        v-for="user in users"
        :key="user.id"
        class="bg-white p-5 rounded-xl shadow flex justify-between items-center"
      >
        <div>
          <p class="font-semibold">{{ user.username }}</p>
          <p class="text-sm text-gray-500">{{ user.role }}</p>
        </div>

        <div class="flex gap-3">
          <button
            @click="validateUser(user.id)"
            class="bg-green-600 text-white px-4 py-2 rounded"
          >
            Valider
          </button>

          <button
            @click="rejectUser(user.id)"
            class="bg-red-500 text-white px-4 py-2 rounded"
          >
            Refuser
          </button>
        </div>
      </div>

    </div>

  </div>
</template>

<script setup>
import { ref, onMounted } from "vue";
import api from "@/api/axios";

const users = ref([]);
const loading = ref(true);
const actionLoading = ref(null); // pour savoir quel bouton charge

// =====================
// FETCH USERS
// =====================
const fetchUsers = async () => {
  loading.value = true;
  try {
    const res = await api.get("/admin/pending-users/");
    users.value = res.data;
  } catch (err) {
    console.error(err);
    alert("Erreur chargement utilisateurs");
  } finally {
    loading.value = false;
  }
};

// =====================
// VALIDATE USER
// =====================
const validateUser = async (id) => {
  actionLoading.value = id;
  try {
    await api.post(`/admin/verify-user/${id}/`);
    users.value = users.value.filter(u => u.id !== id); // 🔥 UX fluide
    alert("Utilisateur validé ✅");
  } catch (err) {
    console.error(err);
    alert("Erreur validation (peut-être token expiré)");
  } finally {
    actionLoading.value = null;
  }
};

// =====================
// DELETE USER
// =====================
const rejectUser = async (id) => {
  if (!confirm("Supprimer cet utilisateur ?")) return;

  actionLoading.value = id;
  try {
    await api.delete(`/admin/delete-user/${id}/`);
    users.value = users.value.filter(u => u.id !== id); // 🔥 UX fluide
    alert("Utilisateur supprimé ❌");
  } catch (err) {
    console.error(err);
    alert("Erreur suppression");
  } finally {
    actionLoading.value = null;
  }
};

onMounted(fetchUsers);
</script>