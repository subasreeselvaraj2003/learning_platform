import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import adminApi from "../../api/adminApi";
import courseApi from "../../api/courseApi";

export default function AdminCourseProgress() {
  const { courseId } = useParams();
  const [progress, setProgress] = useState([]);
  const [course, setCourse] = useState(null);
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadData = async () => {
      setLoading(true);
      try {
        const [progressRes, courseRes, usersRes] = await Promise.all([
          adminApi.getCourseProgress(courseId),
          courseApi.getById(courseId),
          adminApi.getAllUsers()
        ]);
        setProgress(progressRes.data || []);
        setCourse(courseRes.data);
        setUsers(usersRes.data || []);
      } catch (err) {
        console.error("Failed to load progress analytics", err);
      } finally {
        setLoading(false);
      }
    };
    loadData();
  }, [courseId]);

  const getUserName = (userId) => {
    const user = users.find(u => u.id === userId);
    return user ? user.name : `User #${userId}`;
  };

  if (loading) return (
    <div style={{ padding: '4rem', textAlign: 'center' }}>
      <div className="animate-pulse">Loading telemetry data...</div>
    </div>
  );

  return (
    <div className="animate-in">
      <div style={{ marginBottom: '3rem' }}>
         <h1 style={{ fontSize: '3rem' }}>{course?.title || 'Course'} Progress</h1>
         <p style={{ color: 'var(--text-muted)' }}>Real-time student progress telemetry across the academic spectrum.</p>
      </div>

      <div className="glass-card" style={{ padding: '0', overflow: 'hidden' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            <tr style={{ background: 'rgba(255,255,255,0.02)', borderBottom: '1px solid var(--border)' }}>
              <th style={{ padding: '1.5rem', textAlign: 'left', color: 'var(--text-muted)' }}>STUDENT</th>
              <th style={{ padding: '1.5rem', textAlign: 'left', color: 'var(--text-muted)' }}>USER ID</th>
              <th style={{ padding: '1.5rem', textAlign: 'left', color: 'var(--text-muted)' }}>COMPLETION</th>
              <th style={{ padding: '1.5rem', textAlign: 'right', color: 'var(--text-muted)' }}>ACTIONS</th>
            </tr>
          </thead>
          <tbody>
            {progress.map((p) => (
              <tr key={p.studentId} style={{ borderBottom: '1px solid var(--border)' }}>
                <td style={{ padding: '1.5rem', fontWeight: 600 }}>{getUserName(p.studentId)}</td>
                <td style={{ padding: '1.5rem', color: 'var(--text-muted)' }}>#{p.studentId}</td>
                <td style={{ padding: '1.5rem' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                    <div style={{ flex: 1, height: '8px', background: 'rgba(255,255,255,0.05)', borderRadius: '4px', overflow: 'hidden' }}>
                      <div style={{ 
                        width: `${p.progress}%`, 
                        height: '100%', 
                        background: 'linear-gradient(90deg, var(--primary), var(--secondary))',
                        boxShadow: '0 0 10px var(--primary)'
                      }}></div>
                    </div>
                    <span style={{ fontWeight: 700, minWidth: '45px' }}>{Math.round(p.progress)}%</span>
                  </div>
                </td>
                <td style={{ padding: '1.5rem', textAlign: 'right' }}>
                  <Link to="/admin/users" className="badge badge-active" style={{ textDecoration: 'none' }}>MANAGE USER</Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {progress.length === 0 && (
          <div style={{ padding: '4rem', textAlign: 'center', color: 'var(--text-muted)' }}>
            No students currently enrolled in this course.
          </div>
        )}
      </div>
    </div>
  );
}
