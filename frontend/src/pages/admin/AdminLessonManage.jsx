import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import lessonApi from '../../api/lessonApi';
import courseApi from '../../api/courseApi';
import adminApi from '../../api/adminApi';

export default function AdminLessonManage() {
  const [searchParams] = useSearchParams();
  const initialCourseId = searchParams.get('courseId');

  const [courses, setCourses] = useState([]);
  const [selectedCourseId, setSelectedCourseId] = useState(initialCourseId || "");
  const [lessons, setLessons] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    courseApi.getAll().then(res => setCourses(res.data || []));
  }, []);

  useEffect(() => {
    if (selectedCourseId) {
      setLoading(true);
      lessonApi.getByCourse(selectedCourseId)
        .then(data => setLessons(data || [])) // lessonApi.getByCourse returns res.data directly or via .then
        .catch(() => setLessons([]))
        .finally(() => setLoading(false));
    } else {
      setLessons([]);
    }
  }, [selectedCourseId]);

  const handleDelete = async (lessonId) => {
    if (!window.confirm("Permanently delete this lesson?")) return;
    try {
      await adminApi.deleteLesson(lessonId);
      setLessons(lessons.filter(l => l.id !== lessonId));
    } catch (err) {
      alert("Failed to delete lesson.");
    }
  };

  return (
    <div className="animate-in">
      <h1 style={{ fontSize: '3rem', marginBottom: '2rem' }}>Lesson Repository</h1>
      
      <div className="glass-card" style={{ marginBottom: '3rem', padding: '2rem' }}>
        <label className="premium-label">Filter by Course Content</label>
        <select 
          value={selectedCourseId} 
          onChange={(e) => setSelectedCourseId(e.target.value)}
          className="premium-input"
          style={{ width: '100%', maxWidth: '400px' }}
        >
          <option value="">-- Select a Course --</option>
          {courses.map(c => <option key={c.id} value={c.id}>{c.title}</option>)}
        </select>
      </div>

      {loading && <div className="animate-pulse">Accessing lesson data...</div>}

      {!loading && selectedCourseId && (
        <div className="glass-card" style={{ padding: '0' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ background: 'rgba(255,255,255,0.02)', borderBottom: '1px solid var(--border)' }}>
                <th style={{ padding: '1.5rem', textAlign: 'left', color: 'var(--text-muted)' }}>LESSON TITLE</th>
                <th style={{ padding: '1.5rem', textAlign: 'left', color: 'var(--text-muted)' }}>MODULE ID</th>
                <th style={{ padding: '1.5rem', textAlign: 'right', color: 'var(--text-muted)' }}>ACTIONS</th>
              </tr>
            </thead>
            <tbody>
              {lessons.map((l) => (
                <tr key={l.id} style={{ borderBottom: '1px solid var(--border)' }}>
                  <td style={{ padding: '1.5rem', fontWeight: 600 }}>{l.title}</td>
                  <td style={{ padding: '1.5rem', color: 'var(--text-muted)' }}>{l.moduleId || "Not assigned"}</td>
                  <td style={{ padding: '1.5rem', textAlign: 'right' }}>
                    <button 
                      onClick={() => handleDelete(l.id)}
                      className="glass-card" 
                      style={{ padding: '0.5rem 1rem', borderRadius: '8px', color: 'var(--accent)' }}
                    >
                      DELETE
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {lessons.length === 0 && <p style={{ padding: '2rem', textAlign: 'center', color: 'var(--text-muted)' }}>No lessons found for this catalog entry.</p>}
        </div>
      )}

      {!selectedCourseId && (
        <div className="glass-card" style={{ textAlign: 'center', padding: '4rem' }}>
          <p style={{ color: 'var(--text-muted)' }}>Select a course to manage global lesson content.</p>
        </div>
      )}
    </div>
  );
}
