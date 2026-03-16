import { useEffect, useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import lessonApi from "../../api/lessonApi";
import courseApi from "../../api/courseApi";
import moduleApi from "../../api/moduleApi";
import progressApi from "../../api/progressApi";

export default function LessonPlayer() {
  const { courseId, lessonId } = useParams();
  const navigate = useNavigate();
  const { userId } = useAuth();

  const [course, setCourse] = useState(null);
  const [modules, setModules] = useState([]);
  const [lessons, setLessons] = useState([]);
  const [currentLesson, setCurrentLesson] = useState(null);
  const [loading, setLoading] = useState(true);
  const [marked, setMarked] = useState(false);

  useEffect(() => {
    const loadContent = async () => {
      setLoading(true);
      try {
        const [courseRes, modulesRes, lessonsRes] = await Promise.all([
          courseApi.getById(courseId),
          moduleApi.getByCourse(courseId),
          lessonApi.getByCourse(courseId)
        ]);

        setCourse(courseRes.data);
        setModules(modulesRes.data || []);
        setLessons(lessonsRes || []);

        const current = lessonsRes.find(l => l.id === Number(lessonId));
        setCurrentLesson(current);
        setMarked(false); // reset marked status
      } catch (err) {
        console.error("Failed to load lesson content:", err);
      } finally {
        setLoading(false);
      }
    };
    loadContent();
  }, [courseId, lessonId]);

  const handleMarkComplete = async () => {
    if (!userId) return;
    try {
      await progressApi.markLessonComplete(userId, courseId, lessonId);
      setMarked(true);
      alert("Lesson marked as complete! Your progress has been updated.");
    } catch (err) {
      console.error("Failed to mark complete:", err);
      alert("Failed to update progress. Please try again.");
    }
  };

  if (loading) {
    return (
      <div style={{ height: '80vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <div className="badge badge-active" style={{ padding: '1.5rem 3rem', fontSize: '1.2rem' }}>
          Initializing Cinematic Stream...
        </div>
      </div>
    );
  }

  if (!currentLesson) {
    return (
      <div className="auth-container">
        <div className="glass-card" style={{ textAlign: 'center', padding: '4rem' }}>
          <h2>Lesson not found.</h2>
          <Link to={`/student/courses/${courseId}`} className="premium-btn" style={{ marginTop: '2rem' }}>Return to Course</Link>
        </div>
      </div>
    );
  }

  // Helper to get video ID from YouTube URL
  const getEmbedUrl = (url) => {
    if (!url) return null;
    if (url.includes('youtube.com/embed/')) return url;
    const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|\&v=)([^#\&\?]*).*/;
    const match = url.match(regExp);
    return (match && match[2].length === 11) ? `https://www.youtube.com/embed/${match[2]}` : url;
  };

  return (
    <div className="animate-in" style={{ display: 'grid', gridTemplateColumns: '1fr 350px', height: 'calc(100vh - 80px)', margin: '0 -2rem -2rem' }}>
      {/* Left: Video Area */}
      <div style={{ background: '#000', position: 'relative', display: 'flex', flexDirection: 'column' }}>
        <div style={{ flex: 1, position: 'relative', overflow: 'hidden' }}>
          {currentLesson.videoUrl ? (
            currentLesson.videoUrl.startsWith('http') ? (
              <iframe
                width="100%"
                height="100%"
                src={getEmbedUrl(currentLesson.videoUrl)}
                title={currentLesson.title}
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                style={{ border: 'none' }}
              ></iframe>
            ) : (
              <video
                controls
                width="100%"
                height="100%"
                style={{ background: '#000', objectFit: 'contain' }}
              >
                <source src={currentLesson.videoUrl.startsWith('http') ? currentLesson.videoUrl : `http://localhost:8080/api/lessons/videos/${currentLesson.videoUrl.replace('/api/lessons/videos/', '')}`} type="video/mp4" />
                Your browser does not support the video tag.
              </video>
            )
          ) : (
            <div style={{ height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'linear-gradient(45deg, #1e293b, #0f172a)' }}>
              <div style={{ textAlign: 'center' }}>
                <div style={{ fontSize: '5rem', marginBottom: '1rem' }}>🔖</div>
                <h3>Reading Assignment</h3>
                <p style={{ color: 'var(--text-muted)' }}>Focus on the deep-dive notes below.</p>
              </div>
            </div>
          )}
        </div>

        {/* Lesson Info Bar */}
        <div style={{ padding: '2rem 3rem', background: 'rgba(15, 23, 42, 0.95)', borderTop: '1px solid var(--border)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
            <h1 style={{ fontSize: '1.8rem', margin: 0, background: 'none', WebkitTextFillColor: 'white' }}>{currentLesson.title}</h1>
            <div style={{ display: 'flex', gap: '1rem' }}>
              <Link to={`/student/courses/${courseId}/discussion`} className="glass-card" style={{ padding: '0.6rem 1.2rem', borderRadius: '8px', textDecoration: 'none', fontSize: '0.9rem' }}>💬 Ask a Question</Link>
              <button className="glass-card" style={{ padding: '0.6rem 1.2rem', borderRadius: '8px' }}>Resources</button>
              <button
                className={marked ? "glass-card" : "premium-btn"}
                onClick={handleMarkComplete}
                disabled={marked}
                style={{ padding: '0.6rem 1.2rem', borderRadius: '8px' }}
              >
                {marked ? "✅ Completed" : "Mark Complete"}
              </button>
            </div>
          </div>
          <p style={{ color: 'var(--text-muted)', lineHeight: '1.6', maxWidth: '900px' }}>
            {currentLesson.content || "Deep-dive technical session. Ensure you have your IDE ready for follow-along segments."}
          </p>
        </div>
      </div>

      {/* Right: Navigation Sidebar */}
      <div style={{ background: 'rgba(15, 23, 42, 0.5)', backdropFilter: 'blur(20px)', borderLeft: '1px solid var(--border)', display: 'flex', flexDirection: 'column' }}>
        <div style={{ padding: '1.5rem', borderBottom: '1px solid var(--border)', background: 'rgba(255,255,255,0.02)' }}>
          <h3 style={{ fontSize: '1.1rem', marginBottom: '0.5rem' }}>Course Content</h3>
          <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
            {course?.title}
          </div>
        </div>

        <div style={{ flex: 1, overflowY: 'auto', padding: '1rem' }}>
          {modules.map((m, mIdx) => (
            <div key={m.id} style={{ marginBottom: '1.5rem' }}>
              <div style={{
                fontSize: '0.75rem',
                textTransform: 'uppercase',
                letterSpacing: '0.1em',
                color: 'var(--primary)',
                fontWeight: 800,
                marginBottom: '0.75rem',
                padding: '0 0.5rem'
              }}>
                Module {mIdx + 1}: {m.title}
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
                {lessons
                  .filter(l => l.moduleId === m.id)
                  .map((l, lIdx) => (
                    <Link
                      key={l.id}
                      to={`/student/courses/${courseId}/lessons/${l.id}`}
                      className={`glass-card ${l.id === Number(lessonId) ? 'active-lesson' : ''}`}
                      style={{
                        padding: '0.75rem 1rem',
                        borderRadius: '8px',
                        fontSize: '0.9rem',
                        display: 'flex',
                        gap: '0.75rem',
                        alignItems: 'center',
                        textDecoration: 'none',
                        borderLeft: l.id === Number(lessonId) ? '3px solid var(--primary)' : '1px solid transparent',
                        background: l.id === Number(lessonId) ? 'rgba(99, 102, 241, 0.1)' : 'transparent'
                      }}
                    >
                      <span style={{ opacity: 0.5 }}>{lIdx + 1}.</span>
                      <span style={{ flex: 1, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{l.title}</span>
                      {l.videoUrl && <span style={{ fontSize: '0.8rem' }}>📹</span>}
                    </Link>
                  ))}
              </div>
            </div>
          ))}
        </div>

        <div style={{ padding: '1.5rem', background: 'rgba(0,0,0,0.2)', borderTop: '1px solid var(--border)' }}>
          <Link to={`/student/courses/${courseId}/quiz`} className="premium-btn" style={{ width: '100%', justifyContent: 'center' }}>
            Take Final Quiz 🎯
          </Link>
        </div>
      </div>
    </div>
  );
}
