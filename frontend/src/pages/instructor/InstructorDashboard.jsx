// src/pages/instructor/InstructorDashboard.jsx
import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import courseApi from "../../api/courseApi";
import moduleApi from "../../api/moduleApi";
import quizApi from "../../api/quizApi";
import { getAuth } from "../../utils/auth";

export default function InstructorDashboard() {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(false);
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  const load = async () => {
    setLoading(true);
    const storedAuth = getAuth();
    setUser(storedAuth);
    try {
      // 1) get all courses
      const res = await courseApi.getAll(); // GET /api/courses
      const baseCourses = res.data;

      // 2) for each course, load modules + quizzes (skip lessons for now)
      const withCounts = await Promise.all(
        baseCourses.map(async (c) => {
          try {
            const [modulesRes, quizzesArr] = await Promise.all([
              moduleApi.getByCourse(c.id), // GET /api/modules/course/{id}
              quizApi.getByCourse(c.id),   // GET /api/quizzes then filter
            ]);

            const modules = modulesRes.data || [];
            const quizzes = quizzesArr || [];

            return {
              ...c,
              moduleCount: modules.length,
              lessonCount: 0,          // TEMP: not using /api/lessons
              quizCount: quizzes.length,
            };
          } catch (e) {
            console.error("Per-course load failed for course", c.id, e);
            return {
              ...c,
              moduleCount: 0,
              lessonCount: 0,
              quizCount: 0,
            };
          }
        })
      );

      setCourses(withCounts);
    } catch (e) {
      console.error("Failed to load instructor dashboard", e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const handleDeleteCourse = async (courseId) => {
    if (!window.confirm("Are you sure you want to incinerate this course? This action is permanent.")) return;
    try {
      // but the backend requires it as a param for ownership check.
      await courseApi.delete(courseId, user.userId);
      load();
    } catch (e) {
      console.error("Failed to delete course", e);
      alert("Only the owner can delete this course.");
    }
  };

  const handleCreateCourse = () => {
    navigate("/instructor/create-course");
  };

  return (
    <div className="animate-in">
      <div style={{ marginBottom: '3rem' }}>
        <h1 style={{ fontSize: '3.5rem', marginBottom: '0.2rem' }}>Instructor Suite</h1>
        <p style={{ color: 'var(--text-muted)', fontSize: '1.1rem' }}>Manage your academy and inspire students.</p>
      </div>

      {loading && (
        <div className="glass-card" style={{ textAlign: 'center', padding: '3rem' }}>
          <div className="animate-pulse">Loading your curriculum...</div>
        </div>
      )}

      <div style={{ marginBottom: '4rem' }}>
        <h2 style={{ marginBottom: '2rem' }}>My Courses</h2>
        <div className="dashboard-grid">
          {courses.filter(c => c.instructorId === user?.userId).map((course) => (
            <div key={course.id} className="glass-card card-3d animate-in">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1.5rem' }}>
                <h3 style={{ margin: 0 }}>{course.title}</h3>
                <span className="badge badge-active">Owner</span>
              </div>
              <p style={{ color: 'var(--text-muted)', marginBottom: '2rem', height: '4.8em', overflow: 'hidden' }}>
                {course.description}
              </p>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '2.5rem' }}>
                <div className="glass-card" style={{ padding: '1rem', borderRadius: '16px', textAlign: 'center' }}>
                  <div style={{ fontSize: '1.5rem', fontWeight: 800, color: 'var(--primary)' }}>{course.moduleCount}</div>
                  <div style={{ fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--text-muted)' }}>Modules</div>
                </div>
                <div className="glass-card" style={{ padding: '1rem', borderRadius: '16px', textAlign: 'center' }}>
                  <div style={{ fontSize: '1.5rem', fontWeight: 800, color: 'var(--secondary)' }}>{course.quizCount}</div>
                  <div style={{ fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--text-muted)' }}>Quizzes</div>
                </div>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
                <div style={{ display: 'flex', gap: '0.8rem' }}>
                  <Link to={`/instructor/courses/${course.id}/modules`} className="premium-btn" style={{ flex: 1, justifyContent: 'center' }}>Manage Modules</Link>
                  <Link to={`/instructor/courses/${course.id}/quizzes`} className="glass-card" style={{ flex: 1, padding: '0.8rem', textAlign: 'center', borderRadius: '12px', fontSize: '0.85rem' }}>Quizzes</Link>
                  <button onClick={() => handleDeleteCourse(course.id)} className="glass-card" style={{ padding: '0.8rem', borderRadius: '12px', color: '#f87171' }}>🗑️</button>
                </div>
              </div>
            </div>
          ))}
          {courses.filter(c => c.instructorId === user?.userId).length === 0 && (
            <div className="glass-card" style={{ textAlign: 'center', padding: '3rem', gridColumn: '1/-1' }}>
              <p style={{ color: 'var(--text-muted)' }}>You haven't created any courses yet.</p>
            </div>
          )}
        </div>
      </div>

      <div>
        <h2 style={{ marginBottom: '2rem' }}>All Courses</h2>
        <div className="dashboard-grid">
          {courses.filter(c => c.instructorId !== user?.userId).map((course) => (
            <div key={course.id} className="glass-card card-3d animate-in">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1.5rem' }}>
                <div>
                  <h3 style={{ margin: 0 }}>{course.title}</h3>
                  <p style={{ fontSize: '0.75rem', color: 'var(--primary)', marginTop: '0.2rem' }}>By {course.instructorName}</p>
                </div>
                {user?.role === 'ADMIN' && (
                  <button onClick={() => handleDeleteCourse(course.id)} className="glass-card" style={{ padding: '0.8rem', borderRadius: '12px', color: '#f87171' }}>🗑️</button>
                )}
              </div>
              <p style={{ color: 'var(--text-muted)', marginBottom: '2rem', height: '4.8em', overflow: 'hidden' }}>
                {course.description}
              </p>
              <div style={{ display: 'flex', gap: '0.8rem' }}>
                <Link to={`/instructor/courses/${course.id}/lessons`} className="glass-card" style={{ flex: 1, padding: '0.8rem', textAlign: 'center', borderRadius: '12px' }}>View Lessons</Link>
                <Link to={`/instructor/courses/${course.id}/quizzes`} className="glass-card" style={{ flex: 1, padding: '0.8rem', textAlign: 'center', borderRadius: '12px' }}>View Quizzes</Link>
              </div>
            </div>
          ))}
        </div>
      </div>

      {courses.length === 0 && !loading && (
        <div className="glass-card" style={{ textAlign: 'center', padding: '5rem' }}>
          <h2 style={{ marginBottom: '1rem' }}>Your workspace is empty</h2>
          <p style={{ color: 'var(--text-muted)', marginBottom: '2rem' }}>Start your journey by creating your first masterpiece.</p>
          <button onClick={() => navigate("/instructor/create-course")} className="premium-btn">Launch First Course</button>
        </div>
      )}
    </div>
  );
}
