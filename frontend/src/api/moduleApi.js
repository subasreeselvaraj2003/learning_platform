// src/api/moduleApi.js
import axiosClient from "./axiosClient";

const moduleApi = {
  getByCourse: (courseId) =>
    axiosClient.get(`/api/modules/course/${courseId}`),
  create: (data) => axiosClient.post("/api/modules", data),
  delete: (id) => axiosClient.delete(`/api/modules/${id}`),
};

export default moduleApi;
