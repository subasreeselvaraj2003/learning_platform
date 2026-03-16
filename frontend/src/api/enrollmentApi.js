// src/api/enrollmentApi.js
import axiosClient from "./axiosClient";

const enrollmentApi = {
  enroll: (studentId, courseId) =>
    axiosClient.post("/api/enrollments", {
      studentId,
      courseId,
      status: "IN_PROGRESS",
    }),
  getByCourse: (courseId) => axiosClient.get(`/api/enrollments/course/${courseId}`),

  // remove or comment this; students cannot call GET /api/enrollments
  // getAll: () => axiosClient.get("/api/enrollments"),
};

export default enrollmentApi;
