import { defineStore } from 'pinia'
import messageService from '@/services/messageService'

export const useMessageStore = defineStore('message', {
  state: () => ({
    messages: []
  }),
  actions: {
    async fetchByConsultation(consultationId) {
      const res = await messageService.getByConsultation(consultationId)
      this.messages = res.data
    },
    async send(payload) {
      // payload: { content, consultation_id, receiver_id (optional) }
      const res = await messageService.create(payload)
      this.messages.push(res.data)
    }
  }
})
