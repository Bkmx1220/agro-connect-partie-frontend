// src/services/authService.js
import api from "../api/axios";

export default {
  // register -> backend: POST /auth/register/
  register(payload) {
    return api.post("auth/register/", payload);
  },

  // login -> backend: POST /auth/login/
  // backend should return { user, access, refresh } or at least user and tokens
  login(payload) {
    return api.post("auth/login/", payload);
  },

  // profile -> fallback tries two endpoints commonly used
  me() {
    // prefer auth/me then users/me
    return api.get("auth/me/").catch(() => api.get("users/me/"));
  }
};
