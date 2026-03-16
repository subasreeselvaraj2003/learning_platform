import { useState, useEffect } from 'react';
import adminApi from '../../api/adminApi';
import instructorApplicationApi from '../../api/instructorApplicationApi';

export default function AdminDashboard() {
  const [stats, setStats] = useState(null);
  const [applications, setApplications] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', password: '', role: 'INSTRUCTOR' });
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState({ type: '', text: '' });

  const loadData = async () => {
    try {
      const [statsRes, appsRes] = await Promise.all([
        adminApi.getDashboardStats(),
        instructorApplicationApi.getPending()
      ]);
      setStats(statsRes.data);
      setApplications(appsRes.data || []);
    } catch (err) {
      console.error("Failed to fetch admin data:", err);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleApprove = async (id) => {
    try {
      await instructorApplicationApi.approve(id);
      loadData();
    } catch (err) {
      alert("Failed to approve: " + (err.response?.data?.message || err.message));
    }
  };

  const handleReject = async (id, reason) => {
    try {
      await instructorApplicationApi.reject(id, reason);
      loadData();
    } catch (err) {
      alert("Failed to reject: " + (err.response?.data?.message || err.message));
    }
  };

  const handleCreateUser = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage({ type: '', text: '' });
    try {
      await adminApi.createSystemUser(formData);
      setMessage({ type: 'success', text: `${formData.role} created successfully!` });
      setFormData({ name: '', email: '', password: '', role: 'INSTRUCTOR' });
      loadData();
      setTimeout(() => setShowModal(false), 2000);
    } catch (err) {
      setMessage({ type: 'error', text: err.response?.data?.message || "Failed to create user" });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="animate-in" style={{ position: 'relative' }}>
      <div style={{ marginBottom: '3rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <h1 style={{ fontSize: '3.5rem' }}>Admin Control</h1>
          <p style={{ color: 'var(--text-muted)', fontSize: '1.1rem' }}>Global platform analytics and management interface.</p>
        </div>
        <button
          className="btn btn-primary"
          onClick={() => setShowModal(true)}
          style={{ padding: '1rem 2rem', borderRadius: '12px', fontWeight: 700 }}
        >
          Add System User
        </button>
      </div>

      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(4, 1fr)',
        gap: '2rem',
        marginBottom: '4rem'
      }}>
        <div className="glass-card card-3d" style={{ padding: '2rem', textAlign: 'center' }}>
          <div style={{ fontSize: '2.5rem', fontWeight: 900, color: 'var(--primary)', marginBottom: '0.5rem' }}>
            {stats?.totalStudents ?? 0}
          </div>
          <div style={{ textTransform: 'uppercase', fontSize: '0.75rem', letterSpacing: '0.1em', fontWeight: 700, color: 'var(--text-muted)' }}>Students</div>
        </div>
        <div className="glass-card card-3d" style={{ padding: '2rem', textAlign: 'center' }}>
          <div style={{ fontSize: '2.5rem', fontWeight: 900, color: 'var(--secondary)', marginBottom: '0.5rem' }}>
            {stats?.totalCourses ?? 0}
          </div>
          <div style={{ textTransform: 'uppercase', fontSize: '0.75rem', letterSpacing: '0.1em', fontWeight: 700, color: 'var(--text-muted)' }}>Courses</div>
        </div>
        <div className="glass-card card-3d" style={{ padding: '2rem', textAlign: 'center' }}>
          <div style={{ fontSize: '2.5rem', fontWeight: 900, color: 'var(--accent)', marginBottom: '0.5rem' }}>
            {stats?.totalEnrollments ?? 0}
          </div>
          <div style={{ textTransform: 'uppercase', fontSize: '0.75rem', letterSpacing: '0.1em', fontWeight: 700, color: 'var(--text-muted)' }}>Enrollments</div>
        </div>
        <div className="glass-card card-3d" style={{ padding: '2rem', textAlign: 'center' }}>
          <div style={{ fontSize: '2.5rem', fontWeight: 900, color: '#f59e0b', marginBottom: '0.5rem' }}>
            {stats?.instructorCount ?? 0}
          </div>
          <div style={{ textTransform: 'uppercase', fontSize: '0.75rem', letterSpacing: '0.1em', fontWeight: 700, color: 'var(--text-muted)' }}>Instructors</div>
        </div>
      </div>
      {/* User Creation Modal */}
      {showModal && (
        <div style={{
          position: 'fixed',
          top: 0, left: 0, right: 0, bottom: 0,
          background: 'rgba(0,0,0,0.8)',
          backdropFilter: 'blur(10px)',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          zIndex: 1000,
          padding: '2rem'
        }}>
          <div className="glass-card animate-in" style={{ width: '100%', maxWidth: '500px', padding: '3rem', position: 'relative' }}>
            <button
              onClick={() => setShowModal(false)}
              style={{ position: 'absolute', top: '1.5rem', right: '1.5rem', background: 'none', border: 'none', color: 'white', fontSize: '1.5rem', cursor: 'pointer' }}
            >
              ×
            </button>
            <h2 style={{ marginBottom: '2rem' }}>Create System User</h2>

            {message.text && (
              <div style={{
                padding: '1rem',
                borderRadius: '8px',
                marginBottom: '2rem',
                background: message.type === 'success' ? 'rgba(16, 185, 129, 0.1)' : 'rgba(239, 68, 68, 0.1)',
                color: message.type === 'success' ? '#10b981' : '#ef4444',
                border: `1px solid ${message.type === 'success' ? '#10b981' : '#ef4444'}`
              }}>
                {message.text}
              </div>
            )}

            <form onSubmit={handleCreateUser}>
              <div style={{ marginBottom: '1.5rem' }}>
                <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.8rem', color: 'var(--text-muted)' }}>FULL NAME</label>
                <input
                  type="text"
                  className="glass-input"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  style={{ width: '100%', padding: '1rem', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '10px', color: 'white' }}
                />
              </div>
              <div style={{ marginBottom: '1.5rem' }}>
                <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.8rem', color: 'var(--text-muted)' }}>EMAIL ADDRESS</label>
                <input
                  type="email"
                  className="glass-input"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  style={{ width: '100%', padding: '1rem', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '10px', color: 'white' }}
                />
              </div>
              <div style={{ marginBottom: '1.5rem' }}>
                <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.8rem', color: 'var(--text-muted)' }}>PASSWORD</label>
                <input
                  type="password"
                  className="glass-input"
                  required
                  minLength={6}
                  value={formData.password}
                  onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                  style={{ width: '100%', padding: '1rem', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '10px', color: 'white' }}
                />
              </div>
              <div style={{ marginBottom: '2.5rem' }}>
                <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.8rem', color: 'var(--text-muted)' }}>ASSIGN ROLE</label>
                <select
                  value={formData.role}
                  onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                  style={{ width: '100%', padding: '1rem', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '10px', color: 'white' }}
                >
                  <option value="INSTRUCTOR">Instructor</option>
                  <option value="ADMIN">Administrator</option>
                </select>
              </div>
              <button
                type="submit"
                className="btn btn-primary"
                disabled={loading}
                style={{ width: '100%', padding: '1.2rem', borderRadius: '12px', fontWeight: 700 }}
              >
                {loading ? "Creating..." : "Confirm & Create Account"}
              </button>
            </form>
          </div>
        </div>
      )}

      <div className="glass-card" style={{ padding: '3rem', marginBottom: '3rem' }}>
        <h2 style={{ marginBottom: '2rem' }}>Pending Instructor Applications</h2>
        {applications.length === 0 ? (
          <p style={{ color: 'var(--text-muted)' }}>No pending applications at the moment.</p>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            {applications.map(app => (
              <div key={app.id} className="glass-card" style={{ background: 'rgba(255,255,255,0.02)', padding: '2rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1.5rem' }}>
                  <div>
                    <h3 style={{ margin: 0 }}>{app.userName}</h3>
                    <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>{app.userEmail}</p>
                  </div>
                  <span className="badge">Applied {new Date(app.createdAt).toLocaleDateString()}</span>
                </div>
                <p style={{ marginBottom: '2rem', fontStyle: 'italic', color: 'var(--text-muted)' }}>"{app.bio}"</p>
                <div style={{ display: 'flex', gap: '1rem' }}>
                  <button
                    onClick={() => handleApprove(app.id)}
                    className="premium-btn"
                    style={{ background: '#10b981', flex: 1 }}
                  >
                    Approve Application
                  </button>
                  <button
                    onClick={() => {
                      const reason = prompt("Enter rejection reason:");
                      if (reason) handleReject(app.id, reason);
                    }}
                    className="glass-card"
                    style={{ flex: 1, padding: '1rem', border: '1px solid var(--accent)', color: 'var(--accent)' }}
                  >
                    Reject
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="glass-card" style={{ padding: '3rem', textAlign: 'center' }}>
        <h2 style={{ marginBottom: '1.5rem' }}>Platform Core Status</h2>
        <p style={{ color: 'var(--text-muted)' }}>
          All systems are operational. Real-time metrics are synced with the core backend infrastructure.
        </p>
      </div>
    </div>
  );
}
