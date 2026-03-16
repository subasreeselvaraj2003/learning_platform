import { useParams, Link, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import DiscussionWall from "../../components/common/DiscussionWall";

export default function DiscussionPage() {
  const { courseId } = useParams();
  const navigate = useNavigate();
  const user = useAuth(); // { token, userId, userName, role, loading }

  if (user.loading) return null;

  return (
    <div className="animate-in" style={{ maxWidth: '1000px', margin: '0 auto', padding: '2rem 0' }}>
      <div style={{ marginBottom: '3rem', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
        <div>
          <h1 style={{ fontSize: '3rem', marginBottom: '0.5rem' }}>Course Discussion</h1>
          <p style={{ color: 'var(--text-muted)' }}>Collaborative deep-dive and architectural Q&A for Course #{courseId}</p>
        </div>
        <button 
          onClick={() => navigate(-1)} 
          className="glass-card" 
          style={{ padding: '0.8rem 1.5rem', borderRadius: '12px', fontSize: '0.9rem', cursor: 'pointer', color: 'white' }}
        >
          ← Back
        </button>
      </div>

      <DiscussionWall courseId={courseId} user={user} />
    </div>
  );
}
