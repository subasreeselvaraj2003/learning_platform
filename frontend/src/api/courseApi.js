// src/api/courseApi.js
import axiosClient from "./axiosClient";

const courseApi = {
  getAll: () => axiosClient.get("/api/courses"),
  create: (data) => axiosClient.post("/api/courses", data),
  getById: (id) => axiosClient.get(`/api/courses/${id}`),
  getPlatformStats: () => axiosClient.get("/api/stats/platform"),
  delete: (id, instructorId) => axiosClient.delete(`/api/courses/${id}?instructorId=${instructorId}`),
};

export default courseApi;
