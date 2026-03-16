import { Outlet, Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import ThemeToggle from "../components/common/ThemeToggle";
import NotificationBell from "../components/common/NotificationBell";
import NotificationToast from "../components/common/NotificationToast";

export default function AdminLayout() {
  const { logout } = useAuth();
  return (
    <div className="animate-in" style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh', background: 'var(--background)' }}>
      <header className="nav-glass" style={{ padding: '1rem 4rem', zIndex: 1000 }}>
        <Link to="/admin" style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', textDecoration: 'none' }}>
          <div style={{ 
            width: '32px', height: '32px', borderRadius: '8px', 
            background: 'linear-gradient(135deg, var(--accent), var(--secondary))',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: '1rem', fontWeight: 900, color: 'white'
          }}>A</div>
          <span style={{ fontSize: '1.2rem', fontWeight: 900, background: 'none', WebkitTextFillColor: 'white' }}>Academy.Admin</span>
        </Link>
        <nav style={{ display: 'flex', gap: '2.5rem', alignItems: 'center' }}>
          <Link to="/admin" className="nav-link" style={{ fontSize: '0.9rem', fontWeight: 600 }}>Overview</Link>
          <Link to="/admin/courses" className="nav-link" style={{ fontSize: '0.9rem', fontWeight: 600 }}>Courses</Link>
          <Link to="/admin/modules" className="nav-link" style={{ fontSize: '0.9rem', fontWeight: 600 }}>Modules</Link>
          <Link to="/admin/lessons" className="nav-link" style={{ fontSize: '0.9rem', fontWeight: 600 }}>Lessons</Link>
          <Link to="/admin/quizzes" className="nav-link" style={{ fontSize: '0.9rem', fontWeight: 600 }}>Quizzes</Link>
          <Link to="/admin/users" className="nav-link" style={{ fontSize: '0.9rem', fontWeight: 600 }}>Users</Link>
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
