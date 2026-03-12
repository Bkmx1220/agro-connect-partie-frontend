import api from "@/api/axios";

export default {
  getPaysanStats() {
    return api.get('/stats/paysan/')  // endpoint backend
  },
  getExpertStats() {
    return api.get('/stats/expert/')
  }
}
