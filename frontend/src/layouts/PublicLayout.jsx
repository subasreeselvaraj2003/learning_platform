import { Outlet, Link } from "react-router-dom";

export default function PublicLayout() {
  return (
    <div className="animate-in" style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh', background: 'var(--background)' }}>
      {/* Top Blinking Alert Banner */}
      <div style={{
        background: 'rgba(244, 63, 94, 0.1)',
        padding: '0.5rem 0',
        textAlign: 'center',
        borderBottom: '1px solid rgba(244, 63, 94, 0.2)',
        zIndex: 1001
      }}>
        <span className="animate-blink" style={{
          color: 'var(--accent)',
          fontWeight: 800,
          fontSize: '0.85rem',
          letterSpacing: '0.1em',
          textTransform: 'uppercase'
        }}>
          ⚡ TRY THE COURSE FOR FREE AND BECOME A PRO! — START YOUR JOURNEY TODAY ⚡
        </span>
      </div>

      <header className="nav-glass" style={{ padding: '1rem 4rem', zIndex: 1000, borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
        <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', textDecoration: 'none' }}>
          <div style={{
            width: '32px', height: '32px', borderRadius: '8px',
            background: 'linear-gradient(135deg, var(--primary), var(--secondary))',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: '1rem', fontWeight: 900, color: 'white',
            boxShadow: '0 0 15px var(--primary-glow)'
          }}>A</div>
          <span style={{ fontSize: '1.4rem', fontWeight: 900, letterSpacing: '-0.02em', background: 'none', WebkitTextFillColor: 'white' }}>Academy.3D</span>
        </Link>
        <nav style={{ display: 'flex', gap: '3rem', alignItems: 'center', position: 'relative', zIndex: 1100 }}>
          <Link to="/" className="nav-link info-tip info-tip-bottom" data-info="Navigate through our immersive course catalog." style={{ fontSize: '0.95rem', fontWeight: 700, color: 'var(--text-main)', pointerEvents: 'auto' }}>EXPLORE</Link>
          <Link to="/register" className="glass-card" style={{ padding: '0.6rem 1.5rem', borderRadius: '12px', fontSize: '0.9rem', fontWeight: 700, textTransform: 'uppercase', pointerEvents: 'auto' }}>SIGN UP</Link>
          <Link to="/login" className="premium-btn" style={{ padding: '0.6rem 1.8rem', fontSize: '0.9rem', pointerEvents: 'auto' }}>LOGIN</Link>
        </nav>
      </header>

      <main style={{ flex: 1, padding: '0 4rem', maxWidth: '1600px', margin: '0 auto', width: '100%' }}>
        <Outlet />
      </main>

      <footer style={{ borderTop: '1px solid var(--border)', background: 'rgba(0,0,0,0.4)', padding: '6rem 4rem' }}>
        <div style={{ maxWidth: '1400px', margin: '0 auto', display: 'grid', gridTemplateColumns: '1.2fr 0.8fr 0.8fr 1.2fr', gap: '4rem' }}>
          <div style={{ gridColumn: 'span 1' }}>
            <div style={{ fontSize: '1.5rem', fontWeight: 900, marginBottom: '1.5rem', color: 'white' }}>ACADEMY.3D</div>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', lineHeight: '1.8', marginBottom: '2rem' }}>
              The global leader in immersive engineering education. Empowering the next generation of architects since 2014.
            </p>
            <div style={{ display: 'flex', gap: '1.5rem', alignItems: 'center' }}>
              <div style={{ width: '40px', height: '40px', borderRadius: '10px', background: 'rgba(99, 102, 241, 0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.2rem' }}>🎓</div>
              <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Verified by World Eng. Board</div>
            </div>
          </div>

          <div>
            <h4 style={{ color: 'white', marginBottom: '1.5rem', fontSize: '1rem', letterSpacing: '0.1em' }}>PLATFORM</h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', fontSize: '0.9rem' }}>
              <Link to="/" className="nav-link info-tip" data-info="Explore 500+ modules on Java & Spring.">Curriculum</Link>
              <Link to="/" className="nav-link info-tip" data-info="Join 10k+ engineers at FAANG firms.">Success Stories</Link>
              <Link to="/" className="nav-link info-tip" data-info="Our mission and engineering philosophy.">About Us</Link>
              <Link to="/" className="nav-link info-tip" data-info="Get direct support from our technical team.">Contact</Link>
            </div>
          </div>

          <div>
            <h4 style={{ color: 'white', marginBottom: '1.5rem', fontSize: '1rem', letterSpacing: '0.1em' }}>LEGAL</h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', fontSize: '0.9rem' }}>
              <Link to="/" className="nav-link info-tip" data-info="E2E encrypted profiles. Privacy first.">Privacy Policy</Link>
              <Link to="/" className="nav-link info-tip" data-info="Professional engineering conduct guidelines.">Terms of Service</Link>
              <Link to="/" className="nav-link info-tip" data-info="Essential session-only cookies used.">Cookie Policy</Link>
            </div>
          </div>

          <div>
            <h4 style={{ color: 'white', marginBottom: '1.5rem', fontSize: '1rem', letterSpacing: '0.1em' }}>FOLLOW US</h4>
            <div className="glass-card card-3d" style={{ padding: '1.5rem', borderRadius: '20px', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                <img src="/socials_3d.png" alt="Follow Us" style={{ width: '100%', borderRadius: '12px' }} />
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', fontSize: '0.85rem' }}>
                <Link to="/" className="nav-link info-tip" data-info="ID: linkedin.com/company/academy3d" style={{ display: 'flex', justifyContent: 'space-between', color: '#0077b5', textDecoration: 'none' }}>
                  <span>LinkedIn</span>
                  <span style={{ opacity: 0.6, fontSize: '0.75rem' }}>@Academy3D</span>
                </Link>
                <Link to="/" className="nav-link info-tip" data-info="ID: @academy.3d_official" style={{ display: 'flex', justifyContent: 'space-between', color: '#e4405f', textDecoration: 'none' }}>
                  <span>Instagram</span>
                  <span style={{ opacity: 0.6, fontSize: '0.75rem' }}>@academy3d</span>
                </Link>
                <Link to="/" className="nav-link info-tip" data-info="ID: twitter.com/Academy3D_HQ" style={{ display: 'flex', justifyContent: 'space-between', color: '#1da1f2', textDecoration: 'none' }}>
                  <span>Twitter</span>
                  <span style={{ opacity: 0.6, fontSize: '0.75rem' }}>@Academy3D</span>
                </Link>
              </div>
            </div>
          </div>
        </div>

        <div style={{ marginTop: '6rem', paddingTop: '2rem', borderTop: '1px solid var(--border)', textAlign: 'center', color: 'var(--text-muted)', fontSize: '0.8rem' }}>
          © 2026 Academy.3D • All Rights Reserved • Built for the modern engineer.
        </div>
      </footer>
    </div>
  );
}
