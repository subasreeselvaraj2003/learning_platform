import React, { useState, useEffect, useRef } from 'react';
import { useAuth } from '../../context/AuthContext';
import notificationApi from '../../api/notificationApi';
import { useNavigate } from 'react-router-dom';

export default function NotificationBell() {
  const { userId, role } = useAuth();
  const navigate = useNavigate();
  const [notifications, setNotifications] = useState([]);
  const [showDropdown, setShowDropdown] = useState(false);
  const dropdownRef = useRef(null);

  const unreadCount = notifications.filter(n => !n.isRead).length;

  useEffect(() => {
    if (!userId) return;

    // Load history
    notificationApi.getAllForUser(userId).then(res => {
      setNotifications(res.data);
    });

    // Setup SSE
    const eventSource = new EventSource(`http://localhost:8080/api/notifications/stream?userId=${userId}`);

    eventSource.onmessage = (event) => {
      const newNotif = JSON.parse(event.data);
      setNotifications(prev => [newNotif, ...prev]);
      // Play a subtle sound or trigger toast here if needed
    };

    eventSource.onerror = (err) => {
      console.error("SSE error", err);
      eventSource.close();
    };

    return () => eventSource.close();
  }, [userId]);

  useEffect(() => {
    function handleClickOutside(event) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setShowDropdown(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleMarkAsRead = async (id) => {
    try {
      await notificationApi.markAsRead(id);
      setNotifications(prev => prev.map(n => n.id === id ? { ...n, isRead: true } : n));
    } catch (e) {
      console.error("Failed to mark as read", e);
    }
  };

  return (
    <div style={{ position: 'relative' }} ref={dropdownRef}>
      <button
        onClick={() => setShowDropdown(!showDropdown)}
        className="glass-card"
        style={{
          padding: '0.6rem',
          borderRadius: '12px',
          cursor: 'pointer',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          background: unreadCount > 0 ? 'rgba(99, 102, 241, 0.1)' : 'var(--surface-glass)',
          border: unreadCount > 0 ? '1px solid var(--primary)' : '1px solid var(--border)',
          transition: 'all 0.3s ease'
        }}
      >
        <span style={{ fontSize: '1.2rem' }}>🔔</span>
        {unreadCount > 0 && (
          <span style={{
            position: 'absolute',
            top: '-5px',
            right: '-5px',
            background: 'var(--accent)',
            color: 'white',
            fontSize: '0.7rem',
            fontWeight: 800,
            padding: '2px 6px',
            borderRadius: '10px',
            boxShadow: '0 0 10px var(--accent)'
          }}>
            {unreadCount}
          </span>
        )}
      </button>

      {showDropdown && (
        <div className="glass-card animate-in" style={{
          position: 'absolute',
          top: '110%',
          right: 0,
          width: '320px',
          maxHeight: '450px',
          zIndex: 2000,
          padding: '0',
          overflow: 'hidden',
          display: 'flex',
          flexDirection: 'column',
          boxShadow: '0 20px 40px rgba(0,0,0,0.4)',
          border: '1px solid var(--border)'
        }}>
          <div style={{ padding: '1.2rem', borderBottom: '1px solid var(--border)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: 'rgba(255,255,255,0.02)' }}>
            <h4 style={{ margin: 0 }}>Notifications</h4>
            <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{notifications.length} Total</span>
          </div>

          <div style={{ flex: 1, overflowY: 'auto', padding: '0.5rem' }}>
            {notifications.length === 0 ? (
              <div style={{ padding: '3rem 1rem', textAlign: 'center', color: 'var(--text-muted)' }}>
                <div style={{ fontSize: '2rem', marginBottom: '1rem' }}>🍃</div>
                <p style={{ margin: 0, fontSize: '0.9rem' }}>All caught up!</p>
              </div>
            ) : (
              notifications.map((n) => (
                <div
                  key={n.id}
                  onClick={() => !n.isRead && handleMarkAsRead(n.id)}
                  style={{
                    padding: '1rem',
                    borderRadius: '10px',
                    marginBottom: '0.5rem',
                    background: n.isRead ? 'transparent' : 'rgba(99, 102, 241, 0.05)',
                    cursor: n.isRead ? 'default' : 'pointer',
                    transition: 'all 0.2s ease',
                    border: n.isRead ? '1px solid transparent' : '1px solid rgba(99, 102, 241, 0.2)',
                    position: 'relative'
                  }}
                >
                  {!n.isRead && (
                    <div style={{
                      position: 'absolute',
                      top: '1rem',
                      right: '1rem',
                      width: '8px',
                      height: '8px',
                      borderRadius: '50%',
                      background: 'var(--primary)'
                    }}></div>
                  )}
                  <div style={{ fontSize: '0.85rem', color: 'var(--text-main)', marginBottom: '0.3rem', paddingRight: '1rem' }}>
                    {n.message}
                  </div>
                  <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>
                    {new Date(n.timestamp).toLocaleString()}
                  </div>
                </div>
              ))
            )}
          </div>

          {notifications.length > 0 && (
            <div
              onClick={() => {
                setShowDropdown(false);
                const base = role ? role.toLowerCase() : 'student';
                navigate(`/${base}/notifications`);
              }}
              style={{
                padding: '0.8rem',
                textAlign: 'center',
                borderTop: '1px solid var(--border)',
                background: 'rgba(255,255,255,0.01)',
                cursor: 'pointer'
              }}
            >
              <span style={{ fontSize: '0.75rem', color: 'var(--primary)', fontWeight: 600 }}>
                See All Activity
              </span>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
