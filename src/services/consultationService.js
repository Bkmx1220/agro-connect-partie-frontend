// src/services/consultationService.js
import api from "@/api/axios";

export default {
  // LIST consultations (expert ou paysan automatiquement)
  list(params = {}) {
    return api.get("consultations/", { params });
  },

  // GET consultation détail
  get(id) {
    return api.get(`consultations/${id}/`);
  },

  // CREATE consultation (paysan)
  create(data) {
    return api.post("consultations/", data);
  },

  // ACCEPT consultation (expert)
  accept(id) {
    return api.post(`consultations/${id}/accept/`);
  },

  // ASSIGN expert (admin ou logique métier)
  assign(id, expert_id) {
    return api.post(`consultations/${id}/assign/`, { expert_id });
  },

  // CLOSE consultation (paysan / expert)
  close(id) {
    return api.post(`consultations/${id}/close/`);
  }
};
