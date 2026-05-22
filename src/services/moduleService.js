import api from "@/api/axios";

export default {
  getAll() {
    return api.get("/modules/");
  },

  create(data) {
    return api.post("/modules/", data, {
      headers: {
        "Content-Type": "multipart/form-data"
      }
    });
  }
};