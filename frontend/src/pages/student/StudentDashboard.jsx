// src/pages/student/StudentDashboard.jsx
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getAuth } from "../../utils/auth";
import courseApi from "../../api/courseApi";
import lessonApi from "../../api/lessonApi";
import quizApi from "../../api/quizApi";
import enrollmentApi from "../../api/enrollmentApi";
import certificateApi from "../../api/certificateApi";
import studentApi from "../../api/studentApi";

import instructorApplicationApi from "../../api/instructorApplicationApi";

export default function StudentDashboard() {
  const auth = getAuth(); // { userId, role, token }
  const studentId = auth?.userId;

  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [showApplyModal, setShowApplyModal] = useState(false);
  const [bio, setBio] = useState("");
  const [applyLoading, setApplyLoading] = useState(false);

  const load = async () => {
    if (!studentId) return;
    setLoading(true);
    try {
      const [allCoursesRes, myEnrollmentsRes] = await Promise.all([
        courseApi.getAll(),
        studentApi.getMyEnrollments(studentId),
      ]);

      const allCourses = allCoursesRes.data || [];
      const myEnrollments = myEnrollmentsRes.data || [];

      const merged = allCourses.map((c) => {
        const enrollment = myEnrollments.find((e) => e.courseId === c.id);
        return {
          ...c,
          enrolled: !!enrollment,
          status: enrollment?.status || "NOT_ENROLLED",
          progress: enrollment?.completionPercentage || 0,
        };
      });

      setCourses(merged);
    } catch (err) {
      console.error("Failed to load dashboard data:", err);
      setMessage("Failed to load your learning dashboard. Please refresh.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, [studentId]);

  const handleApplyInstructor = async (e) => {
    e.preventDefault();
    setApplyLoading(true);
    try {
      await instructorApplicationApi.apply({ bio });
      setMessage("Your application has been submitted successfully and is pending admin approval.");
      setShowApplyModal(false);
      setBio("");
    } catch (err) {
      console.error("Application failed", err);
      setMessage(err.response?.data?.message || "Failed to submit application.");
    } finally {
      setApplyLoading(false);
    }
  };

  const handleEnroll = async (courseId) => {
    try {
      await enrollmentApi.enroll(studentId, courseId);
      setMessage("Successfully enrolled! Start your journey below.");
      load();
    } catch (err) {
      console.error("Enrollment failed", err);
      setMessage("Failed to enroll. Please try again.");
    }
  };

  const handleCertificate = async (courseId) => {
    try {
      const res = await certificateApi.get(studentId, courseId);
      if (res.data) {
        window.location.href = `/student/courses/${courseId}/certificate`;
      }
    } catch (err) {
      alert("Certificate not yet available. Complete all lessons and quizzes!");
    }
  };

  return (
    <div className="animate-in">
      <div style={{ marginBottom: '3rem', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
        <div>
          <h1 style={{ fontSize: '3.5rem' }}>Student Dashboard</h1>
          {auth && (
            <p style={{ color: 'var(--text-muted)', fontSize: '1.1rem' }}>
              Welcome back, <strong style={{ color: 'var(--primary)' }}>{auth.name}</strong> (Explorer #{auth.userId}). Ready to learn?
            </p>
          )}
        </div>
        <button
          onClick={() => setShowApplyModal(true)}
          className="premium-btn"
          style={{ background: 'linear-gradient(135deg, var(--secondary), var(--accent))', marginBottom: '0.5rem' }}
        >
          👨‍🏫 Become an Instructor
        </button>
      </div>

      {showApplyModal && (
        <div style={{
          position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
          background: 'rgba(0,0,0,0.8)', zIndex: 1000,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          backdropFilter: 'blur(8px)'
        }}>
          <div className="glass-card animate-in" style={{ maxWidth: '500px', width: '90%', padding: '3rem' }}>
            <h2 style={{ marginBottom: '1.5rem' }}>Instructor Application</h2>
            <p style={{ color: 'var(--text-muted)', marginBottom: '2rem' }}>
              Share your expertise with the world. Tell us a bit about your background and what you'd like to teach.
            </p>
            <form onSubmit={handleApplyInstructor}>
              <div style={{ marginBottom: '2rem' }}>
                <label className="premium-label">Your Bio / Experience</label>
                <textarea
                  className="premium-input"
                  style={{ minHeight: '150px', resize: 'vertical' }}
                  placeholder="Tell us about your professional background..."
                  value={bio}
                  onChange={(e) => setBio(e.target.value)}
                  required
                />
              </div>
              <div style={{ display: 'flex', gap: '1rem' }}>
                <button
                  type="button"
                  className="glass-card"
                  style={{ flex: 1, padding: '1rem' }}
                  onClick={() => setShowApplyModal(false)}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="premium-btn"
                  style={{ flex: 2 }}
                  disabled={applyLoading}
                >
                  {applyLoading ? "Submitting..." : "Submit Application"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {loading && (
        <div className="glass-card" style={{ textAlign: 'center', padding: '3rem' }}>
          <div className="animate-pulse">Loading your learning path...</div>
        </div>
      )}

      {message && (
        <div className="glass-card" style={{ borderLeft: '4px solid var(--accent)', marginBottom: '2rem', padding: '1rem 2rem' }}>
          <p style={{ color: 'var(--accent)' }}>{message}</p>
        </div>
      )}

      <div className="dashboard-grid">
        {courses.map((course) => (
          <div key={course.id} className="glass-card card-3d animate-in">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1.5rem' }}>
              <h3 style={{ margin: 0 }}>{course.title}</h3>
              <span className={`badge ${course.enrolled ? 'badge-active' : ''}`}>
                {course.enrolled ? course.status : "Available"}
              </span>
            </div>

            <p style={{ color: 'var(--text-muted)', marginBottom: '1.5rem', height: '4.8em', overflow: 'hidden' }}>
              {course.description}
            </p>

            <div style={{ display: 'flex', gap: '1rem', marginBottom: '1rem', fontSize: '0.9rem' }}>
              <span style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                📚 <strong>{course.lessonCount || 0}</strong> Lessons
              </span>
              <span style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                📝 {course.hasQuiz ? "Quiz Ready" : "No Quiz"}
              </span>
            </div>

            {course.enrolled && (
              <div style={{ marginBottom: '1.5rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem', marginBottom: '0.4rem', color: 'var(--text-muted)' }}>
                  <span>Course Progress</span>
                  <span>{Math.round(course.progress)}%</span>
                </div>
                <div style={{ height: '6px', background: 'rgba(255,255,255,0.1)', borderRadius: '3px', overflow: 'hidden' }}>
                  <div style={{
                    height: '100%',
                    width: `${course.progress}%`,
                    background: 'var(--primary)',
                    boxShadow: '0 0 10px var(--primary-glow)',
                    transition: 'width 1s ease-in-out'
                  }}></div>
                </div>
              </div>
            )}

            <div style={{ display: 'flex', gap: '1rem', alignItems: 'center', marginTop: 'auto' }}>
              {course.enrolled ? (
                <>
                  <Link
                    to={course.firstLessonId ? `/student/courses/${course.id}/lessons/${course.firstLessonId}` : `/student/courses/${course.id}`}
                    className={course.progress >= 100 ? "glass-card" : "premium-btn"}
                    style={{ flex: 1, textAlign: 'center', padding: '1rem', borderRadius: '12px', textDecoration: 'none' }}
                  >
                    {course.progress >= 100 ? "Review Course" : (course.progress > 0 ? "Continue" : "Start Learning")}
                  </Link>

                  {course.hasQuiz && (
                    <Link
                      to={`/student/courses/${course.id}/quiz`}
                      className={course.progress >= 100 ? "premium-btn" : "glass-card"}
                      style={{
                        padding: '1rem',
                        borderRadius: '12px',
                        textAlign: 'center',
                        textDecoration: 'none',
                        fontSize: '0.9rem',
                        minWidth: '100px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        border: course.progress >= 100 ? 'none' : '1px solid var(--primary)',
                        color: course.progress >= 100 ? 'white' : 'var(--primary)'
                      }}
                    >
                      {course.progress >= 100 ? "Retake Quiz" : "Assessments"}
                    </Link>
                  )}
                  <Link to={`/student/courses/${course.id}/discussion`} className="glass-card" style={{ padding: '0.8rem', borderRadius: '12px', textAlign: 'center' }}>
                    💬
                  </Link>
                  {course.progress >= 100 && (
                    <Link
                      to={`/student/courses/${course.id}/certificate`}
                      className="glass-card"
                      style={{
                        padding: '0.8rem',
                        borderRadius: '12px',
                        textDecoration: 'none',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        background: 'rgba(251, 191, 36, 0.1)', // Subtle Gold
                        border: '1px solid rgba(251, 191, 36, 0.3)',
                        boxShadow: '0 0 15px rgba(251, 191, 36, 0.2)'
                      }}
                      title="View Certificate"
                    >
                      🏆
                    </Link>
                  )}
                </>
              ) : (
                <button onClick={() => handleEnroll(course.id)} className="premium-btn" style={{ width: '100%' }}>
                  Enroll Now
                </button>
              )}
            </div>
          </div>
        ))}
      </div>

      {courses.length === 0 && !loading && (
        <div className="glass-card" style={{ textAlign: 'center', padding: '4rem' }}>
          <p>No courses available at the moment. Check back soon!</p>
        </div>
      )}
    </div>
  );
}
