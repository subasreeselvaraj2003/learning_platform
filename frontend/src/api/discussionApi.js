import axiosClient from "./axiosClient";

const discussionApi = {
  getByCourse: (courseId) =>
    axiosClient.get(`/api/discussions/course/${courseId}`),
  postMessage: (data) =>
    axiosClient.post("/api/discussions", data), // { courseId, userId, message }
};

export default discussionApi;
