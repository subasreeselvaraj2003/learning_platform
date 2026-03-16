import { Outlet, Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import ThemeToggle from "../components/common/ThemeToggle";
import NotificationBell from "../components/common/NotificationBell";
import NotificationToast from "../components/common/NotificationToast";

export default function InstructorLayout() {
  const { logout } = useAuth();
  return (
    <div className="animate-in" style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh', background: 'var(--background)' }}>
      <header className="nav-glass" style={{ padding: '1rem 4rem', zIndex: 1000 }}>
        <Link to="/instructor" style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', textDecoration: 'none' }}>
          <div style={{ 
            width: '32px', height: '32px', borderRadius: '8px', 
            background: 'linear-gradient(135deg, var(--accent), var(--secondary))',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: '1rem', fontWeight: 900, color: 'white',
            boxShadow: '0 0 15px rgba(245, 158, 11, 0.3)'
          }}>I</div>
          <span style={{ fontSize: '1.2rem', fontWeight: 900, background: 'none', WebkitTextFillColor: 'white' }}>Academy.Studio</span>
        </Link>
        <nav style={{ display: 'flex', gap: '2.5rem', alignItems: 'center' }}>
          <Link to="/instructor" className="nav-link" style={{ fontSize: '0.9rem', fontWeight: 600 }}>My Faculty</Link>
          <Link to="/instructor/courses/new" className="premium-btn" style={{ padding: '0.5rem 1.2rem', fontSize: '0.85rem' }}>＋ Create Course</Link>
          <NotificationBell />
          <ThemeToggle />
          <div style={{ width: '1px', height: '20px', background: 'var(--border)', margin: '0 0.5rem' }}></div>
          <button onClick={logout} className="glass-card" style={{ padding: '0.5rem 1.2rem', borderRadius: '10px', fontSize: '0.85rem' }}>Logout</button>
        </nav>
      </header>
      <main style={{ flex: 1, padding: '2rem 4rem', maxWidth: '1600px', margin: '0 auto', width: '100%' }}>
        <Outlet />
      </main>
      <NotificationToast />
    </div>
  );
}
