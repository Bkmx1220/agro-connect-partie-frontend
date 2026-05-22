<template>
  <div class="flex h-screen bg-gray-50">

    <!-- ========================= -->
    <!-- CONSULTATIONS ACCEPTÉES SIDEBAR -->
    <!-- ========================= -->
    <aside class="w-80 bg-white border-r border-gray-200 flex flex-col">

      <!-- Header -->
      <div class="p-6 border-b border-gray-200 bg-gray-50">
        <h2 class="font-bold text-lg text-gray-900 flex items-center">
          <i class="fas fa-comments mr-2 text-green-600"></i>
          Consultations actives
        </h2>
        <p class="text-sm text-gray-600 mt-1">
          {{ consultations.length }} conversation{{ consultations.length > 1 ? 's' : '' }}
        </p>
      </div>

      <!-- Consultations List -->
      <div class="flex-1 overflow-y-auto p-4">

        <div v-if="loadingConsultations" class="flex justify-center items-center py-8">
          <div class="animate-spin rounded-full h-6 w-6 border-b-2 border-green-600"></div>
          <span class="ml-2 text-sm text-gray-600">Chargement...</span>
        </div>

        <div v-else-if="consultations.length === 0" class="text-center py-8">
          <div class="mx-auto w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center mb-3">
            <i class="fas fa-inbox text-gray-400"></i>
          </div>
          <p class="text-sm text-gray-500">Aucune consultation active</p>
        </div>

        <div v-else class="space-y-2">
          <div
            v-for="consultation in consultations"
            :key="consultation.id"
            @click="selectConsultation(consultation)"
            class="p-4 rounded-xl cursor-pointer transition-all duration-200 hover:shadow-md"
            :class="selectedConsultation?.id === consultation.id
              ? 'bg-green-50 border-2 border-green-200 shadow-sm'
              : 'bg-white border border-gray-200 hover:border-gray-300'"
          >
            <div class="flex items-start space-x-3">
              <div class="flex-shrink-0">
                <div class="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                  <i class="fas fa-user text-green-600"></i>
                </div>
              </div>
              <div class="flex-1 min-w-0">
                <p class="font-semibold text-gray-900 truncate">
                  {{ consultation.paysan?.username || consultation.paysan?.email || 'Utilisateur' }}
                </p>
                <p class="text-sm text-gray-600 truncate mt-1">
                  {{ consultation.sujet }}
                </p>
                <p class="text-xs text-gray-500 mt-1">
                  <i class="fas fa-calendar mr-1"></i>
                  {{ formatDate(consultation.created_at) }}
                </p>
              </div>
              <div v-if="selectedConsultation?.id === consultation.id" class="flex-shrink-0">
                <div class="w-2 h-2 bg-green-500 rounded-full"></div>
              </div>
            </div>
          </div>
        </div>

      </div>

    </aside>

    <!-- ========================= -->
    <!-- CHAT AREA -->
    <!-- ========================= -->
    <main class="flex-1 flex flex-col">

      <!-- Chat Header -->
      <div class="p-6 border-b border-gray-200 bg-white shadow-sm">
        <div class="flex items-center justify-between">
          <div>
            <h3 class="font-semibold text-gray-900 text-lg">
              <span v-if="selectedConsultation">
                <i class="fas fa-user-md mr-2 text-green-600"></i>
                Discussion avec {{ selectedConsultation.paysan?.username || 'l\'utilisateur' }}
              </span>
              <span v-else class="text-gray-500">
                <i class="fas fa-comments mr-2"></i>
                Sélectionnez une consultation
              </span>
            </h3>
            <p v-if="selectedConsultation" class="text-sm text-gray-600 mt-1">
              <i class="fas fa-tag mr-1"></i>
              {{ selectedConsultation.sujet }}
            </p>
          </div>
          <div v-if="selectedConsultation" class="flex items-center space-x-2">
            <span class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
              <i class="fas fa-circle text-green-500 mr-1"></i>
              Active
            </span>
          </div>
        </div>
      </div>

      <!-- Messages Area -->
      <div class="flex-1 overflow-y-auto p-6 bg-gray-50">

        <div v-if="!selectedConsultation" class="flex items-center justify-center h-full">
          <div class="text-center">
            <div class="mx-auto w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mb-4">
              <i class="fas fa-comments text-2xl text-gray-400"></i>
            </div>
            <h3 class="text-lg font-medium text-gray-900 mb-2">Aucune conversation sélectionnée</h3>
            <p class="text-gray-500">Choisissez une consultation dans la liste pour commencer à discuter</p>
          </div>
        </div>

        <div v-else-if="loadingMessages" class="flex justify-center items-center py-8">
          <div class="animate-spin rounded-full h-8 w-8 border-b-2 border-green-600"></div>
          <span class="ml-3 text-gray-600">Chargement des messages...</span>
        </div>

        <div v-else-if="messages.length === 0" class="flex items-center justify-center py-8">
          <div class="text-center">
            <div class="mx-auto w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center mb-3">
              <i class="fas fa-comment-slash text-gray-400"></i>
            </div>
            <p class="text-sm text-gray-500">Aucun message dans cette conversation</p>
            <p class="text-xs text-gray-400 mt-1">Envoyez le premier message pour commencer</p>
          </div>
        </div>

        <div v-else class="space-y-4">
          <div
            v-for="msg in messages"
            :key="msg.id"
            class="flex"
            :class="msg.sender.id === auth.user.id ? 'justify-end' : 'justify-start'"
          >
            <div class="max-w-xs lg:max-w-md">
              <div
                class="px-4 py-3 rounded-2xl shadow-sm"
                :class="msg.sender.id === auth.user.id
                  ? 'bg-green-600 text-white rounded-br-sm'
                  : 'bg-white text-gray-800 rounded-bl-sm border border-gray-200'"
              >
                <p class="text-sm leading-relaxed">{{ msg.content }}</p>
              </div>
              <div class="flex items-center mt-2 px-2">
                <p class="text-xs text-gray-500">
                  <span class="font-medium">{{ msg.sender.username }}</span>
                  <span class="mx-1">•</span>
                  <span>{{ formatTime(msg.created_at) }}</span>
                </p>
                <div v-if="msg.sender.id === auth.user.id" class="ml-2">
                  <i class="fas fa-check text-xs text-green-500"></i>
                </div>
              </div>
            </div>
          </div>
        </div>

      </div>

      <!-- Message Input -->
      <div v-if="selectedConsultation" class="p-6 border-t border-gray-200 bg-white">
        <form @submit.prevent="sendMessage" class="flex space-x-4">
          <div class="flex-1">
            <div class="relative">
              <input
                v-model="newMessage"
                type="text"
                placeholder="Tapez votre message..."
                class="w-full px-4 py-3 pr-12 border border-gray-300 rounded-full focus:ring-2 focus:ring-green-500 focus:border-green-500 transition-colors duration-200 bg-gray-50 focus:bg-white"
                :disabled="isSending"
              />
              <div class="absolute inset-y-0 right-0 flex items-center pr-3">
                <i v-if="isSending" class="fas fa-spinner fa-spin text-gray-400"></i>
                <i v-else class="fas fa-paper-plane text-gray-400"></i>
              </div>
            </div>
          </div>
          <button
            type="submit"
            :disabled="!newMessage.trim() || isSending"
            class="px-6 py-3 bg-green-600 text-white rounded-full hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500 disabled:opacity-50 disabled:cursor-not-allowed transition-colors duration-200 flex items-center"
          >
            <i v-if="isSending" class="fas fa-spinner fa-spin mr-2"></i>
            <i v-else class="fas fa-paper-plane mr-2"></i>
            Envoyer
          </button>
        </form>
        <p class="text-xs text-gray-500 mt-2 text-center">
          Appuyez sur Entrée pour envoyer • Maj+Entrée pour un saut de ligne
        </p>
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
const isSending = ref(false)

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
    console.error("Erreur chargement consultations:", e)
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
    console.error("Erreur chargement messages:", e)
  } finally {
    loadingMessages.value = false
  }
}

/* =========================
   SELECT CONSULTATION
========================= */
const selectConsultation = (consultation) => {
  selectedConsultation.value = consultation
  messages.value = []
  fetchMessages()
}

/* =========================
   SEND MESSAGE
========================= */
const sendMessage = async () => {
  if (!newMessage.value.trim() || !selectedConsultation.value) return

  const messageContent = newMessage.value.trim()
  newMessage.value = ""

  try {
    isSending.value = true
    const res = await api.post("/messages/", {
      content: messageContent,
      consultation: selectedConsultation.value.id,
    })

    messages.value.push(res.data)

    // Scroll to bottom after sending
    await nextTick()
    scrollToBottom()

  } catch (e) {
    console.error("Erreur envoi message:", e)
    newMessage.value = messageContent // Restore message on error
    alert("Erreur lors de l'envoi du message")
  } finally {
    isSending.value = false
  }
}

/* =========================
   UTILITIES
========================= */
const formatDate = (dateString) => {
  if (!dateString) return 'Date inconnue'

  try {
    const date = new Date(dateString)
    return date.toLocaleDateString('fr-FR', {
      day: '2-digit',
      month: 'short',
      year: 'numeric'
    })
  } catch (err) {
    return 'Date inconnue'
  }
}

const formatTime = (dateString) => {
  if (!dateString) return ''

  try {
    const date = new Date(dateString)
    return date.toLocaleTimeString('fr-FR', {
      hour: '2-digit',
      minute: '2-digit'
    })
  } catch (err) {
    return ''
  }
}

const scrollToBottom = () => {
  const messagesContainer = document.querySelector('.overflow-y-auto')
  if (messagesContainer) {
    messagesContainer.scrollTop = messagesContainer.scrollHeight
  }
}

onMounted(() => {
  fetchConsultations()
})
</script>
