import React, { useEffect, useState } from "react";
import axios from "axios";

function Home() {
  const [stats, setStats] = useState({ total: 0, courses: 0 });

  useEffect(() => {
    axios.get("http://localhost:5000/api/students")
      .then(res => {
        const data = res.data;
        const uniqueCourses = new Set(data.map(s => s.course)).size;
        setStats({ total: data.length, courses: uniqueCourses });
      })
      .catch(() => {});
  }, []);

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Merriweather:wght@300;400;700;900&family=Source+Sans+3:wght@300;400;600;700&display=swap');
        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
        .home { font-family: 'Source Sans 3', sans-serif; color: #1a1a2e; background: #f5f7fa; min-height: 100vh; }

        .hero { background: linear-gradient(135deg, #0a2463 0%, #1a3a7a 50%, #0d3b8c 100%); padding: 80px 40px 90px; position: relative; overflow: hidden; }
        .hero::before { content: ''; position: absolute; top: -80px; right: -80px; width: 500px; height: 500px; background: radial-gradient(circle, rgba(232,200,74,0.10) 0%, transparent 65%); border-radius: 50%; pointer-events: none; }
        .hero::after { content: ''; position: absolute; bottom: 0; left: 0; right: 0; height: 1px; background: linear-gradient(90deg, transparent, rgba(232,200,74,0.35), transparent); }

        .hero-inner { max-width: 1100px; margin: 0 auto; display: grid; grid-template-columns: 1fr 1fr; gap: 60px; align-items: center; }

        .hero-eyebrow { display: inline-flex; align-items: center; gap: 8px; background: rgba(232,200,74,0.12); border: 1px solid rgba(232,200,74,0.28); border-radius: 3px; padding: 5px 14px; font-size: 11px; font-weight: 700; letter-spacing: 2px; text-transform: uppercase; color: #e8c84a; margin-bottom: 20px; }

        .hero-title { font-family: 'Merriweather', serif; font-size: clamp(26px, 3.5vw, 44px); color: #fff; line-height: 1.3; margin-bottom: 20px; font-weight: 900; }
        .hero-title span { color: #e8c84a; }

        .hero-desc { font-size: 15px; color: rgba(255,255,255,0.62); line-height: 1.75; margin-bottom: 36px; font-weight: 300; }

        .hero-actions { display: flex; gap: 12px; flex-wrap: wrap; }

        .btn-primary { display: inline-block; background: #e8c84a; color: #0a2463; text-decoration: none; padding: 13px 28px; border-radius: 4px; font-size: 14px; font-weight: 700; letter-spacing: 0.4px; transition: all 0.2s; box-shadow: 0 4px 16px rgba(232,200,74,0.28); }
        .btn-primary:hover { background: #d4a017; transform: translateY(-2px); box-shadow: 0 8px 24px rgba(232,200,74,0.32); }

        .btn-outline { display: inline-block; background: transparent; color: rgba(255,255,255,0.8); text-decoration: none; padding: 13px 28px; border-radius: 4px; font-size: 14px; font-weight: 600; border: 1px solid rgba(255,255,255,0.28); transition: all 0.2s; }
        .btn-outline:hover { background: rgba(255,255,255,0.07); border-color: rgba(255,255,255,0.5); }

        .hero-stats { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; }
        .stat-card { background: rgba(255,255,255,0.06); border: 1px solid rgba(255,255,255,0.1); border-radius: 8px; padding: 28px 24px; animation: fadeUp 0.5s ease both; transition: background 0.2s; }
        .stat-card:hover { background: rgba(255,255,255,0.10); }
        .stat-card:nth-child(2) { animation-delay: 0.1s; }
        .stat-card:nth-child(3) { animation-delay: 0.2s; }
        .stat-card:nth-child(4) { animation-delay: 0.3s; }
        @keyframes fadeUp { from { opacity: 0; transform: translateY(14px); } to { opacity: 1; transform: translateY(0); } }
        .stat-number { font-family: 'Merriweather', serif; font-size: 38px; font-weight: 900; color: #e8c84a; line-height: 1; margin-bottom: 6px; }
        .stat-label { font-size: 12px; color: rgba(255,255,255,0.5); font-weight: 600; letter-spacing: 1px; text-transform: uppercase; }

        .features { background: #fff; border-bottom: 1px solid #e8ecf0; padding: 48px 40px; }
        .features-inner { max-width: 1100px; margin: 0 auto; display: grid; grid-template-columns: repeat(3, 1fr); gap: 40px; }
        .feature-item { display: flex; align-items: flex-start; gap: 16px; }
        .feature-icon { width: 44px; height: 44px; background: #eef2ff; border-radius: 8px; display: flex; align-items: center; justify-content: center; font-size: 20px; flex-shrink: 0; border: 1px solid #dde4ff; }
        .feature-title { font-size: 15px; font-weight: 700; color: #0a2463; margin-bottom: 4px; }
        .feature-desc { font-size: 13px; color: #6b7280; line-height: 1.55; font-weight: 300; }

        .main-content { max-width: 1100px; margin: 60px auto; padding: 0 40px; display: grid; grid-template-columns: 2fr 1fr; gap: 40px; align-items: start; }
        .section-label { font-size: 11px; font-weight: 700; letter-spacing: 2px; text-transform: uppercase; color: #0a2463; opacity: 0.55; margin-bottom: 8px; }
        .section-title { font-family: 'Merriweather', serif; font-size: 26px; color: #0a2463; font-weight: 700; margin-bottom: 16px; line-height: 1.35; }
        .section-body { font-size: 15px; color: #4b5563; line-height: 1.75; font-weight: 300; margin-bottom: 16px; }

        .sidebar-card { background: #fff; border: 1px solid #e8ecf0; border-radius: 8px; overflow: hidden; box-shadow: 0 2px 12px rgba(10,36,99,0.06); }
        .sidebar-header { background: #0a2463; padding: 18px 24px; }
        .sidebar-header h3 { font-family: 'Merriweather', serif; font-size: 15px; color: #fff; font-weight: 700; }
        .sidebar-body { padding: 8px 24px 16px; }
        .sidebar-link { display: flex; align-items: center; justify-content: space-between; padding: 12px 0; border-bottom: 1px solid #f0f2f5; text-decoration: none; color: #374151; font-size: 14px; font-weight: 600; transition: color 0.2s; }
        .sidebar-link:last-child { border-bottom: none; }
        .sidebar-link:hover { color: #0a2463; }
        .sidebar-arrow { color: #0a2463; }

        .home-footer { background: #051440; color: rgba(255,255,255,0.4); text-align: center; padding: 22px 40px; font-size: 13px; margin-top: 60px; }

        @media (max-width: 900px) {
          .hero-inner, .main-content, .features-inner { grid-template-columns: 1fr; }
          .hero { padding: 60px 24px; }
          .main-content { padding: 0 24px; }
        }
      `}</style>

      <div className="home">
        <section className="hero">
          <div className="hero-inner">
            <div>
              <div className="hero-eyebrow">Academic Year 2025–26</div>
              <h1 className="hero-title">
                Welcome to the<br />
                <span>Student Management</span><br />
                Portal
              </h1>
              <p className="hero-desc">
                A centralized platform for managing student enrollment, tracking academic records,
                and maintaining the complete student directory for your institution.
              </p>
              <div className="hero-actions">
                <a href="/students" className="btn-primary">View Student Directory</a>
                <a href="/login" className="btn-outline">Enroll New Student</a>
              </div>
            </div>
            <div className="hero-stats">
              <div className="stat-card">
                <div className="stat-number">{stats.total}</div>
                <div className="stat-label">Enrolled</div>
              </div>
              <div className="stat-card">
                <div className="stat-number">{stats.courses}</div>
                <div className="stat-label">Courses</div>
              </div>
              <div className="stat-card">
                <div className="stat-number">1</div>
                <div className="stat-label">Campus</div>
              </div>
              <div className="stat-card">
                <div className="stat-number">2026</div>
                <div className="stat-label">Year</div>
              </div>
            </div>
          </div>
        </section>

        <section className="features">
          <div className="features-inner">
            <div className="feature-item">
              <div className="feature-icon">📋</div>
              <div>
                <div className="feature-title">Enrollment Management</div>
                <div className="feature-desc">Register and manage student records with complete course and contact details.</div>
              </div>
            </div>
            <div className="feature-item">
              <div className="feature-icon">🔍</div>
              <div>
                <div className="feature-title">Student Directory</div>
                <div className="feature-desc">Browse the full directory with course-wise organization and record details.</div>
              </div>
            </div>
            <div className="feature-item">
              <div className="feature-icon">📊</div>
              <div>
                <div className="feature-title">Live Data Sync</div>
                <div className="feature-desc">All records stored in real-time via MongoDB and reflected instantly.</div>
              </div>
            </div>
          </div>
        </section>

        <div className="main-content">
          <div>
            <div className="section-label">About This Portal</div>
            <h2 className="section-title">A Modern Platform for Student Administration</h2>
            <p className="section-body">
              The EduPortal Student Management System is built to streamline administrative
              operations of academic institutions. It allows administrators to register new students,
              view enrollment data, and manage course assignments from a single interface.
            </p>
            <p className="section-body">
              Built on a MERN stack (MongoDB, Express, React, Node.js), the platform ensures
              real-time data updates and a fast, responsive experience across all devices.
            </p>
            <a href="/students" className="btn-primary" style={{ display: 'inline-block', marginTop: '8px', textDecoration: 'none' }}>
              Go to Student Directory &rarr;
            </a>
          </div>
          <div>
            <div className="sidebar-card">
              <div className="sidebar-header"><h3>Quick Navigation</h3></div>
              <div className="sidebar-body">
                <a href="/" className="sidebar-link">Home <span className="sidebar-arrow">›</span></a>
                <a href="/students" className="sidebar-link">Student Directory <span className="sidebar-arrow">›</span></a>
                <a href="/login" className="sidebar-link">Enroll a Student <span className="sidebar-arrow">›</span></a>
              </div>
            </div>
          </div>
        </div>

        <footer className="home-footer">
          © 2026 EduPortal — MERN DevOps Project. Built with React &amp; Node.js.
        </footer>
      </div>
    </>
  );
}

export default Home;