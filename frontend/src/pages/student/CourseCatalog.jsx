import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import courseApi from "../../api/courseApi";
import moduleApi from "../../api/moduleApi";

export default function CourseCatalog() {
  const [courses, setCourses] = useState([]);
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [expandedCard, setExpandedCard] = useState(null);

  useEffect(() => {
    const loadData = async () => {
      try {
        const [courseRes, statsRes] = await Promise.all([
          courseApi.getAll(),
          courseApi.getPlatformStats()
        ]);

        const baseCourses = courseRes.data || [];
        setStats(statsRes.data);

        // Fetch modules for each course to show real-time depth
        const coursesWithModules = await Promise.all(
          baseCourses.map(async (course) => {
            try {
              const moduleRes = await moduleApi.getByCourse(course.id);
              return { ...course, modules: moduleRes.data || [] };
            } catch (e) {
              return { ...course, modules: [] };
            }
          })
        );

        setCourses(coursesWithModules);
      } catch (err) {
        console.error("Failed to fetch courses:", err);
      } finally {
        setLoading(false);
      }
    };
    loadData();
  }, []);

  return (
    <div className="animate-in" style={{ position: 'relative' }}>
      <div className="hero-glow"></div>

      {/* Hero Section */}
      <section style={{ padding: '6rem 0', display: 'flex', alignItems: 'center', gap: '4rem' }}>
        <div style={{ flex: 1 }}>
          <div style={{ display: 'flex', gap: '1rem', marginBottom: '1.5rem' }}>
            <span className="badge badge-active animate-blink">Try the free course and become a pro!</span>
            <span className="badge" style={{ borderColor: 'var(--primary)' }}>#1 Ranked Java Academy</span>
          </div>
          <h1 className="hero-title" style={{ fontSize: '5rem' }}>Master Java<br />Engineering</h1>
          <p style={{ color: 'var(--text-muted)', fontSize: '1.35rem', marginBottom: '2.5rem', lineHeight: '1.8' }}>
            For over <strong>10+ years</strong>, we've empowered 500,000+ engineers to master the world's most robust ecosystem.
            Java is the backbone of enterprise software. Go beyond syntax—master architecture, JVM internals, and Spring Cloud.
          </p>
          <div style={{ display: 'flex', gap: '1.5rem', position: 'relative', zIndex: 100 }}>
            <Link to="/register" className="premium-btn" style={{ padding: '1.2rem 3rem', fontSize: '1.1rem', pointerEvents: 'auto' }}>
              Start Free Trial ⚡
            </Link>
            <Link to="/login" className="glass-card" style={{ padding: '1.2rem 2.5rem', borderRadius: '12px', fontWeight: 600, display: 'flex', alignItems: 'center', pointerEvents: 'auto' }}>
              Member Portal
            </Link>
          </div>
        </div>
        <div className="glass-card card-3d" style={{ flex: 0.9, padding: '0.5rem', borderRadius: '40px', background: 'rgba(255,255,255,0.03)' }}>
          <div style={{
            height: '450px',
            borderRadius: '35px',
            overflow: 'hidden',
            boxShadow: '0 20px 40px rgba(0,0,0,0.4)',
            background: 'url(/java_3d_hero.png) center center / cover no-repeat'
          }}>
          </div>
        </div>
      </section>

      {/* Interactive Curriculum Roadmap Slider */}
      <section style={{ marginBottom: '10rem' }}>
        <div style={{ marginBottom: '4rem' }}>
          <h2 style={{ fontSize: '3.5rem', marginBottom: '1rem' }}>Curriculum Roadmap</h2>
          <p style={{ color: 'var(--text-muted)', fontSize: '1.2rem' }}>Slide through milestones and touch to reveal real-time module details.</p>
        </div>

        {loading ? (
          <div style={{ textAlign: 'center', padding: '10rem 0' }}>
            <div className="badge badge-active">Synchronizing Real-Time Curriculum...</div>
          </div>
        ) : (
          <div className="roadmap-container">
            {courses.map((course, index) => (
              <div
                key={course.id}
                className={`roadmap-card glass-card card-3d ${expandedCard === course.id ? 'expanded' : ''}`}
                onClick={() => setExpandedCard(expandedCard === course.id ? null : course.id)}
                style={{ padding: '3rem' }}
              >
                <div className="roadmap-line"></div>
                <div className="milestone-dot"></div>

                <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
                  <div style={{ fontSize: '0.8rem', color: 'var(--primary)', fontWeight: 800, letterSpacing: '0.2em', marginBottom: '1rem' }}>
                    MILESTONE {index + 1}
                  </div>
                  <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem', color: 'white' }}>{course.title}</h3>
                  <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)', lineHeight: '1.6' }}>
                    {course.description.substring(0, 120)}...
                  </p>

                  <div className="module-reveal">
                    <div style={{ height: '1px', background: 'rgba(255,255,255,0.1)', margin: '2rem 0' }}></div>
                    <h4 style={{ fontSize: '0.9rem', color: 'white', marginBottom: '1.5rem', textTransform: 'uppercase', letterSpacing: '0.1em' }}>
                      Real-Time Modules ({course.modules.length})
                    </h4>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                      {course.modules.slice(0, 4).map((mod) => (
                        <div key={mod.id} style={{ fontSize: '0.85rem', color: 'rgba(255,255,255,0.7)', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                          <span style={{ color: 'var(--primary)' }}>▹</span> {mod.title}
                        </div>
                      ))}
                      {course.modules.length > 4 && (
                        <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', fontStyle: 'italic' }}>
                          + {course.modules.length - 4} more modules
                        </div>
                      )}
                    </div>
                    <div style={{ marginTop: '3rem' }}>
                      <Link to={`/courses/${course.id}`} className="premium-btn" style={{ fontSize: '0.8rem', padding: '0.8rem 2rem' }}>
                        EXPLORE FULL CURRICULUM
                      </Link>
                    </div>
                  </div>
                </div>

                {!expandedCard && (
                  <div style={{ position: 'absolute', bottom: '2rem', left: '50%', transform: 'translateX(-50%)', opacity: 0.5, fontSize: '0.7rem', fontWeight: 600, letterSpacing: '0.1em' }}>
                    TAP TO EXPAND
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </section>

      {/* 3D Mastery Journey - Step-by-Step Sliding Pages */}
      <section style={{ marginBottom: '10rem' }}>
        <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
          <h2 style={{ fontSize: '3.5rem', marginBottom: '1rem' }}>The Academy Journey</h2>
          <p style={{ color: 'var(--text-muted)', fontSize: '1.2rem' }}>Master industry-grade engineering in three definitive steps.</p>
        </div>

        <div className="process-slider">
          {/* Step 1: Enroll */}
          <div className="process-page glass-card">
            <div className="step-number">01</div>
            <div className="process-content">
              <div className="badge badge-active" style={{ marginBottom: '1.5rem' }}>PHASE ONE: SELECTION</div>
              <h3 style={{ fontSize: '2.5rem', marginBottom: '1.5rem', color: 'white' }}>Choose Your Specialisation</h3>
              <p style={{ fontSize: '1.2rem', color: 'var(--text-muted)', lineHeight: '1.8', marginBottom: '2rem' }}>
                Browse our elite curriculum of {stats?.totalCourses || 'dynamic'} engineering tracks.
                Whether it's JVM Architecture or Cloud-Native Microservices, pick the path that aligns with your career goals.
                Join {stats?.totalStudents?.toLocaleString() || 'thousands of'} engineers already securing their future.
              </p>
              <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                <div style={{ width: '40px', height: '2px', background: 'var(--primary)' }}></div>
                <span style={{ fontWeight: 700, fontSize: '0.9rem', color: 'var(--primary)' }}>SECURE YOUR SPOT TODAY</span>
              </div>
            </div>
            <div className="process-visual">
              <img src="/enroll_step_3d.png" alt="Enrollment 3D" />
            </div>
          </div>

          {/* Step 2: Learn */}
          <div className="process-page glass-card">
            <div className="step-number">02</div>
            <div className="process-content">
              <div className="badge" style={{ marginBottom: '1.5rem', borderColor: 'var(--secondary)', color: 'var(--secondary)' }}>PHASE TWO: MASTERY</div>
              <h3 style={{ fontSize: '2.5rem', marginBottom: '1.5rem', color: 'white' }}>Deep-Dive Learning</h3>
              <p style={{ fontSize: '1.2rem', color: 'var(--text-muted)', lineHeight: '1.8', marginBottom: '2rem' }}>
                Go beyond surface-level tutorials. Our real-time modules contain over {(stats?.totalCourses * 12) || 48}+ deep-dive engineering units.
                Engage in architectural blueprints, performance profiling, and enterprise-grade coding standards.
              </p>
              <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                <div style={{ width: '40px', height: '2px', background: 'var(--secondary)' }}></div>
                <span style={{ fontWeight: 700, fontSize: '0.9rem', color: 'var(--secondary)' }}>100% HANDS-ON CURRICULUM</span>
              </div>
            </div>
            <div className="process-visual">
              <img src="/learn_step_3d.png" alt="Learning 3D" />
            </div>
          </div>

          {/* Step 3: Certify */}
          <div className="process-page glass-card">
            <div className="step-number">03</div>
            <div className="process-content">
              <div className="badge" style={{ marginBottom: '1.5rem', borderColor: 'var(--accent)', color: 'var(--accent)' }}>PHASE THREE: VALIDATION</div>
              <h3 style={{ fontSize: '2.5rem', marginBottom: '1.5rem', color: 'white' }}>Industry-Global Certification</h3>
              <p style={{ fontSize: '1.2rem', color: 'var(--text-muted)', lineHeight: '1.8', marginBottom: '2rem' }}>
                Validate your expertise with our Global Engineering Board verified certificates.
                With {stats?.totalEnrollments?.toLocaleString() || 'countless'} successful career transitions verified
                on-platform, your achievement carries real-world weight at top tech firms.
              </p>
              <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                <div style={{ width: '40px', height: '2px', background: 'var(--accent)' }}></div>
                <span style={{ fontWeight: 700, fontSize: '0.9rem', color: 'var(--accent)' }}>GLOBALLY RECOGNISED CREDENTIALS</span>
              </div>
            </div>
            <div className="process-visual">
              <img src="/certify_step_3d.png" alt="Certification 3D" />
            </div>
          </div>
        </div>

        <div className="process-dots">
          <div className="process-dot active"></div>
          <div className="process-dot"></div>
          <div className="process-dot"></div>
        </div>
      </section>

      {/* Student Success Stories */}
      <section style={{ marginBottom: '10rem' }}>
        <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
          <h2 style={{ fontSize: '3.5rem', marginBottom: '1rem' }}>Success Stories</h2>
          <p style={{ color: 'var(--text-muted)', fontSize: '1.2rem' }}>Join 500,000+ engineers who transformed their careers with Academy.3D</p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))', gap: '2.5rem' }}>
          <div className="glass-card card-3d" style={{ padding: '2.5rem', borderRadius: '24px', border: '1px solid rgba(99, 102, 241, 0.2)' }}>
            <div style={{ display: 'flex', gap: '1.5rem', alignItems: 'center', marginBottom: '2rem' }}>
              <img src="/avatar1.png" alt="Arjun S." style={{ width: '70px', height: '70px', borderRadius: '50%', background: 'var(--primary-glow)' }} />
              <div>
                <h4 style={{ margin: 0, fontSize: '1.25rem' }}>Arjun s.</h4>
                <p style={{ margin: 0, color: 'var(--primary)', fontWeight: 600, fontSize: '0.9rem' }}>SDE-2 @ Google</p>
              </div>
            </div>
            <p style={{ fontStyle: 'italic', lineHeight: '1.8', color: 'rgba(255,255,255,0.8)' }}>
              "The depth of Java internals taught here is unmatched. I transitioned from a local firm to Google after mastering the JVM optimization techniques from this platform. Truly life-changing."
            </p>
          </div>

          <div className="glass-card card-3d" style={{ padding: '2.5rem', borderRadius: '24px', border: '1px solid rgba(168, 85, 247, 0.2)' }}>
            <div style={{ display: 'flex', gap: '1.5rem', alignItems: 'center', marginBottom: '2rem' }}>
              <img src="/avatar2.png" alt="Sarah T." style={{ width: '70px', height: '70px', borderRadius: '50%', background: 'var(--secondary-glow)' }} />
              <div>
                <h4 style={{ margin: 0, fontSize: '1.25rem' }}>Sarah Thompson</h4>
                <p style={{ margin: 0, color: 'var(--secondary)', fontWeight: 600, fontSize: '0.9rem' }}>Cloud Architect @ AWS</p>
              </div>
            </div>
            <p style={{ fontStyle: 'italic', lineHeight: '1.8', color: 'rgba(255,255,255,0.8)' }}>
              "Academy.3D gave me the confidence to handle massive-scale Spring Cloud architectures. Within 3 months of finishing the Microservices track, I landed my dream role at Amazon."
            </p>
          </div>

          <div className="glass-card card-3d" style={{ padding: '2.5rem', borderRadius: '24px', border: '1px solid rgba(236, 72, 153, 0.2)' }}>
            <div style={{ display: 'flex', gap: '1.5rem', alignItems: 'center', marginBottom: '2rem' }}>
              <img src="/avatar3.png" alt="David C." style={{ width: '70px', height: '70px', borderRadius: '50%', background: 'var(--accent-glow)' }} />
              <div>
                <h4 style={{ margin: 0, fontSize: '1.25rem' }}>David Chen</h4>
                <p style={{ margin: 0, color: 'var(--accent)', fontWeight: 600, fontSize: '0.9rem' }}>Senior Engineer @ Netflix</p>
              </div>
            </div>
            <p style={{ fontStyle: 'italic', lineHeight: '1.8', color: 'rgba(255,255,255,0.8)' }}>
              "If you want to move beyond syntax and really understand high-performance engineering, this is the place. The concurrency modules were exactly what I needed for my Netflix interview."
            </p>
          </div>
        </div>
      </section>

      {/* Instructor CTA Box */}
      <section style={{ marginBottom: '10rem' }}>
        <div className="premium-box" style={{
          background: 'linear-gradient(135deg, rgba(99, 102, 241, 0.1), rgba(168, 85, 247, 0.1))',
          textAlign: 'center',
          padding: '4rem',
          border: '1px solid var(--primary-glow)',
          boxShadow: '0 30px 60px rgba(0,0,0,0.5)'
        }}>
          <div style={{ fontSize: '3rem', marginBottom: '1.5rem' }}>👨‍🏫</div>
          <h2 style={{ fontSize: '3rem', marginBottom: '1rem', background: 'linear-gradient(to right, #fff, var(--primary))', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
            Inspire the Next Generation
          </h2>
          <p style={{ fontSize: '1.25rem', color: 'rgba(255,255,255,0.8)', marginBottom: '2.5rem', maxWidth: '800px', margin: '0 auto 2.5rem' }}>
            Ready to share your expertise? Join our elite faculty.
            Simply <strong>register as a student</strong>, then head to your dashboard to submit your instructor application!
          </p>
          <div style={{ display: 'flex', gap: '1.5rem', justifyContent: 'center' }}>
            <Link to="/register" className="premium-btn" style={{ padding: '1rem 3rem' }}>
              JOIN AS STUDENT FIRST ⚡
            </Link>
            <Link to="/login" className="glass-card" style={{ padding: '1rem 2.5rem', borderRadius: '12px', fontWeight: 600 }}>
              ALREADY A MEMBER? APPLY NOW
            </Link>
          </div>
        </div>
      </section>

      {/* Why Java & Advantage */}
      <section style={{ display: 'grid', gridTemplateColumns: '1.2fr 1fr', gap: '6rem', marginBottom: '10rem', alignItems: 'center' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '4rem' }}>
          <div className="premium-box card-3d">
            <h2 style={{ fontSize: '3.5rem', marginBottom: '2rem' }}>Why Java in 2026?</h2>
            <p style={{ color: 'var(--text-muted)', marginBottom: '2rem', lineHeight: '2', fontSize: '1.1rem' }}>
              Despite the rise of niche languages, Java remains the foundation of the modern internet. It's the backbone of enterprise software, cloud infrastructure, and massive-scale backends where reliability isn't optional.
            </p>
            <ul className="feature-list">
              <li className="feature-item">Cloud-Native Microservices</li>
              <li className="feature-item">Enterprise Security Standards</li>
              <li className="feature-item">Massive Open Source Libraries</li>
              <li className="feature-item">Robust Memory Management</li>
            </ul>
          </div>
          <div className="glass-card card-3d" style={{ padding: '0.5rem', borderRadius: '24px' }}>
            <img src="/code_visual_3d.png" alt="Engineering Aesthetics" style={{ width: '100%', borderRadius: '20px', display: 'block' }} />
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '3rem' }}>
          <div>
            <h3 style={{ color: 'var(--primary)', marginBottom: '1rem', letterSpacing: '0.2em' }}>THE LEARNING ADVANTAGE</h3>
            <h2 style={{ fontSize: '2.5rem', marginBottom: '1.5rem' }}>What You'll Achieve</h2>
            <p style={{ color: 'var(--text-muted)', marginBottom: '2rem' }}>Our platform bridges the gap between "knowing syntax" and "architecting systems" that scale to millions.</p>
            <div className="glass-card card-3d" style={{ padding: '3rem', borderLeft: '4px solid var(--primary)', borderRadius: '16px' }}>
              <p style={{ fontSize: '1.2rem', fontWeight: 600, fontStyle: 'italic', lineHeight: '1.6' }}>"The difference between coding and engineering is the JVM. We build your mental model from the ground up."</p>
              <p style={{ marginTop: '2rem', color: 'var(--primary)', fontWeight: 800 }}>— Lead Architecture Mentor</p>
            </div>
          </div>
          <div style={{ textAlign: 'center' }}>
            <img src="/architect_shield_3d.png" alt="Engineering Excellence" style={{ width: '80%', margin: '0 auto', filter: 'drop-shadow(0 20px 40px rgba(99, 102, 241, 0.3))' }} />
          </div>
        </div>
      </section>
    </div>
  );
}
