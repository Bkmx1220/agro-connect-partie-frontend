import api from "@/api/axios";

export default {
  getMe() {
    return api.get("experts/me/");
  },

  updateMe(data) {
    return api.put("experts/me/", data);
  }
};
