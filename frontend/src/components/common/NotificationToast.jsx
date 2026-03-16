import React, { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';

export default function NotificationToast() {
  const { userId } = useAuth();
  const [activeToasts, setActiveToasts] = useState([]);

  useEffect(() => {
    if (!userId) return;

    const eventSource = new EventSource(`http://localhost:8080/api/notifications/stream?userId=${userId}`);
    
    eventSource.onmessage = (event) => {
      const newNotif = JSON.parse(event.data);
      const id = Date.now();
      
      const toast = {
        id,
        message: newNotif.message,
        timestamp: newNotif.timestamp
      };

      setActiveToasts(prev => [...prev, toast]);

      // Auto-remove after 5 seconds
      setTimeout(() => {
        setActiveToasts(prev => prev.filter(t => t.id !== id));
      }, 5000);
    };

    return () => eventSource.close();
  }, [userId]);

  return (
    <div style={{
      position: 'fixed',
      bottom: '2rem',
      right: '2rem',
      zIndex: 9999,
      display: 'flex',
      flexDirection: 'column',
      gap: '1rem',
      pointerEvents: 'none'
    }}>
      {activeToasts.map(toast => (
        <div key={toast.id} className="glass-card animate-in" style={{
          padding: '1.2rem 2rem',
          borderRadius: '16px',
          background: 'rgba(15, 23, 42, 0.9)',
          border: '1px solid var(--primary)',
          boxShadow: '0 10px 30px rgba(0,0,0,0.5)',
          color: 'white',
          display: 'flex',
          alignItems: 'center',
          gap: '1rem',
          pointerEvents: 'auto',
          minWidth: '300px',
          maxWidth: '450px'
        }}>
          <div style={{
            width: '40px',
            height: '40px',
            borderRadius: '50%',
            background: 'var(--primary)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '1.2rem',
            flexShrink: 0
          }}>🔔</div>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: '0.9rem', fontWeight: 600, marginBottom: '0.2rem' }}>New Notification</div>
            <div style={{ fontSize: '0.85rem', color: 'rgba(255,255,255,0.8)', lineHeight: 1.4 }}>{toast.message}</div>
          </div>
          <button 
            onClick={() => setActiveToasts(prev => prev.filter(t => t.id !== toast.id))}
            style={{ background: 'none', border: 'none', color: 'rgba(255,255,255,0.4)', cursor: 'pointer', fontSize: '1.2rem', padding: '0.5rem' }}
          >
            ×
          </button>
        </div>
      ))}
    </div>
  );
}
