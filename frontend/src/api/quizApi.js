// src/api/quizApi.js
import axiosClient from "./axiosClient";

const quizApi = {
  getByCourse: (courseId) =>
    axiosClient.get(`/api/quizzes/course/${courseId}`).then((res) => res.data),
  createQuiz: (data) => axiosClient.post("/api/quizzes", data),
  createQuestion: (data) => axiosClient.post("/api/quizzes/questions", data),
  createOption: (data) => axiosClient.post("/api/quizzes/options", data),
  delete: (id) => axiosClient.delete(`/api/quizzes/${id}`),
};

export default quizApi;
