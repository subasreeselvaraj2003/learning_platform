import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import adminApi from '../../api/adminApi';
import courseApi from '../../api/courseApi';

export default function AdminCourses() {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const loadCourses = async () => {
    setLoading(true);
    try {
      const res = await courseApi.getAll();
      setCourses(res.data || []);
    } catch (err) {
      console.error("Failed to load courses", err);
      setError("Failed to sync course inventory.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadCourses();
  }, []);

  const handleDelete = async (courseId) => {
    if (!window.confirm("Are you sure? Deleting this course will permanently remove all associated modules, lessons, and quizzes.")) return;
    try {
      await adminApi.deleteCourse(courseId);
      loadCourses();
    } catch (err) {
      alert("Failed to delete course: " + (err.response?.data?.message || err.message));
    }
  };

  if (loading) return (
    <div style={{ padding: '4rem', textAlign: 'center' }}>
      <div className="animate-pulse">Syncing catalog ledgers...</div>
    </div>
  );

  return (
    <div className="animate-in">
      <div style={{ marginBottom: '3rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <h1 style={{ fontSize: '3rem' }}>Course Inventory</h1>
          <p style={{ color: 'var(--text-muted)' }}>Central oversight of all academic offerings and curriculum structures.</p>
        </div>
        <div className="glass-card" style={{ padding: '0.8rem 1.5rem', borderRadius: '12px' }}>
          <strong>{courses.length}</strong> Active Courses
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
              <th style={{ padding: '1.5rem', fontSize: '0.8rem', color: 'var(--text-muted)' }}>ID</th>
              <th style={{ padding: '1.5rem', fontSize: '0.8rem', color: 'var(--text-muted)' }}>TITLE</th>
              <th style={{ padding: '1.5rem', fontSize: '0.8rem', color: 'var(--text-muted)' }}>CURRICULUM</th>
              <th style={{ padding: '1.5rem', fontSize: '0.8rem', color: 'var(--text-muted)', textAlign: 'right' }}>ACTIONS</th>
            </tr>
          </thead>
          <tbody>
            {courses.map((course) => (
              <tr key={course.id} style={{ borderBottom: '1px solid var(--border)' }}>
                <td style={{ padding: '1.5rem', fontWeight: 700, color: 'var(--secondary)' }}>#{course.id}</td>
                <td style={{ padding: '1.5rem' }}>
                  <div style={{ fontWeight: 600, marginBottom: '0.2rem' }}>{course.title}</div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Instructor ID: {course.instructorId}</div>
                </td>
                <td style={{ padding: '1.5rem' }}>
                   <div style={{ display: 'flex', gap: '0.5rem' }}>
                      <Link to={`/admin/modules?courseId=${course.id}`} className="badge badge-active" style={{ textDecoration: 'none' }}>Modules</Link>
                      <Link to={`/admin/lessons?courseId=${course.id}`} className="badge badge-active" style={{ textDecoration: 'none' }}>Lessons</Link>
                      <Link to={`/admin/quizzes?courseId=${course.id}`} className="badge badge-active" style={{ textDecoration: 'none' }}>Quizzes</Link>
                   </div>
                </td>
                <td style={{ padding: '1.5rem', textAlign: 'right' }}>
                  <div style={{ display: 'flex', gap: '1rem', justifyContent: 'flex-end' }}>
                    <Link 
                      to={`/admin/courses/${course.id}/progress`}
                      className="glass-card"
                      style={{ padding: '0.5rem 1rem', borderRadius: '8px', fontSize: '0.8rem', textDecoration: 'none', color: 'var(--primary)' }}
                    >
                      STATS
                    </Link>
                    <button 
                      onClick={() => handleDelete(course.id)}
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
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
