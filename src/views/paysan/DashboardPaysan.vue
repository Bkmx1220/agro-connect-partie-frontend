<template>
  <div>
    <GlobalNavbar :solid="true" />
    <div class="px-6 md:px-12 pt-28 pb-10">
      <h1 class="text-3xl font-bold mb-4">Dashboard Paysan</h1>

      <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div class="p-6 bg-white rounded-xl shadow">Consultations : {{ consultations.length }}</div>
        <div class="p-6 bg-white rounded-xl shadow">Messages non lus : {{ unread }}</div>
        <div class="p-6 bg-white rounded-xl shadow">Profils experts disponibles</div>
      </div>

      <div class="mt-6 bg-white p-6 rounded-xl shadow">
        <h2 class="text-xl font-semibold mb-4">Mes consultations récentes</h2>

        <div v-for="c in consultations" :key="c.id" class="p-4 border-b">
          <div class="flex justify-between">
            <div>
              <p class="font-semibold">{{ c.sujet }}</p>
              <p class="text-sm text-gray-500">Expert: {{ c.expert?.username || "Non assigné" }}</p>
            </div>
            <div>
              <router-link :to="`/messages/${c.id}`" class="text-blue-600">Messages</router-link>
            </div>
          </div>
        </div>
      </div>

    </div>
  </div>
</template>

<script setup>
import GlobalNavbar from "@/components/GlobalNavbar.vue";
import { ref, onMounted } from "vue";
import consultationService from "@/services/consultationService";

const consultations = ref([]);
const unread = ref(0);

async function load() {
  try {
    const res = await consultationService.myList();
    const data = res.data || res;
    consultations.value = data;
    // unread placeholder
    unread.value = 0;
  } catch (err) {
    console.error(err);
  }
}

onMounted(load);
</script>
