// src/api/lessonApi.js
import axiosClient from "./axiosClient";

const lessonApi = {
  getByCourse: (courseId) =>
    axiosClient.get(`/api/lessons/course/${courseId}`).then((res) => res.data),
  create: (data) => axiosClient.post("/api/lessons", data),
  delete: (id) => axiosClient.delete(`/api/lessons/${id}`),
  uploadVideo: (file) => {
    const formData = new FormData();
    formData.append("file", file);
    return axiosClient.post("/api/lessons/upload-video", formData, {
      headers: { "Content-Type": "multipart/form-data" },
    });
  },
};

export default lessonApi;
