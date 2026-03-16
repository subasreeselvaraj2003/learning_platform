import { useEffect, useState } from "react";
import { useLocation, useParams } from "react-router-dom";
import lessonApi from "../../api/lessonApi";

function useQuery() {
  return new URLSearchParams(useLocation().search);
}

export default function LessonManage() {
  const { courseId } = useParams();
  const query = useQuery();
  const moduleId = query.get("module"); // optional
  const [lessons, setLessons] = useState([]);
  const [form, setForm] = useState({ title: "", content: "", videoUrl: "" });
  const [uploading, setUploading] = useState(false);
  const [previewVideo, setPreviewVideo] = useState(null); // For the preview modal

  const loadLessons = async () => {
    const data = await lessonApi.getByCourse(courseId);
    setLessons(
      moduleId
        ? data.filter((l) => l.moduleId === Number(moduleId))
        : data
    );
  };

  useEffect(() => {
    loadLessons();
  }, [courseId, moduleId]);

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleFileUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setUploading(true);
    try {
      const res = await lessonApi.uploadVideo(file);
      // backend returns the relative path /api/lessons/videos/{filename} or just filename
      // Our LessonController exposes /api/lessons/videos/{filename}
      const videoPath = res.data; // Assuming it's the filename or path
      setForm({ ...form, videoUrl: videoPath });
      alert("Video uploaded successfully!");
    } catch (err) {
      console.error("Upload failed", err);
      alert("Video upload failed. Check the file size and type.");
    } finally {
      setUploading(false);
    }
  };

  const handleCreate = async (e) => {
    e.preventDefault();
    await lessonApi.create({
      title: form.title,
      content: form.content,
      videoUrl: form.videoUrl,
      courseId: Number(courseId),
      moduleId: moduleId ? Number(moduleId) : null,
    });
    setForm({ title: "", content: "", videoUrl: "" });
    loadLessons();
  };
  const handleDeleteLesson = async (id) => {
    if (!window.confirm("Delete this lesson?")) return;
    try {
      await lessonApi.delete(id);
      loadLessons();
    } catch (e) {
      console.error("Failed to delete lesson", e);
    }
  };

  const getEmbedUrl = (url) => {
    if (!url) return null;
    if (url.includes("youtube.com/watch?v=")) {
      return url.replace("watch?v=", "embed/");
    }
    if (url.includes("youtu.be/")) {
      return url.replace("youtu.be/", "youtube.com/embed/");
    }
    return url;
  };

  return (
    <div className="animate-in">
      <div style={{ marginBottom: '3rem', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
        <div>
          <h1 style={{ fontSize: '3rem', marginBottom: '0.5rem' }}>Lesson Lab</h1>
          <p style={{ color: 'var(--text-muted)' }}>
            Course ID: {courseId} {moduleId && `• Module: ${moduleId}`}
          </p>
        </div>
        <button onClick={() => window.history.back()} className="glass-card" style={{ padding: '0.8rem 1.5rem', borderRadius: '12px', fontSize: '0.9rem' }}>
          ← Back
        </button>
      </div>

      <section className="glass-card" style={{ padding: '3rem', marginBottom: '4rem', borderRadius: '24px' }}>
        <h3 style={{ fontSize: '1.5rem', marginBottom: '2rem', display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <span>📝</span> Create New Lesson
        </h3>
        <form onSubmit={handleCreate} style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              <label className="premium-label">Lesson Title</label>
              <input
                className="premium-input"
                name="title"
                placeholder="e.g. Introduction to Garbage Collection"
                value={form.title}
                onChange={handleChange}
                required
              />
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              <label className="premium-label">Video (External URL or Upload)</label>
              <div style={{ display: 'flex', gap: '1rem' }}>
                <input
                  className="premium-input"
                  name="videoUrl"
                  placeholder="Paste URL or upload →"
                  value={form.videoUrl}
                  onChange={handleChange}
                  style={{ flex: 1 }}
                />
                <label className="premium-btn" style={{
                  padding: '0.8rem', cursor: 'pointer', borderRadius: '12px', background: 'var(--surface)',
                  border: '1px solid var(--border)', fontSize: '0.8rem', color: 'var(--text-main)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center', minWidth: '100px'
                }}>
                  {uploading ? "Uploading..." : "📁 Upload"}
                  <input type="file" accept="video/*" onChange={handleFileUpload} style={{ display: 'none' }} disabled={uploading} />
                </label>
              </div>
            </div>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            <label className="premium-label">Lesson Content / Notes</label>
            <textarea
              className="premium-input"
              name="content"
              placeholder="Provide detailed notes or resources for this lesson..."
              value={form.content}
              onChange={handleChange}
              rows="6"
              style={{ resize: 'none' }}
            />
          </div>
          <div style={{ gridColumn: 'span 2', textAlign: 'right', marginTop: '1rem' }}>
            <button type="submit" className="premium-btn" style={{ padding: '1rem 3rem' }}>
              Publish Lesson 🚀
            </button>
          </div>
        </form>
      </section>

      <section>
        <h3 style={{ fontSize: '1.5rem', marginBottom: '2rem' }}>Published Lessons</h3>
        <div className="dashboard-grid">
          {lessons.length === 0 ? (
            <div className="glass-card" style={{ gridColumn: 'span 3', textAlign: 'center', padding: '4rem', color: 'var(--text-muted)' }}>
              No lessons published yet. Start creating in the lab above!
            </div>
          ) : (
            lessons.map((l) => (
              <div key={l.id} className="glass-card card-3d" style={{ padding: '1.5rem' }}>
                <div style={{ display: 'flex', alignItems: 'flex-start', gap: '1rem', marginBottom: '1.5rem' }}>
                  <div
                    style={{ fontSize: '2rem', background: 'rgba(99, 102, 241, 0.1)', padding: '0.5rem', borderRadius: '12px', cursor: l.videoUrl ? 'pointer' : 'default' }}
                    onClick={() => l.videoUrl && setPreviewVideo(l.videoUrl)}
                  >
                    🎞️
                  </div>
                  <div style={{ flex: 1 }}>
                    <h4 style={{ margin: 0, fontSize: '1.2rem', marginBottom: '0.5rem' }}>{l.title}</h4>
                    {l.videoUrl && (
                      <button
                        onClick={() => setPreviewVideo(l.videoUrl)}
                        style={{ border: 'none', background: 'none', color: 'var(--primary)', fontSize: '0.75rem', fontWeight: 600, padding: 0, cursor: 'pointer' }}
                      >
                        ▶ Watch Preview
                      </button>
                    )}
                  </div>
                </div>
                <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '1.5rem', height: '3.2em', overflow: 'hidden' }}>
                  {l.content || "No additional notes provided."}
                </p>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderTop: '1px solid var(--border)', paddingTop: '1rem' }}>
                  <span style={{ fontSize: '0.75rem', color: 'var(--primary)', fontWeight: 700 }}>{l.videoUrl ? "VIDEO INCLUDED" : "TEXT ONLY"}</span>
                  <div style={{ display: 'flex', gap: '0.8rem', marginTop: 'auto' }}>
                    <button
                      onClick={() => handleDeleteLesson(l.id)}
                      className="premium-btn"
                      style={{
                        padding: '0.5rem 1.2rem',
                        fontSize: '0.8rem',
                        background: 'rgba(239, 68, 68, 0.1)',
                        color: '#f87171',
                        borderColor: 'rgba(239, 68, 68, 0.2)',
                        marginLeft: 'auto'
                      }}
                    >
                      Delete
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </section>

      {/* Video Preview Modal */}
      {previewVideo && (
        <div style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          background: 'rgba(0,0,0,0.85)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 2000,
          backdropFilter: 'blur(10px)'
        }}>
          <div className="glass-card" style={{ width: '80%', maxWidth: '1000px', position: 'relative', overflow: 'hidden' }}>
            <button
              onClick={() => setPreviewVideo(null)}
              style={{
                position: 'absolute',
                top: '1rem',
                right: '1rem',
                background: 'rgba(255,255,255,0.1)',
                border: 'none',
                color: 'white',
                width: '40px',
                height: '40px',
                borderRadius: '50%',
                cursor: 'pointer',
                fontSize: '1.5rem',
                zIndex: 10
              }}
            >
              ×
            </button>
            <div style={{ padding: '4rem 2rem 2rem' }}>
              <h3 style={{ marginBottom: '1.5rem' }}>Cinematic Preview</h3>
              <div style={{ position: 'relative', paddingBottom: '56.25%', height: 0, borderRadius: '16px', overflow: 'hidden', boxShadow: '0 25px 50px -12px rgba(0,0,0,0.5)', background: '#000' }}>
                {previewVideo.includes("youtube.com") || previewVideo.includes("youtu.be") ? (
                  <iframe
                    style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', border: 'none' }}
                    src={getEmbedUrl(previewVideo)}
                    title="Video Preview"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  ></iframe>
                ) : (
                  <video
                    controls
                    style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', background: '#000' }}
                    src={previewVideo.startsWith('http') ? previewVideo : `${import.meta.env.VITE_API_URL || 'http://localhost:8080'}/api/lessons/videos/${previewVideo.replace('/api/lessons/videos/', '')}`}
                  >
                    Your browser does not support the video tag.
                  </video>
                )}
              </div>
              <p style={{ marginTop: '2rem', color: 'var(--text-muted)', textAlign: 'center' }}>
                You can pause and review the frames as requested. Adjust your curriculum with confidence.
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
