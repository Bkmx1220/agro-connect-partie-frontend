// src/services/messageService.js
import api from "@/api/axios";

export default {
  // LIST messages d'une consultation
  listByConsultation(consultationId) {
    return api.get("messages/", {
      params: { consultation: consultationId }
    });
  },

  // SEND message
  send(consultationId, content) {
    return api.post("messages/", {
      consultation_id: consultationId,
      content
    });
  }
};
