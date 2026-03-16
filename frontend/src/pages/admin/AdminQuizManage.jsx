import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import quizApi from '../../api/quizApi';
import courseApi from '../../api/courseApi';
import adminApi from '../../api/adminApi';

export default function AdminQuizManage() {
  const [searchParams] = useSearchParams();
  const initialCourseId = searchParams.get('courseId');

  const [courses, setCourses] = useState([]);
  const [selectedCourseId, setSelectedCourseId] = useState(initialCourseId || "");
  const [quizzes, setQuizzes] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    courseApi.getAll().then(res => setCourses(res.data || []));
  }, []);

  useEffect(() => {
    if (selectedCourseId) {
      setLoading(true);
      quizApi.getByCourse(selectedCourseId)
        .then(data => setQuizzes(data || []))
        .finally(() => setLoading(false));
    } else {
      setQuizzes([]);
    }
  }, [selectedCourseId]);

  const handleDelete = async (quizId) => {
    if (!window.confirm("Delete this assessment and all questions/results?")) return;
    try {
      await adminApi.deleteQuiz(quizId);
      setQuizzes(prev => prev.filter(q => q.id !== quizId));
    } catch (err) {
      alert("Failed to delete quiz.");
    }
  };

  return (
    <div className="animate-in">
      <h1 style={{ fontSize: '3rem', marginBottom: '2rem' }}>Assessment Oversight</h1>
      
      <div className="glass-card" style={{ marginBottom: '3rem', padding: '2rem' }}>
        <label className="premium-label">Select Course Assessment Set</label>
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

      {loading && <div className="animate-pulse">Loading assessments...</div>}

      {!loading && selectedCourseId && (
        <div className="dashboard-grid">
          {quizzes.map((q) => (
            <div key={q.id} className="glass-card card-3d animate-in" style={{ borderLeft: '4px solid var(--accent)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                <h3>{q.title}</h3>
                <span className="badge">QUIZ #{q.id}</span>
              </div>
              <p style={{ color: 'var(--text-muted)', marginTop: '1rem', fontSize: '0.9rem' }}>
                Created: {new Date(q.createdAt).toLocaleDateString()}
              </p>
              <div style={{ marginTop: '2rem', display: 'flex', gap: '1rem' }}>
                <button 
                  onClick={() => handleDelete(q.id)}
                  className="glass-card" 
                  style={{ flex: 1, padding: '0.8rem', borderRadius: '12px', color: 'var(--accent)', borderColor: 'rgba(244, 63, 94, 0.3)' }}
                >
                  PURGE ASSESSMENT
                </button>
              </div>
            </div>
          ))}
          {quizzes.length === 0 && <p style={{ color: 'var(--text-muted)' }}>No assessments active for this course.</p>}
        </div>
      )}

      {!selectedCourseId && (
        <div className="glass-card" style={{ textAlign: 'center', padding: '4rem' }}>
          <p style={{ color: 'var(--text-muted)' }}>Select a course to oversee current assessments and grading structures.</p>
        </div>
      )}
    </div>
  );
}
