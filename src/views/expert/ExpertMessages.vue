<template>
  <div class="flex h-[calc(100vh-70px)]">

    <!-- ========================= -->
    <!-- CONSULTATIONS ACCEPTÉES -->
    <!-- ========================= -->
    <aside class="w-80 bg-white border-r p-4 overflow-y-auto">

      <h2 class="font-bold text-lg mb-4">
        Consultations acceptées
      </h2>

      <div v-if="loadingConsultations" class="text-gray-500 text-sm">
        Chargement...
      </div>

      <div
        v-for="consultation in consultations"
        :key="consultation.id"
        @click="selectConsultation(consultation)"
        class="p-3 rounded-lg mb-2 cursor-pointer transition"
        :class="selectedConsultation?.id === consultation.id
          ? 'bg-green-100 text-green-700'
          : 'hover:bg-gray-100'"
      >
        <p class="font-semibold">
          {{ consultation.paysan.username }}
        </p>
        <p class="text-xs text-gray-500">
          {{ consultation.sujet }}
        </p>
      </div>
    </aside>

    <!-- ========================= -->
    <!-- CHAT -->
    <!-- ========================= -->
    <main class="flex-1 flex flex-col bg-gray-50">

      <!-- HEADER -->
      <div class="p-4 border-b bg-white">
        <h3 class="font-semibold text-gray-800">
          <span v-if="selectedConsultation">
            Discussion avec {{ selectedConsultation.paysan.username }}
          </span>
          <span v-else>
            Sélectionnez une consultation
          </span>
        </h3>
      </div>

      <!-- MESSAGES -->
      <div class="flex-1 overflow-y-auto p-6 space-y-4">

        <div v-if="loadingMessages" class="text-center text-gray-500">
          Chargement des messages...
        </div>

        <div
          v-for="msg in messages"
          :key="msg.id"
          class="max-w-lg"
          :class="msg.sender.id === auth.user.id
            ? 'ml-auto text-right'
            : 'mr-auto text-left'"
        >
          <div
            class="inline-block px-4 py-2 rounded-xl"
            :class="msg.sender.id === auth.user.id
              ? 'bg-green-600 text-white'
              : 'bg-white text-gray-700 shadow'"
          >
            {{ msg.content }}
          </div>

          <p class="text-xs text-gray-400 mt-1">
            {{ msg.sender.username }} • {{ msg.created_at }}
          </p>
        </div>

      </div>

      <!-- INPUT -->
      <div class="p-4 border-t bg-white">
        <form @submit.prevent="sendMessage" class="flex gap-3">
          <input
            v-model="newMessage"
            type="text"
            placeholder="Votre réponse..."
            class="flex-1 border rounded-full px-4 py-2"
            :disabled="!selectedConsultation"
          />

          <button
            class="px-6 py-2 bg-green-600 text-white rounded-full hover:bg-green-700 disabled:opacity-50"
            :disabled="!newMessage || !selectedConsultation"
          >
            Envoyer
          </button>
        </form>
      </div>

    </main>
  </div>
</template>

<script setup>
import { ref, onMounted } from "vue"
import api from "@/api/axios"
import { useAuthStore } from "@/store/auth"

const auth = useAuthStore()

const consultations = ref([])
const selectedConsultation = ref(null)
const messages = ref([])
const newMessage = ref("")

const loadingConsultations = ref(true)
const loadingMessages = ref(false)

/* =========================
   FETCH CONSULTATIONS (ACCEPTED)
========================= */
const fetchConsultations = async () => {
  try {
    const res = await api.get("/consultations/")
    consultations.value = res.data.filter(
      c => c.status === "accepted"
    )
  } catch (e) {
    console.error(e)
  } finally {
    loadingConsultations.value = false
  }
}

/* =========================
   FETCH MESSAGES
========================= */
const fetchMessages = async () => {
  if (!selectedConsultation.value) return

  loadingMessages.value = true
  try {
    const res = await api.get(
      `/messages/?consultation=${selectedConsultation.value.id}`
    )
    messages.value = res.data
  } catch (e) {
    console.error(e)
  } finally {
    loadingMessages.value = false
  }
}

/* =========================
   SELECT CONSULTATION
========================= */
const selectConsultation = (consultation) => {
  selectedConsultation.value = consultation
  fetchMessages()
}

/* =========================
   SEND MESSAGE
========================= */
const sendMessage = async () => {
  if (!newMessage.value || !selectedConsultation.value) return

  try {
    const res = await api.post("/messages/", {
      content: newMessage.value,
      consultation: selectedConsultation.value.id,
    })

    messages.value.push(res.data)
    newMessage.value = ""
  } catch (e) {
    console.error("Erreur envoi message", e)
  }
}

onMounted(fetchConsultations)
</script>
