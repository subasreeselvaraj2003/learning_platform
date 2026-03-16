import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import moduleApi from '../../api/moduleApi';
import courseApi from '../../api/courseApi';
import adminApi from '../../api/adminApi';

export default function AdminModuleManage() {
  const [searchParams] = useSearchParams();
  const initialCourseId = searchParams.get('courseId');

  const [courses, setCourses] = useState([]);
  const [selectedCourseId, setSelectedCourseId] = useState(initialCourseId || "");
  const [modules, setModules] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    courseApi.getAll().then(res => setCourses(res.data || []));
  }, []);

  useEffect(() => {
    if (selectedCourseId) {
      setLoading(true);
      moduleApi.getByCourse(selectedCourseId)
        .then(res => setModules(res.data || []))
        .finally(() => setLoading(false));
    } else {
      setModules([]);
    }
  }, [selectedCourseId]);

  const handleDelete = async (moduleId) => {
    if (!window.confirm("Delete this module? All associated content will remain but the module structure will be removed.")) return;
    try {
      await adminApi.deleteModule(moduleId);
      setModules(modules.filter(m => m.id !== moduleId));
    } catch (err) {
      alert("Failed to delete module.");
    }
  };

  return (
    <div className="animate-in">
      <h1 style={{ fontSize: '3rem', marginBottom: '2rem' }}>Module Management</h1>
      
      <div className="glass-card" style={{ marginBottom: '3rem', padding: '2rem' }}>
        <label className="premium-label">Select Course to Manage Modules</label>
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

      {loading && <div className="animate-pulse">Loading modules...</div>}

      {!loading && selectedCourseId && (
        <div className="dashboard-grid">
          {modules.map((m) => (
            <div key={m.id} className="glass-card card-3d animate-in">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                <h3>{m.title}</h3>
                <span className="badge">INDEX: {m.orderIndex}</span>
              </div>
              <div style={{ marginTop: '2rem', display: 'flex', gap: '1rem' }}>
                <button 
                  onClick={() => handleDelete(m.id)}
                  className="glass-card" 
                  style={{ flex: 1, padding: '0.8rem', borderRadius: '12px', color: 'var(--accent)' }}
                >
                  DELETE MODULE
                </button>
              </div>
            </div>
          ))}
          {modules.length === 0 && <p style={{ color: 'var(--text-muted)' }}>No modules found for this course.</p>}
        </div>
      )}

      {!selectedCourseId && (
        <div className="glass-card" style={{ textAlign: 'center', padding: '4rem' }}>
          <p style={{ color: 'var(--text-muted)' }}>Please select a course to view and manage its curriculum modules.</p>
        </div>
      )}
    </div>
  );
}
