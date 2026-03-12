import { defineStore } from "pinia";
import api from "@/api/axios"; 


export const useUserStore = defineStore("user", {
  state: () => ({
    user: null,
    loading: false,
  }),

  getters: {
    isAuthenticated: (state) => !!state.user,
  },

  actions: {
    async fetchUser() {
      try {
        this.loading = true;
        const response = await api.get("/api/user/me/"); 
        this.user = response.data;
      } catch (error) {
        console.error("Erreur load user:", error);
      } finally {
        this.loading = false;
      }
    },

    setUser(userData) {
      this.user = userData;
    },

    logout() {
      this.user = null;
      localStorage.removeItem("token");
    },
  },
});
