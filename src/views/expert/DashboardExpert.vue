<template>
  <div>
    <GlobalNavbar :solid="true" />
    <div class="px-6 md:px-12 pt-28 pb-10">
      <h1 class="text-3xl font-bold mb-4">Dashboard Expert</h1>

      <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div class="p-6 bg-white rounded-xl shadow">Consultations totales : {{ stats.total }}</div>
        <div class="p-6 bg-white rounded-xl shadow">En attente : {{ stats.pending }}</div>
        <div class="p-6 bg-white rounded-xl shadow">Terminées : {{ stats.completed }}</div>
      </div>

      <div class="mt-6 bg-white p-6 rounded-xl shadow">
        <h2 class="text-xl font-semibold mb-4">Mes consultations</h2>

        <table class="w-full">
          <thead><tr><th>Paysan</th><th>Sujet</th><th>Statut</th><th>Action</th></tr></thead>
          <tbody>
            <tr v-for="c in consultations" :key="c.id" class="hover:bg-gray-50">
              <td>{{ c.paysan?.username || c.paysan?.email }}</td>
              <td>{{ c.sujet }}</td>
              <td>{{ c.status }}</td>
              <td>
                <router-link :to="`/messages/${c.id}`" class="text-blue-600">Voir / Message</router-link>
                <button v-if="c.status === 'pending'" @click="accept(c.id)" class="ml-3 text-green-600">Accepter</button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

    </div>
  </div>
</template>

<script setup>
import GlobalNavbar from "@/components/GlobalNavbar.vue";
import { ref, onMounted } from "vue";
import consultationService from "@/services/consultationService";

const consultations = ref([]);
const stats = ref({ total: 0, pending: 0, completed: 0 });

async function load() {
  try {
    const res = await consultationService.list();
    // depending on backend shape: res.data or res
    const data = res.data || res;
    consultations.value = data;
    // compute simple stats
    stats.value.total = data.length;
    stats.value.pending = data.filter(d => d.status === "pending" || d.status === "En attente").length;
    stats.value.completed = data.filter(d => d.status === "completed" || d.status === "Terminée").length;
  } catch (err) {
    console.error(err);
  }
}

async function accept(id) {
  try {
    await consultationService.accept(id);
    await load();
  } catch (err) {
    console.error(err);
    alert("Erreur acceptation");
  }
}

onMounted(load);
</script>
