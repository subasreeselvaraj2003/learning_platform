import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { getAuth } from "../../utils/auth";
import courseApi from "../../api/courseApi";

export default function CertificatePage() {
  const { courseId } = useParams();
  const auth = getAuth();
  const [course, setCourse] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    courseApi.getById(courseId)
      .then(res => setCourse(res.data))
      .finally(() => setLoading(false));
  }, [courseId]);

  if (loading) return (
    <div style={{ height: '80vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <div className="badge badge-active">Verifying Credentials...</div>
    </div>
  );

  return (
    <div className="animate-in" style={{ padding: '4rem 0', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
      <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
        <h1 style={{ fontSize: '3rem', marginBottom: '1rem' }}>Your Achievement</h1>
        <p style={{ color: 'var(--text-muted)' }}>This certificate is an official verification of your Java Engineering expertise.</p>
      </div>

      {/* Realistic 3D Certificate */}
      <div className="glass-card card-3d" style={{
        width: '100%',
        maxWidth: '1000px',
        aspectRatio: '1.618',
        padding: '4rem',
        borderRadius: '8px',
        border: '12px solid rgba(255, 255, 255, 0.05)',
        position: 'relative',
        background: 'rgba(15, 23, 42, 0.8)',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        textAlign: 'center'
      }}>
        {/* Decorative Borders */}
        <div style={{
          position: 'absolute',
          top: '20px', left: '20px', right: '20px', bottom: '20px',
          border: '1px solid var(--primary)',
          opacity: 0.3,
          pointerEvents: 'none'
        }}></div>

        <div style={{
          fontSize: '1rem',
          fontWeight: 800,
          letterSpacing: '0.4em',
          color: 'var(--primary)',
          marginBottom: '2rem',
          textTransform: 'uppercase'
        }}>
          Certificate of Completion
        </div>

        <div style={{ fontSize: '1.2rem', color: 'var(--text-muted)', marginBottom: '2rem' }}>
          This is to certify that
        </div>

        <div style={{
          fontSize: '3rem',
          fontFamily: 'serif',
          fontStyle: 'italic',
          color: '#fff',
          marginBottom: '1rem',
          borderBottom: '1px solid rgba(255,255,255,0.1)',
          paddingBottom: '0.5rem',
          minWidth: '400px'
        }}>
          {auth?.name || "Distinguished Student"}
        </div>

        <div style={{ fontSize: '1.1rem', color: 'var(--text-muted)', marginBottom: '2.5rem' }}>
          has successfully mastered
        </div>

        <div style={{
          fontSize: '3.5rem',
          fontWeight: 800,
          marginBottom: '3rem',
          background: 'linear-gradient(to right, #fff, var(--primary))',
          WebkitBackgroundClip: 'text',
          backgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          lineHeight: '1.2'
        }}>
          {course?.title || "Advanced Java Engineering"}
        </div>

        <div style={{ fontSize: '1.1rem', color: 'var(--text-muted)', maxWidth: '600px', lineHeight: '1.8' }}>
          Refining deep architectural patterns, JVM internals, and high-performance system design within the Academy.3D ecosystem.
        </div>

        {/* Footer of Certificate */}
        <div style={{ width: '100%', marginTop: '5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
          <div style={{ textAlign: 'left' }}>
            <div style={{ fontSize: '1.5rem', fontFamily: 'serif', fontStyle: 'italic', marginBottom: '0.5rem', color: 'white' }}>Academy.3D</div>
            <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.1em' }}>Verifiable Platform</div>
          </div>

          {/* Gold Badge */}
          <div style={{
            width: '100px',
            height: '100px',
            borderRadius: '50px',
            background: 'linear-gradient(135deg, #fbbf24, #f59e0b)',
            boxShadow: '0 0 30px rgba(245, 158, 11, 0.4)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            border: '4px double rgba(255,255,255,0.3)'
          }}>
            <div style={{ fontSize: '2.5rem' }}>💠</div>
          </div>

          <div style={{ textAlign: 'right' }}>
            <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginBottom: '0.5rem' }}>Certificate ID: AC-3D-{courseId}-{(Math.random() * 100000).toFixed(0)}</div>
            <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Date: {new Date().toLocaleDateString()}</div>
          </div>
        </div>
      </div>

      <div style={{ marginTop: '4rem', display: 'flex', gap: '2rem' }}>
        <button onClick={() => window.print()} className="premium-btn" style={{ padding: '1rem 3rem' }}>Download PDF</button>
        <Link to="/student" className="glass-card" style={{ padding: '1rem 3rem', borderRadius: '12px' }}>Back to Dashboard</Link>
      </div>
    </div>
  );
}
