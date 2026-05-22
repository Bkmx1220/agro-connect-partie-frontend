<template>
  <div class="flex h-screen bg-gray-50">

    <!-- ========================= -->
    <!-- SIDEBAR CONSULTATIONS -->
    <!-- ========================= -->
    <aside class="w-80 bg-white border-r border-gray-200 flex flex-col">

      <!-- Header -->
      <div class="p-6 border-b border-gray-200 bg-gray-50">
        <h2 class="font-bold text-lg text-gray-900 flex items-center">
          <i class="fas fa-comments mr-2 text-green-600"></i>
          Mes consultations
        </h2>
        <p class="text-sm text-gray-600 mt-1">
          {{ consultations.length }} conversation{{ consultations.length > 1 ? 's' : '' }}
        </p>
      </div>

      <!-- List -->
      <div class="flex-1 overflow-y-auto p-4">

        <div v-if="loadingConsultations" class="text-center py-6 text-gray-500">
          Chargement...
        </div>

        <div v-else-if="consultations.length === 0" class="text-center py-6 text-gray-500">
          Aucune consultation
        </div>

        <div v-else class="space-y-2">
          <div
            v-for="consult in consultations"
            :key="consult.id"
            @click="selectConsultation(consult)"
            class="p-4 rounded-xl cursor-pointer transition-all duration-200"
            :class="selectedConsultation?.id === consult.id
              ? 'bg-green-50 border-2 border-green-200 shadow-sm'
              : 'bg-white border border-gray-200 hover:border-gray-300 hover:shadow-sm'"
          >
            <p class="font-semibold text-gray-900 truncate">
              {{ consult.sujet }}
            </p>

            <p class="text-sm text-gray-600 truncate mt-1">
              <i class="fas fa-user-md mr-1 text-green-500"></i>
              {{ consult.expert?.username || 'Non assigné' }}
            </p>

            <p class="text-xs mt-2 text-gray-500">
              {{ formatDate(consult.created_at) }}
            </p>
          </div>
        </div>

      </div>

    </aside>

    <!-- ========================= -->
    <!-- CHAT -->
    <!-- ========================= -->
    <main class="flex-1 flex flex-col">

      <!-- HEADER -->
      <div class="p-6 border-b bg-white shadow-sm">
        <h3 class="font-semibold text-lg text-gray-900">
          <span v-if="selectedConsultation">
            <i class="fas fa-comments mr-2 text-green-600"></i>
            {{ selectedConsultation.sujet }}
          </span>
          <span v-else class="text-gray-500">
            Sélectionnez une consultation
          </span>
        </h3>

        <p v-if="selectedConsultation" class="text-sm text-gray-600 mt-1">
          <i class="fas fa-user-md mr-1"></i>
          {{ selectedConsultation.expert?.username || 'Expert' }}
        </p>
      </div>

      <!-- ========================= -->
      <!-- MESSAGES -->
      <!-- ========================= -->
      <div class="flex-1 overflow-y-auto p-6 space-y-4 bg-gray-50" ref="messagesContainer">

        <div v-if="!selectedConsultation" class="flex items-center justify-center h-full">
          <div class="text-center">
            <i class="fas fa-comments text-3xl text-gray-400 mb-3"></i>
            <p class="text-gray-500">Choisissez une consultation</p>
          </div>
        </div>

        <div v-else-if="loadingMessages" class="text-center text-gray-500">
          Chargement des messages...
        </div>

        <div v-else-if="messages.length === 0" class="text-center text-gray-500">
          Aucun message
        </div>

        <div v-else>
          <div
            v-for="msg in messages"
            :key="msg.id"
            class="flex"
            :class="msg.sender.id === auth.user.id ? 'justify-end' : 'justify-start'"
          >
            <div class="max-w-xs lg:max-w-md">

              <!-- BUBBLE -->
              <div
                class="px-4 py-2 rounded-2xl shadow-sm"
                :class="msg.sender.id === auth.user.id
                  ? 'bg-green-600 text-white rounded-br-sm'
                  : 'bg-white border border-gray-200 text-gray-800 rounded-bl-sm'"
              >
                {{ msg.content }}
              </div>

              <!-- INFO -->
              <p class="text-xs text-gray-400 mt-1">
                {{ msg.sender.username }} • {{ formatTime(msg.created_at) }}
              </p>

            </div>
          </div>
        </div>

      </div>

      <!-- ========================= -->
      <!-- INPUT -->
      <!-- ========================= -->
      <div v-if="selectedConsultation" class="p-4 border-t bg-white">
        <form @submit.prevent="sendMessage" class="flex gap-3">

          <input
            v-model="newMessage"
            type="text"
            placeholder="Écrire un message..."
            class="flex-1 px-4 py-2 border rounded-full focus:ring-2 focus:ring-green-500 focus:border-green-500"
          />

          <button
            class="px-6 py-2 bg-green-600 text-white rounded-full hover:bg-green-700 disabled:opacity-50 flex items-center"
            :disabled="!newMessage.trim()"
          >
            <i class="fas fa-paper-plane mr-2"></i>
            Envoyer
          </button>

        </form>
      </div>

    </main>
  </div>
</template>

<script setup>
import { ref, onMounted, nextTick } from "vue"
import api from "@/api/axios"
import { useAuthStore } from "@/store/auth"

const auth = useAuthStore()

const consultations = ref([])
const selectedConsultation = ref(null)
const messages = ref([])
const newMessage = ref("")

const loadingConsultations = ref(true)
const loadingMessages = ref(false)

/* ========================= */
const fetchConsultations = async () => {
  try {
    const res = await api.get("/consultations/")
    consultations.value = res.data
  } catch (e) {
    console.error(e)
  } finally {
    loadingConsultations.value = false
  }
}

/* ========================= */
const fetchMessages = async () => {
  if (!selectedConsultation.value) return

  loadingMessages.value = true
  try {
    const res = await api.get(`/messages/?consultation=${selectedConsultation.value.id}`)
    messages.value = res.data

    await nextTick()
    scrollToBottom()
  } catch (e) {
    console.error(e)
  } finally {
    loadingMessages.value = false
  }
}

/* ========================= */
const selectConsultation = (consult) => {
  selectedConsultation.value = consult
  fetchMessages()
}

/* ========================= */
const sendMessage = async () => {
  if (!newMessage.value.trim()) return

  try {
    const res = await api.post("/messages/", {
      content: newMessage.value,
      consultation: selectedConsultation.value.id
    })

    messages.value.push(res.data)
    newMessage.value = ""

    await nextTick()
    scrollToBottom()

  } catch (e) {
    console.error(e)
  }
}

/* ========================= */
const formatDate = (date) => {
  return new Date(date).toLocaleDateString("fr-FR")
}

const formatTime = (date) => {
  return new Date(date).toLocaleTimeString("fr-FR", {
    hour: "2-digit",
    minute: "2-digit"
  })
}

const scrollToBottom = () => {
  const el = document.querySelector(".overflow-y-auto")
  if (el) el.scrollTop = el.scrollHeight
}

onMounted(fetchConsultations)
</script>