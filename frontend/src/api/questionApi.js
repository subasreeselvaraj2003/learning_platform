// src/api/questionApi.js
import axiosClient from "./axiosClient";

const questionApi = {
  getByQuiz: (quizId) => axiosClient.get(`/api/questions/quiz/${quizId}`),
  create: (data) => axiosClient.post("/api/questions", data),
  delete: (id) => axiosClient.delete(`/api/questions/${id}`),
};

export default questionApi;
