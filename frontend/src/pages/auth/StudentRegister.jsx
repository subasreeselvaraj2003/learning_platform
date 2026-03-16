import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import axiosClient from "../../api/axiosClient";
import { useAuth } from "../../context/AuthContext";


export default function StudentRegister() {
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [error, setError] = useState("");
  const navigate = useNavigate();
  const { login } = useAuth();

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    try {
      const res = await axiosClient.post("/api/auth/register", form);
      login(res.data);
      navigate("/student");
    } catch (err) {
      setError("Registration failed");
    }
  };

  return (
    <div className="auth-container animate-in">
      <div className="glass-card auth-card card-3d">
        <div style={{ marginBottom: '2.5rem' }}>
          <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>🚀</div>
          <h2 style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>Join the Academy</h2>
          <p style={{ color: 'var(--text-muted)' }}>Start your journey with 500k+ learners</p>
        </div>

        <form onSubmit={handleSubmit} style={{ textAlign: 'left' }}>
          <div style={{ marginBottom: '1.25rem' }}>
            <label className="premium-label">Full Name</label>
            <input
              name="name"
              className="premium-input"
              placeholder="John Doe"
              value={form.name}
              onChange={handleChange}
              required
            />
          </div>

          <div style={{ marginBottom: '1.25rem' }}>
            <label className="premium-label">Email Address</label>
            <input
              name="email"
              type="email"
              className="premium-input"
              placeholder="name@company.com"
              value={form.email}
              onChange={handleChange}
              required
            />
          </div>

          <div style={{ marginBottom: '2rem' }}>
            <label className="premium-label">Create Password</label>
            <input
              name="password"
              type="password"
              className="premium-input"
              placeholder="••••••••"
              value={form.password}
              onChange={handleChange}
              required
            />
          </div>

          {error && (
            <div style={{ background: 'rgba(244, 63, 94, 0.1)', border: '1px solid rgba(244, 63, 94, 0.2)', color: '#fb7185', padding: '0.75rem', borderRadius: '8px', marginBottom: '1.5rem', fontSize: '0.875rem', textAlign: 'center' }}>
              {error}
            </div>
          )}

          <button type="submit" className="premium-btn" style={{ width: '100%', justifyContent: 'center', padding: '1rem' }}>
            Create Account
          </button>
        </form>

        <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '1.5rem' }}>
          By signing up, you agree to our <a href="#">Terms</a> & <a href="#">Privacy Policy</a>.
        </p>

        <div style={{ marginTop: '2.5rem', paddingTop: '2rem', borderTop: '1px solid var(--border)', fontSize: '0.9rem', color: 'var(--text-muted)' }}>
          Already have an account? <Link to="/login" style={{ fontWeight: 700, color: 'var(--primary)' }}>Sign In</Link>
        </div>
      </div>
    </div>
  );
}
