import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getAuth } from "../../utils/auth";
import studentApi from "../../api/studentApi";
import courseApi from "../../api/courseApi";

export default function CertificatesList() {
  const auth = getAuth();
  const studentId = auth?.userId;
  const [completedEnrollments, setCompletedEnrollments] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!studentId) return;
    
    studentApi.getMyEnrollments(studentId)
      .then(async (res) => {
        const myEnrollments = res.data || [];
        // Only show courses with 100% progress
        const completed = myEnrollments.filter(e => e.completionPercentage >= 100);
        
        // Fetch course details for these
        const detailed = await Promise.all(
          completed.map(async (e) => {
            const courseRes = await courseApi.getById(e.courseId);
            return {
              ...e,
              courseTitle: courseRes.data?.title || "Unknown Course",
              courseDescription: courseRes.data?.description || ""
            };
          })
        );
        setCompletedEnrollments(detailed);
      })
      .catch(err => console.error("Failed to load certificates", err))
      .finally(() => setLoading(false));
  }, [studentId]);

  if (loading) return (
    <div style={{ padding: '4rem', textAlign: 'center' }}>
      <div className="animate-pulse">Retrieving your achievements...</div>
    </div>
  );

  return (
    <div className="animate-in">
      <div style={{ marginBottom: '4rem' }}>
        <h1 style={{ fontSize: '3.5rem' }}>Your Certifications</h1>
        <p style={{ color: 'var(--text-muted)', fontSize: '1.1rem' }}>
          All successfully completed courses and their official credentials.
        </p>
      </div>

      <div className="dashboard-grid">
        {completedEnrollments.map((en) => (
          <div key={en.id} className="glass-card card-3d animate-in">
            <div style={{ fontSize: '2rem', marginBottom: '1.5rem' }}>🏆</div>
            <h3 style={{ marginBottom: '1rem' }}>{en.courseTitle}</h3>
            <p style={{ color: 'var(--text-muted)', marginBottom: '2rem', fontSize: '0.9rem' }}>
              Successfully completed on {new Date(en.enrolledAt).toLocaleDateString()}
            </p>
            
            <Link 
              to={`/student/courses/${en.courseId}/certificate`} 
              className="premium-btn"
              style={{ width: '100%', justifyContent: 'center', textDecoration: 'none' }}
            >
              View Certificate
            </Link>
          </div>
        ))}
      </div>

      {completedEnrollments.length === 0 && (
        <div className="glass-card" style={{ textAlign: 'center', padding: '6rem 2rem', borderRadius: '30px' }}>
          <div style={{ fontSize: '3rem', marginBottom: '2rem' }}>🎓</div>
          <h2 style={{ marginBottom: '1rem' }}>No Certificates Yet</h2>
          <p style={{ color: 'var(--text-muted)', maxWidth: '500px', margin: '0 auto 2.5rem' }}>
            Complete all lessons and quizzes in a course to unlock your official certification.
          </p>
          <Link to="/student" className="premium-btn" style={{ textDecoration: 'none' }}>
            Browse My Courses
          </Link>
        </div>
      )}
    </div>
  );
}
