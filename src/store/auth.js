// src/store/auth.js
import { defineStore } from "pinia"
import api from "@/api/axios"

export const useAuthStore = defineStore("auth", {
  state: () => ({
    user: JSON.parse(localStorage.getItem("user")) || null,
    access: localStorage.getItem("access_token") || null,
    refresh: localStorage.getItem("refresh_token") || null,
  }),

  getters: {
    isAuthenticated: (state) => !!state.access,
  },

  actions: {
    // =====================================================
    // LOGIN JWT
    // =====================================================
    async login(credentials) {
      try {
        const res = await api.post("/auth/login/", credentials)

        //  TOKENS
        this.access = res.data.access
        this.refresh = res.data.refresh

        localStorage.setItem("access_token", this.access)
        localStorage.setItem("refresh_token", this.refresh)

        // USER
        this.user = res.data.user
        localStorage.setItem("user", JSON.stringify(this.user))

        // ⏱️ ACTIVER LE TIMER
        this.setupInactivityTimer()

        return res.data
      } catch (error) {
        throw error.response?.data || error
      }
    },
    
// =====================================================
// 📝 REGISTER
// =====================================================
async register(data) {
  try {
    const res = await api.post("/auth/register/", data)

    return res.data
  } catch (error) {
    console.error("Erreur inscription:", error.response?.data)
    throw error.response?.data || error
  }
},
    // =====================================================
    // 🔓 LOGOUT
    // =====================================================
    logout() {
      this.access = null
      this.refresh = null
      this.user = null

      localStorage.removeItem("access_token")
      localStorage.removeItem("refresh_token")
      localStorage.removeItem("user")

      window.location.href = "/login"
    },

    // =====================================================
    // ⏱️ INACTIVITY TIMER (30 min)
    // =====================================================
    setupInactivityTimer() {
      let timer

      const resetTimer = () => {
        if (timer) clearTimeout(timer)

        timer = setTimeout(() => {
          this.logout()
        }, 30 * 60 * 1000)
      }

      window.onload = resetTimer
      document.onmousemove = resetTimer
      document.onkeydown = resetTimer
      document.onclick = resetTimer
      document.onscroll = resetTimer
    },
  },
})
