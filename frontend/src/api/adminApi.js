import axiosClient from "./axiosClient";

const adminApi = {
    getDashboardStats: () => axiosClient.get("/api/admin/dashboard"),
    getAllUsers: () => axiosClient.get("/api/admin/users"),
    createSystemUser: (data) => axiosClient.post("/api/admin/users", data),
    deleteUser: (id) => axiosClient.delete(`/api/admin/users/${id}`),
    deleteCourse: (id) => axiosClient.delete(`/api/admin/courses/${id}`),
    deleteModule: (id) => axiosClient.delete(`/api/admin/modules/${id}`),
    deleteLesson: (id) => axiosClient.delete(`/api/admin/lessons/${id}`),
    deleteQuiz: (id) => axiosClient.delete(`/api/admin/quizzes/${id}`),
    getCourseProgress: (courseId) => axiosClient.get(`/api/admin/progress/${courseId}`),
};

export default adminApi;
