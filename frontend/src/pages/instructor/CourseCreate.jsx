import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import courseApi from "../../api/courseApi";

export default function CourseCreate() {
  const { userId } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ title: "", description: "" });
  const [error, setError] = useState("");

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    try {
      await courseApi.create({
        title: form.title,
        description: form.description,
        instructorId: userId,
      });
      navigate("/instructor");
    } catch (err) {
      console.error(err);
      setError("Failed to create course");
    }
  };

  return (
    <div className="auth-container animate-in">
      <div className="glass-card auth-card" style={{ padding: '3rem' }}>
        <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
          <div style={{ 
            fontSize: '4rem', 
            marginBottom: '1rem',
            filter: 'drop-shadow(0 0 15px var(--primary))'
          }}>🏗️</div>
          <h2 style={{ fontSize: '2.5rem', marginBottom: '0.5rem', background: 'none', WebkitTextFillColor: 'white' }}>Course Studio</h2>
          <p style={{ color: 'var(--text-muted)' }}>Launch your next masterpiece into the Java ecosystem.</p>
        </div>

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            <label className="premium-label">Course Title</label>
            <input
              className="premium-input"
              name="title"
              placeholder="e.g. Advanced JVM Performance Tuning"
              value={form.title}
              onChange={handleChange}
              required
            />
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            <label className="premium-label">Course Description</label>
            <textarea
              className="premium-input"
              name="description"
              placeholder="Describe the learning journey and key outcomes..."
              value={form.description}
              onChange={handleChange}
              rows="5"
              style={{ resize: 'none' }}
              required
            />
          </div>

          {error && (
            <div style={{ 
              padding: '1rem', 
              borderRadius: '8px', 
              background: 'rgba(239, 68, 68, 0.1)', 
              border: '1px solid rgba(239, 68, 68, 0.2)',
              color: '#f87171',
              fontSize: '0.9rem',
              textAlign: 'center'
            }}>
              ⚠️ {error}
            </div>
          )}

          <div style={{ display: 'flex', gap: '1rem', marginTop: '1rem' }}>
            <button 
              type="button" 
              onClick={() => navigate("/instructor")}
              className="glass-card"
              style={{ flex: 1, padding: '1rem', borderRadius: '12px', fontWeight: 600 }}
            >
              Cancel
            </button>
            <button 
              type="submit" 
              className="premium-btn" 
              style={{ flex: 2, justifyContent: 'center', fontSize: '1rem' }}
            >
              Create Course 🚀
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
