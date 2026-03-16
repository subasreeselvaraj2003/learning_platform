// src/pages/student/CourseDetail.jsx
import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { getAuth } from "../../utils/auth";
import courseApi from "../../api/courseApi";
import moduleApi from "../../api/moduleApi";
import lessonApi from "../../api/lessonApi";
import quizApi from "../../api/quizApi";
import enrollmentApi from "../../api/enrollmentApi";
import studentApi from "../../api/studentApi";

export default function CourseDetail() {
  const { courseId } = useParams();

  const [course, setCourse] = useState(null);
  const [modules, setModules] = useState([]);
  const [lessons, setLessons] = useState([]);
  const [quiz, setQuiz] = useState(null);
  const [enrollment, setEnrollment] = useState(null);
  const [loading, setLoading] = useState(false);

  const auth = getAuth();
  const studentId = auth?.userId;

  const load = async () => {
    setLoading(true);
    try {
      const fetchData = [
        courseApi.getById(courseId),
        moduleApi.getByCourse(courseId),
        lessonApi.getByCourse(courseId),
        quizApi.getByCourse(courseId),
      ];

      if (studentId) {
        fetchData.push(studentApi.getMyEnrollments(studentId));
      }

      const results = await Promise.all(fetchData);

      setCourse(results[0].data);
      setModules(results[1].data || []);
      setLessons(results[2] || []);
      setQuiz(results[3].length > 0 ? results[3][0] : null);

      if (studentId && results[4]) {
        const myEnrollments = results[4].data || [];
        const found = myEnrollments.find(e => e.courseId === Number(courseId));
        setEnrollment(found);
      }
    } catch (e) {
      console.error("Failed to load course detail", e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [courseId]);

  if (loading && !course) {
    return <p>Loading...</p>;
  }

  if (!course) {
    return <p>Course not found.</p>;
  }

  return (
    <div className="animate-in" style={{ position: 'relative', minHeight: '100vh' }}>
      {/* Immersive Course Header */}
      <section style={{
        background: 'linear-gradient(rgba(15, 23, 42, 0.9), rgba(15, 23, 42, 0.95)), url(/java_3d_hero.png) center center / cover',
        padding: '5rem 0 8rem',
        margin: '0 -2rem',
        color: 'white'
      }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 2rem' }}>
          <div style={{ display: 'flex', gap: '0.5rem', fontSize: '0.85rem', color: 'var(--primary)', fontWeight: 600, marginBottom: '2rem' }}>
            <span>Development</span>  <span>Programming Languages</span>  <span>Java</span>
          </div>
          <h1 style={{ fontSize: '3.5rem', marginBottom: '1.5rem', maxWidth: '800px', background: 'none', WebkitTextFillColor: 'white' }}>{course.title}</h1>
          <p style={{ fontSize: '1.25rem', color: 'rgba(255,255,255,0.7)', maxWidth: '800px', marginBottom: '2rem', lineHeight: '1.6' }}>
            {course.description || "Master industry-grade Java engineering through deep-dive sessions, architectural blueprints, and high-performance coding standards."}
          </p>

          <div style={{ display: 'flex', gap: '2rem', alignItems: 'center', flexWrap: 'wrap' }}>
            <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
              <span style={{ color: '#fbbf24', fontWeight: 800 }}>Certified Course</span>
            </div>
            <div style={{ color: 'rgba(255,255,255,0.6)', fontSize: '0.9rem' }}>
              Instructor: <span style={{ color: 'var(--primary)', fontWeight: 600 }}>{course.instructorName || "Academy Expert"}</span>
            </div>
          </div>
        </div>
      </section>

      <div style={{
        maxWidth: '1200px',
        margin: '-4rem auto 0',
        padding: '0 2rem 8rem',
        display: 'grid',
        gridTemplateColumns: '1.4fr 1fr',
        gap: '4rem'
      }}>
        {/* Main Content Area */}
        <div>
          {/* Mastery Journey Process */}
          <section className="glass-card" style={{ padding: '3rem', marginBottom: '3rem', borderRadius: '16px', border: '1px solid var(--primary-glow)' }}>
            <h2 style={{ fontSize: '1.8rem', marginBottom: '2.5rem', background: 'none', WebkitTextFillColor: 'white' }}>Your Path to Mastery</h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
              <div style={{ display: 'flex', gap: '1.5rem' }}>
                <div style={{ width: '40px', height: '40px', borderRadius: '50%', background: 'var(--primary)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 800, flexShrink: 0 }}>1</div>
                <div>
                  <h4 style={{ margin: '0 0 0.5rem', fontSize: '1.1rem' }}>Instant Enrollment</h4>
                  <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>Unlock full access to the course curriculum, discussion forums, and interactive coding environments immediately upon joining.</p>
                </div>
              </div>
              <div style={{ display: 'flex', gap: '1.5rem' }}>
                <div style={{ width: '40px', height: '40px', borderRadius: '50%', background: 'var(--secondary)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 800, flexShrink: 0 }}>2</div>
                <div>
                  <h4 style={{ margin: '0 0 0.5rem', fontSize: '1.1rem' }}>Immersive Learning</h4>
                  <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>Progress through modules at your own pace. Each lesson is designed to build your engineering intuition with real-world architectural patterns.</p>
                </div>
              </div>
              <div style={{ display: 'flex', gap: '1.5rem' }}>
                <div style={{ width: '40px', height: '40px', borderRadius: '50%', background: 'var(--accent)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 800, flexShrink: 0 }}>3</div>
                <div>
                  <h4 style={{ margin: '0 0 0.5rem', fontSize: '1.1rem' }}>Professional Validation</h4>
                  <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>Complete all module quizzes to validate your understanding. Our assessments are rigorous and align with industry standard engineering requirements.</p>
                </div>
              </div>
              <div style={{ display: 'flex', gap: '1.5rem' }}>
                <div style={{ width: '40px', height: '40px', borderRadius: '50%', background: 'linear-gradient(135deg, var(--primary), var(--secondary))', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 800, flexShrink: 0 }}>4</div>
                <div>
                  <h4 style={{ margin: '0 0 0.5rem', fontSize: '1.1rem' }}>Secure Certification</h4>
                  <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>Once the journey is complete, claim your verifiable certificate of completion. A permanent record of your expertise in the field.</p>
                </div>
              </div>
            </div>
          </section>

          {/* Curriculum */}
          <section>
            <h2 style={{ fontSize: '1.8rem', marginBottom: '2rem' }}>Course Content</h2>
            <div style={{ color: 'var(--text-muted)', marginBottom: '1.5rem', fontSize: '0.9rem' }}>
              {modules.length} Modules • {lessons.length} Lessons • Unlimited Access
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {modules.length === 0 ? (
                <div className="glass-card" style={{ textAlign: 'center', padding: '2rem' }}>
                  Structuring curriculum...
                </div>
              ) : (
                modules.map((m, idx) => (
                  <div key={m.id} className="glass-card" style={{ padding: '2rem', borderRadius: '16px', marginBottom: '1.5rem' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1.5rem' }}>
                      <span style={{ fontSize: '0.8rem', fontWeight: 800, color: 'var(--primary)' }}>{String(idx + 1).padStart(2, '0')}</span>
                      <h4 style={{ margin: 0, fontSize: '1.2rem' }}>{m.title}</h4>
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', paddingLeft: '2rem' }}>
                      {lessons.filter(l => l.moduleId === m.id).length === 0 ? (
                        <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>No lessons in this module yet.</p>
                      ) : (
                        lessons.filter(l => l.moduleId === m.id).map((lesson, lIdx) => (
                          <Link
                            key={lesson.id}
                            to={`/student/courses/${courseId}/lessons/${lesson.id}`}
                            style={{
                              display: 'flex',
                              alignItems: 'center',
                              gap: '1rem',
                              padding: '1rem 1.5rem',
                              background: 'rgba(255,255,255,0.02)',
                              borderRadius: '12px',
                              textDecoration: 'none',
                              color: 'var(--text-main)',
                              fontSize: '0.95rem',
                              border: '1px solid rgba(255,255,255,0.05)',
                              transition: 'all 0.3s ease'
                            }}
                            className="lesson-link"
                          >
                            <span style={{ opacity: 0.5, fontSize: '0.8rem' }}>{lIdx + 1}.</span>
                            <span style={{ flex: 1 }}>{lesson.title}</span>
                            {lesson.videoUrl && <span title="Hands-on session">📹</span>}
                          </Link>
                        ))
                      )}
                    </div>
                  </div>
                ))
              )}
            </div>
          </section>
        </div>

        {/* Floating Checkout Sidebar */}
        <aside>
          <div className="glass-card card-3d" style={{ position: 'sticky', top: '100px', padding: '1.5rem', borderRadius: '24px' }}>
            <div style={{
              height: '240px',
              borderRadius: '16px',
              background: 'linear-gradient(225deg, #6366f1 0%, #a855f7 100%)',
              marginBottom: '2rem',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '6rem',
              boxShadow: 'inset 0 0 40px rgba(0,0,0,0.2)'
            }}>
              🚀
            </div>

            <div style={{ padding: '0 1rem 1rem' }}>
              <div style={{ marginBottom: '2rem' }}>
                <h3 style={{ fontSize: '1.4rem', marginBottom: '0.5rem', background: 'none', WebkitTextFillColor: 'white' }}>{lessons.length > 0 ? "Continue Journey" : "Get Started Today"}</h3>
                <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>Progress at your own pace with lifetime access.</p>
              </div>

              {enrollment ? (
                <Link
                  to={course.firstLessonId ? `/student/courses/${courseId}/lessons/${course.firstLessonId}` : `/student/courses/${courseId}/lessons/${lessons[0]?.id}`}
                  className="premium-btn"
                  style={{ width: '100%', justifyContent: 'center', padding: '1.2rem', fontSize: '1rem', marginBottom: '1.5rem', textDecoration: 'none' }}
                >
                  {enrollment.completionPercentage >= 100 ? "Review Course" : "Resume Learning"}
                </Link>
              ) : (
                <button
                  onClick={async () => {
                    try {
                      await enrollmentApi.enroll(studentId, courseId);
                      load();
                    } catch (err) {
                      alert("Failed to enroll. Please try again.");
                    }
                  }}
                  className="premium-btn"
                  style={{ width: '100%', justifyContent: 'center', padding: '1.2rem', fontSize: '1rem', marginBottom: '1.5rem', textDecoration: 'none', border: 'none' }}
                >
                  Enroll Now
                </button>
              )}

              <Link to={`/student/courses/${courseId}/discussion`} className="glass-card" style={{ width: '100%', display: 'flex', justifyContent: 'center', padding: '1rem', borderRadius: '12px', fontSize: '0.9rem', textDecoration: 'none', marginBottom: '1.5rem', border: '1px solid var(--primary)' }}>
                💬 Course Discussion
              </Link>

              <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', textAlign: 'center', padding: '0 1rem' }}>
                Verified Certification Included • Lifetime Content Access
              </div>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
