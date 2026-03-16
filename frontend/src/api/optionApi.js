// src/api/optionApi.js
import axiosClient from "./axiosClient";

const optionApi = {
  getByQuestion: (questionId) =>
    axiosClient.get(`/api/options/question/${questionId}`),
  create: (data) => axiosClient.post("/api/options", data),
};

export default optionApi;
