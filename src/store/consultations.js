import { defineStore } from 'pinia'
import consultationService from '@/services/consultationService'

export const useConsultationStore = defineStore('consultation', {
  state: () => ({
    consultations: [],
    current: null,
    loading: false,
  }),
  actions: {
    async fetchMyConsultations() {
      this.loading = true
      try {
        const res = await consultationService.getAll()
        this.consultations = res.data
      } finally {
        this.loading = false
      }
    },
    async fetchOne(id) {
      this.loading = true
      try {
        const res = await consultationService.get(id)
        this.current = res.data
      } finally {
        this.loading = false
      }
    },
    async create(payload) {
      const res = await consultationService.create(payload)
      this.consultations.unshift(res.data)
      return res.data
    },
    async accept(id) {
      return consultationService.accept(id)
    }
  }
})
