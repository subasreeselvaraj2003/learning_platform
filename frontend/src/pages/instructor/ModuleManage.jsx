import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import moduleApi from "../../api/moduleApi";
import enrollmentApi from "../../api/enrollmentApi";

export default function ModuleManage() {
  const { courseId } = useParams();
  const [modules, setModules] = useState([]);
  const [title, setTitle] = useState("");
  const [enrollments, setEnrollments] = useState([]);

  const loadModules = () => {
    moduleApi.getByCourse(courseId).then((res) => setModules(res.data));
  };

  useEffect(() => {
    loadModules();
  }, [courseId]);

  useEffect(() => {
    enrollmentApi
      .getByCourse(courseId)
      .then((res) => setEnrollments(res.data));
  }, [courseId]);

  const handleCreate = async (e) => {
    e.preventDefault();
    if (!title.trim()) return;
    await moduleApi.create({
      courseId: Number(courseId),
      title,
      orderIndex: modules.length + 1,
    });
    setTitle("");
    loadModules();
  };

  const handleDeleteModule = async (moduleId) => {
    if (!window.confirm("Delete this module and all its contents?")) return;
    try {
      await moduleApi.delete(moduleId);
      loadModules();
    } catch (e) {
      console.error("Failed to delete module", e);
    }
  };

  return (
    <div className="animate-in">
      <div style={{ marginBottom: '3rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <h1 style={{ fontSize: '3.5rem', marginBottom: '0.5rem' }}>Curriculum Architect</h1>
          <p style={{ color: 'var(--text-muted)' }}>Course ID: {courseId} • Design your learning path and engage with students.</p>
          <div style={{ display: 'flex', gap: '2rem' }}>
            <Link
              to={`/instructor/courses/${courseId}/discussion`}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.5rem',
                marginTop: '1rem',
                color: 'var(--primary)',
                textDecoration: 'none',
                fontWeight: 700,
                fontSize: '0.9rem'
              }}
            >
              💬 Open Course Discussion
            </Link>
            <Link
              to={`/instructor/courses/${courseId}/quizzes`}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.5rem',
                marginTop: '1rem',
                color: 'var(--secondary)',
                textDecoration: 'none',
                fontWeight: 700,
                fontSize: '0.9rem'
              }}
            >
              🎯 Manage Course Quizzes
            </Link>
          </div>
        </div>
        <Link to="/instructor" className="glass-card" style={{ padding: '0.8rem 1.5rem', borderRadius: '12px', fontSize: '0.9rem' }}>
          ← Back to Dashboard
        </Link>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1.5fr 1fr', gap: '3rem', alignItems: 'start' }}>
        {/* Left: Module Management */}
        <div>
          <section className="glass-card" style={{ padding: '2rem', marginBottom: '3rem' }}>
            <h3 style={{ fontSize: '1.25rem', marginBottom: '1.5rem' }}>＋ Add New Module</h3>
            <form onSubmit={handleCreate} style={{ display: 'flex', gap: '1rem' }}>
              <input
                className="premium-input"
                style={{ flex: 1 }}
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g. Master Class: JVM Architecture"
                required
              />
              <button type="submit" className="premium-btn">Build Module</button>
            </form>
          </section>

          <section>
            <h3 style={{ fontSize: '1.5rem', marginBottom: '1.5rem' }}>Active Curriculum</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {modules.length === 0 ? (
                <div className="glass-card" style={{ padding: '3rem', textAlign: 'center', color: 'var(--text-muted)' }}>
                  No modules defined yet. Start building above!
                </div>
              ) : (
                modules.map((m) => (
                  <div key={m.id} className="glass-card card-3d" style={{ padding: '1.5rem 2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
                      <div style={{
                        width: '40px',
                        height: '40px',
                        borderRadius: '10px',
                        background: 'rgba(99, 102, 241, 0.1)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontWeight: 800,
                        color: 'var(--primary)'
                      }}>
                        {m.orderIndex}
                      </div>
                      <h4 style={{ margin: 0, fontSize: '1.1rem' }}>{m.title}</h4>
                    </div>
                    <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                      <Link
                        to={`/instructor/courses/${courseId}/lessons?module=${m.id}`}
                        className="badge badge-active"
                        style={{ textDecoration: 'none' }}
                      >
                        Manage Lessons →
                      </Link>
                      <button
                        onClick={() => handleDeleteModule(m.id)}
                        className="badge"
                        style={{
                          cursor: 'pointer',
                          borderColor: 'rgba(239, 68, 68, 0.4)',
                          color: '#f87171',
                          background: 'none'
                        }}
                      >
                        🗑️
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </section>
        </div>

        {/* Right: Enrollment Insight */}
        <div>
          <section className="glass-card" style={{ padding: '2rem', minHeight: '400px' }}>
            <h3 style={{ fontSize: '1.25rem', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
              👥 Student Enrollments
              <span className="badge" style={{ fontSize: '0.7rem' }}>{enrollments.length}</span>
            </h3>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              {enrollments.length === 0 ? (
                <div style={{ textAlign: 'center', padding: '3rem', color: 'var(--text-muted)', fontSize: '0.9rem' }}>
                  Awaiting first enrollments...
                </div>
              ) : (
                enrollments.map((e) => (
                  <div key={e.id} style={{
                    padding: '1rem',
                    borderRadius: '12px',
                    background: 'rgba(255,255,255,0.03)',
                    border: '1px solid var(--border)',
                  }}>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', width: '100%' }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                        <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                          <div style={{ width: '40px', height: '40px', borderRadius: '50%', background: 'linear-gradient(135deg, var(--primary), var(--secondary))', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold' }}>
                            {e.studentName?.charAt(0) || "S"}
                          </div>
                          <div>
                            <div style={{ fontWeight: 800, fontSize: '1rem' }}>{e.studentName || "Anonymous"}</div>
                            <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{e.email || "No email"}</div>
                          </div>
                        </div>
                        <div style={{ textAlign: 'right' }}>
                          <div className={`badge ${e.completed ? 'badge-active' : ''}`} style={{ fontSize: '0.7rem' }}>
                            {e.completed ? 'CERTIFIED' : 'IN PROGRESS'}
                          </div>
                          <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)', marginTop: '0.4rem' }}>
                            Enrolled {new Date(e.enrolledAt).toLocaleDateString()}
                          </div>
                        </div>
                      </div>

                      <div style={{ padding: '1rem', background: 'rgba(255, 255, 255, 0.02)', borderRadius: '12px', border: '1px solid var(--border)' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.8rem', fontSize: '0.85rem' }}>
                          <span>Course Completion</span>
                          <span style={{ fontWeight: 800, color: 'var(--primary)' }}>{e.completionPercentage}%</span>
                        </div>
                        <div style={{ height: '6px', background: 'rgba(255, 255, 255, 0.1)', borderRadius: '3px', overflow: 'hidden' }}>
                          <div style={{ width: `${e.completionPercentage}%`, height: '100%', background: 'linear-gradient(90deg, var(--primary), var(--secondary))', transition: 'width 1s ease-out' }}></div>
                        </div>
                        <div style={{ display: 'flex', gap: '1.5rem', marginTop: '1rem', fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                          <span>📚 Lessons: <strong>{e.completedLessons}/{e.totalLessons}</strong></span>
                          <span>🏆 Quizzes: <strong>{e.completedQuizzes}/{e.totalQuizzes}</strong></span>
                        </div>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
