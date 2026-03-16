// src/api/studentApi.js
import axiosClient from "./axiosClient";

const studentApi = {
  getMyEnrollments: (studentId) =>
    axiosClient.get(`/api/student/enrollments?studentId=${studentId}`),
};

export default studentApi;
