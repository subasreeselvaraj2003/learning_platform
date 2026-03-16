// src/api/certificateApi.js
import axiosClient from "./axiosClient";

const certificateApi = {
  get: (studentId, courseId) =>
    axiosClient.get(
      `/api/certificates?studentId=${studentId}&courseId=${courseId}`
    ),
};

export default certificateApi;
