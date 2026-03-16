import axiosClient from "./axiosClient";

const notificationApi = {
  getAllForUser: (userId) =>
    axiosClient.get(`/api/notifications?userId=${userId}`),
  markAsRead: (id) =>
    axiosClient.patch(`/api/notifications/${id}/read`),
  markAllAsRead: (userId) =>
    axiosClient.patch(`/api/notifications/read-all?userId=${userId}`),
  // stream is handled via EventSource directly from component
};

export default notificationApi;
