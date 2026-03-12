<template>
  <div>
    <GlobalNavbar :solid="true" />
    <div class="px-6 md:px-12 pt-28 pb-10">
      <h2 class="text-2xl font-semibold mb-4">Conversation</h2>

      <div class="bg-white p-4 rounded shadow h-[60vh] overflow-auto" ref="box">
        <div v-for="m in messages" :key="m.id" class="mb-3">
          <div :class="['p-3 rounded', m.sender?.id === user?.id ? 'bg-green-100 self-end' : 'bg-gray-100']" style="max-width:70%">
            <p class="text-sm">{{ m.content }}</p>
            <div class="text-xs text-gray-400 mt-1">{{ formatDate(m.created_at) }}</div>
          </div>
        </div>
      </div>

      <div class="mt-4 flex gap-3">
        <input v-model="newMsg" class="flex-1 p-3 border rounded" placeholder="Écrire un message..." />
        <button @click="send" class="px-4 py-2 bg-green-600 text-white rounded">Envoyer</button>
      </div>
    </div>
  </div>
</template>

<script setup>
import GlobalNavbar from "@/components/GlobalNavbar.vue";
import { ref, onMounted } from "vue";
import { useRoute } from "vue-router";
import messageService from "@/services/messageService";
import { useAuthStore } from "@/store/auth";

const route = useRoute();
const consultationId = route.params.id || route.params.consultationId || route.params.consultation;
const messages = ref([]);
const newMsg = ref("");
const user = useAuthStore().user;
const box = ref(null);

function formatDate(s) {
  if (!s) return "";
  return new Date(s).toLocaleString();
}

async function load() {
  try {
    const res = await messageService.listByConsultation(consultationId);
    messages.value = res.data || res;
    scrollToBottom();
  } catch (err) {
    console.error(err);
  }
}

async function send() {
  if (!newMsg.value) return;
  try {
    await messageService.send(consultationId, newMsg.value);
    newMsg.value = "";
    await load();
  } catch (err) {
    console.error(err);
    alert("Erreur envoi message");
  }
}

function scrollToBottom() {
  setTimeout(() => {
    if (box.value) box.value.scrollTop = box.value.scrollHeight;
  }, 50);
}

onMounted(async () => {
  await load();
  // auto refresh every 3s (optional)
  setInterval(load, 3000);
});
</script>
