import React, { useState, useEffect, useRef } from 'react';
import discussionApi from '../../api/discussionApi';

export default function DiscussionWall({ courseId, user }) {
  const [messages, setMessages] = useState([]);
  const [newMessage, setNewMessage] = useState("");
  const [loading, setLoading] = useState(true);
  const scrollRef = useRef(null);

  useEffect(() => {
    loadMessages();
  }, [courseId]);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const loadMessages = async () => {
    try {
      const res = await discussionApi.getByCourse(courseId);
      setMessages(res.data);
    } catch (e) {
      console.error("Failed to load discussions", e);
    } finally {
      setLoading(false);
    }
  };

  const handleSend = async (e) => {
    e.preventDefault();
    if (!newMessage.trim()) return;

    try {
      const payload = {
        courseId,
        userId: user.userId,
        message: newMessage
      };
      const res = await discussionApi.postMessage(payload);
      setMessages([...messages, res.data]);
      setNewMessage("");
    } catch (e) {
      console.error("Failed to post message", e);
      alert("Failed to send message.");
    }
  };

  return (
    <div className="glass-card" style={{ display: 'flex', flexDirection: 'column', height: '600px', padding: '1.5rem' }}>
      <div style={{ marginBottom: '1.5rem', borderBottom: '1px solid var(--border)', paddingBottom: '1rem' }}>
        <h3 style={{ margin: 0 }}>Course Discussion</h3>
        <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem', margin: 0 }}>Ask questions and share knowledge with your peers.</p>
      </div>

      <div 
        ref={scrollRef}
        style={{ 
          flex: 1, 
          overflowY: 'auto', 
          display: 'flex', 
          flexDirection: 'column', 
          gap: '1rem',
          paddingRight: '0.5rem',
          marginBottom: '1.5rem'
        }}
      >
        {loading ? (
          <div style={{ textAlign: 'center', padding: '2rem' }}>Loading messages...</div>
        ) : messages.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '3rem', color: 'var(--text-muted)' }}>
            No questions yet. Be the first to start the conversation!
          </div>
        ) : (
          messages.map((msg) => (
            <div 
              key={msg.id} 
              style={{ 
                alignSelf: msg.userId === user.userId ? 'flex-end' : 'flex-start',
                maxWidth: '80%',
                background: msg.userId === user.userId ? 'rgba(99, 102, 241, 0.1)' : 'rgba(255, 255, 255, 0.03)',
                padding: '1rem',
                borderRadius: msg.userId === user.userId ? '18px 18px 4px 18px' : '18px 18px 18px 4px',
                border: '1px solid var(--border)'
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', gap: '2rem', marginBottom: '0.4rem' }}>
                <span style={{ fontWeight: 700, fontSize: '0.8rem', color: 'var(--primary)' }}>{msg.userName}</span>
                <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>
                  {new Date(msg.sentAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </span>
              </div>
              <div style={{ fontSize: '0.95rem', lineHeight: 1.5 }}>{msg.message}</div>
            </div>
          ))
        )}
      </div>

      <form onSubmit={handleSend} style={{ display: 'flex', gap: '0.8rem' }}>
        <input 
          type="text" 
          value={newMessage}
          onChange={(e) => setNewMessage(e.target.value)}
          placeholder="Type your message..."
          className="premium-input"
          style={{ flex: 1 }}
        />
        <button type="submit" className="premium-btn" style={{ padding: '0 1.5rem' }}>Send</button>
      </form>
    </div>
  );
}
