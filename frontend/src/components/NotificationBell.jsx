import { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext";
import notificationApi from "../api/notificationApi";

export default function NotificationBell() {
  const { userId, token } = useAuth();
  const [notifications, setNotifications] = useState([]);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!userId) return;
    notificationApi.getAllForUser(userId).then((res) => setNotifications(res.data));
  }, [userId]);

  useEffect(() => {
    if (!userId) return;

    const es = new EventSource(
      `http://localhost:8080/api/notifications/stream?userId=${userId}&token=${token}`
    );

    es.onmessage = (event) => {
      const n = JSON.parse(event.data);
      setNotifications((prev) => [n, ...prev]);
    };

    es.onerror = () => {
      es.close();
    };

    return () => es.close();
  }, [userId, token]);

  const unreadCount = notifications.length; // later add "read" flag

  return (
    <div className="notification-bell">
      <button onClick={() => setOpen((o) => !o)}>
        🔔 {unreadCount > 0 && <span className="badge">{unreadCount}</span>}
      </button>
      {open && (
        <div className="notification-dropdown">
          {notifications.length === 0 && <p>No notifications</p>}
          {notifications.map((n) => (
            <div key={n.id} className="notification-item">
              <p>{n.message}</p>
              <small>{new Date(n.timestamp).toLocaleString()}</small>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
