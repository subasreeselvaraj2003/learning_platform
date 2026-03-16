import axiosClient from "./axiosClient";

const instructorApplicationApi = {
  apply: (data) => axiosClient.post("/api/instructor-applications/apply", data),
  getPending: () => axiosClient.get("/api/instructor-applications/pending"),
  approve: (id) => axiosClient.post(`/api/instructor-applications/${id}/approve`),
  reject: (id, reason) => axiosClient.post(`/api/instructor-applications/${id}/reject?reason=${reason}`),
};

export default instructorApplicationApi;
