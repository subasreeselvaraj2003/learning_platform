// src/api/progressApi.js
import axiosClient from "./axiosClient";

const progressApi = {
  markLessonComplete: (userId, courseId, lessonId) =>
    axiosClient.post(
      `/api/progress/${userId}/${courseId}/${lessonId}/complete`
    ),
};

export default progressApi;
