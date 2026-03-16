import React, { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import notificationApi from '../../api/notificationApi';

export default function NotificationPage() {
    const { userId } = useAuth();
    const [notifications, setNotifications] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (userId) {
            notificationApi.getAllForUser(userId)
                .then(res => {
                    setNotifications(res.data);
                    setLoading(false);
                })
                .catch(err => {
                    console.error("Failed to fetch notifications", err);
                    setLoading(false);
                });
        }
    }, [userId]);

    const handleMarkAsRead = async (id) => {
        try {
            await notificationApi.markAsRead(id);
            setNotifications(prev => prev.map(n => n.id === id ? { ...n, isRead: true } : n));
        } catch (e) {
            console.error("Failed to mark as read", e);
        }
    };

    const handleMarkAllAsRead = async () => {
        try {
            await notificationApi.markAllAsRead(userId);
            setNotifications(prev => prev.map(n => ({ ...n, isRead: true })));
        } catch (e) {
            console.error("Failed to mark all as read", e);
        }
    };

    const unreadCount = notifications.filter(n => !n.isRead).length;

    return (
        <div className="animate-in" style={{ padding: '2rem', maxWidth: '1000px', margin: '0 auto' }}>
            <header style={{ marginBottom: '2.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                    <h1 style={{ marginBottom: '0.5rem' }}>Notification Center</h1>
                    <p style={{ color: 'var(--text-muted)' }}>Stay updated with your latest activities and course events.</p>
                </div>
                <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                    <div className="glass-card" style={{ padding: '0.75rem 1.5rem', borderRadius: '12px', fontSize: '0.9rem' }}>
                        Unread: <strong style={{ color: 'var(--primary)' }}>{unreadCount}</strong> / Total: <strong>{notifications.length}</strong>
                    </div>
                    {unreadCount > 0 && (
                        <button
                            onClick={handleMarkAllAsRead}
                            className="premium-btn"
                            style={{
                                padding: '0.75rem 1.5rem',
                                fontSize: '0.85rem',
                                borderRadius: '12px'
                            }}
                        >
                            Mark All as Read
                        </button>
                    )}
                </div>
            </header>

            {loading ? (
                <div style={{ padding: '5rem', textAlign: 'center' }}>
                    <div className="pulse" style={{ fontSize: '1.2rem', color: 'var(--primary)' }}>Loading your dashboard...</div>
                </div>
            ) : notifications.length === 0 ? (
                <div className="glass-card" style={{ padding: '5rem', textAlign: 'center' }}>
                    <div style={{ fontSize: '4rem', marginBottom: '1.5rem' }}>📭</div>
                    <h2>Your inbox is empty</h2>
                    <p style={{ color: 'var(--text-muted)' }}>We'll notify you when interesting things happen!</p>
                </div>
            ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                    {notifications.map((n) => (
                        <div
                            key={n.id}
                            className="glass-card"
                            style={{
                                padding: '1.5rem',
                                display: 'flex',
                                gap: '1.5rem',
                                alignItems: 'center',
                                borderLeft: n.isRead ? '4px solid transparent' : '4px solid var(--primary)',
                                background: n.isRead ? 'var(--surface-glass)' : 'rgba(99, 102, 241, 0.05)',
                                transition: 'all 0.3s ease'
                            }}
                        >
                            <div style={{
                                width: '48px',
                                height: '48px',
                                borderRadius: '12px',
                                background: n.isRead ? 'rgba(255,255,255,0.05)' : 'var(--primary)',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                fontSize: '1.5rem',
                                flexShrink: 0
                            }}>
                                {n.message.includes('Lesson') ? '📚' : n.message.includes('Module') ? '📦' : '🔔'}
                            </div>

                            <div style={{ flex: 1 }}>
                                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                                    <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', fontWeight: 600, letterSpacing: '0.5px', textTransform: 'uppercase' }}>
                                        {n.message.includes('Lesson') ? 'Content Update' : 'System Alert'}
                                    </span>
                                    <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                                        {new Date(n.timestamp).toLocaleString()}
                                    </span>
                                </div>
                                <div style={{
                                    fontSize: '1rem',
                                    color: 'var(--text-main)',
                                    fontWeight: n.isRead ? 400 : 600,
                                    lineHeight: 1.5
                                }}>
                                    {n.message}
                                </div>
                            </div>

                            {!n.isRead && (
                                <button
                                    onClick={() => handleMarkAsRead(n.id)}
                                    className="glass-card"
                                    style={{
                                        padding: '0.5rem 1rem',
                                        fontSize: '0.8rem',
                                        borderRadius: '8px',
                                        borderColor: 'var(--primary)',
                                        color: 'var(--primary)',
                                        cursor: 'pointer'
                                    }}
                                >
                                    Mark as Read
                                </button>
                            )}
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}
