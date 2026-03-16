import { useState, useEffect } from 'react';
import adminApi from '../../api/adminApi';

export default function AdminUsers() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const loadUsers = async () => {
    setLoading(true);
    try {
      const res = await adminApi.getAllUsers();
      setUsers(res.data || []);
    } catch (err) {
      console.error("Failed to load users", err);
      setError("Failed to load user directory.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadUsers();
  }, []);

  const handleDelete = async (userId) => {
    if (!window.confirm("Are you sure you want to delete this user? This action cannot be undone.")) return;
    try {
      await adminApi.deleteUser(userId);
      loadUsers(); // Refresh
    } catch (err) {
      alert("Failed to delete user: " + (err.response?.data?.message || err.message));
    }
  };

  if (loading) return (
    <div style={{ padding: '4rem', textAlign: 'center' }}>
      <div className="animate-pulse">Accessing IAM database...</div>
    </div>
  );

  return (
    <div className="animate-in">
      <div style={{ marginBottom: '3rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <h1 style={{ fontSize: '3rem' }}>User Directory</h1>
          <p style={{ color: 'var(--text-muted)' }}>Manage platform access and identity credentials across the ecosystem.</p>
        </div>
        <div className="glass-card" style={{ padding: '0.8rem 1.5rem', borderRadius: '12px' }}>
          <strong>{users.length}</strong> Total Accounts
        </div>
      </div>

      {error && (
        <div className="glass-card" style={{ marginBottom: '2rem', borderLeft: '4px solid var(--accent)' }}>
          <p style={{ color: 'var(--accent)' }}>{error}</p>
        </div>
      )}

      <div className="glass-card" style={{ padding: '0', overflow: 'hidden' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
          <thead>
            <tr style={{ background: 'rgba(255,255,255,0.02)', borderBottom: '1px solid var(--border)' }}>
              <th style={{ padding: '1.5rem', fontSize: '0.8rem', color: 'var(--text-muted)' }}>USER ID</th>
              <th style={{ padding: '1.5rem', fontSize: '0.8rem', color: 'var(--text-muted)' }}>NAME</th>
              <th style={{ padding: '1.5rem', fontSize: '0.8rem', color: 'var(--text-muted)' }}>EMAIL</th>
              <th style={{ padding: '1.5rem', fontSize: '0.8rem', color: 'var(--text-muted)' }}>ROLE</th>
              <th style={{ padding: '1.5rem', fontSize: '0.8rem', color: 'var(--text-muted)', textAlign: 'right' }}>ACTIONS</th>
            </tr>
          </thead>
          <tbody>
            {users.map((user) => (
              <tr key={user.id} style={{ borderBottom: '1px solid var(--border)', transition: 'background 0.3s' }}>
                <td style={{ padding: '1.5rem', fontWeight: 700, color: 'var(--primary)' }}>#{user.id}</td>
                <td style={{ padding: '1.5rem', fontWeight: 600 }}>{user.name}</td>
                <td style={{ padding: '1.5rem', color: 'var(--text-muted)' }}>{user.email}</td>
                <td style={{ padding: '1.5rem' }}>
                  <span className={`badge ${user.role || 'STUDENT' === 'STUDENT' ? 'badge-active' : ''}`} style={{ fontSize: '0.7rem' }}>
                    {user.roleId === 1 ? 'STUDENT' : (user.roleId === 2 ? 'INSTRUCTOR' : 'ADMIN')}
                  </span>
                </td>
                <td style={{ padding: '1.5rem', textAlign: 'right' }}>
                  <button 
                    onClick={() => handleDelete(user.id)}
                    className="glass-card" 
                    style={{ 
                      padding: '0.5rem 1rem', 
                      borderRadius: '8px', 
                      color: 'var(--accent)', 
                      borderColor: 'rgba(244, 63, 94, 0.2)',
                      fontSize: '0.8rem'
                    }}
                  >
                    DELETE
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
