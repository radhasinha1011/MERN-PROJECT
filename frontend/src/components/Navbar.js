import React, { useState } from "react";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const current = window.location.pathname;

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Merriweather:wght@400;700&family=Source+Sans+3:wght@300;400;600;700&display=swap');

        .nav { background: #0a2463; font-family: 'Source Sans 3', sans-serif; position: sticky; top: 0; z-index: 1000; box-shadow: 0 2px 16px rgba(10,36,99,0.25); }

        .nav-top { background: #051440; padding: 6px 40px; display: flex; align-items: center; justify-content: space-between; font-size: 12px; color: rgba(255,255,255,0.5); letter-spacing: 0.5px; }
        .nav-top a { color: rgba(255,255,255,0.5); text-decoration: none; margin-left: 20px; transition: color 0.2s; }
        .nav-top a:hover { color: #e8c84a; }

        .nav-main { padding: 0 40px; display: flex; align-items: center; justify-content: space-between; height: 70px; }

        .nav-brand { display: flex; align-items: center; gap: 14px; text-decoration: none; }
        .nav-logo-box { width: 42px; height: 42px; background: linear-gradient(135deg, #e8c84a, #c9a227); border-radius: 6px; display: flex; align-items: center; justify-content: center; font-size: 20px; flex-shrink: 0; }
        .nav-brand-name { font-family: 'Merriweather', serif; font-size: 17px; color: #fff; font-weight: 700; display: block; line-height: 1.2; }
        .nav-brand-sub { font-size: 11px; color: rgba(255,255,255,0.45); letter-spacing: 2px; text-transform: uppercase; display: block; }

        .nav-links { display: flex; align-items: center; gap: 2px; list-style: none; }
        .nav-links a { text-decoration: none; color: rgba(255,255,255,0.7); font-size: 14px; font-weight: 600; padding: 8px 16px; border-radius: 4px; letter-spacing: 0.3px; transition: all 0.2s; position: relative; }
        .nav-links a::after { content: ''; position: absolute; bottom: 4px; left: 16px; right: 16px; height: 2px; background: #e8c84a; transform: scaleX(0); transition: transform 0.2s; border-radius: 1px; }
        .nav-links a:hover { color: #fff; }
        .nav-links a:hover::after, .nav-links a.active::after { transform: scaleX(1); }
        .nav-links a.active { color: #fff; }

        .nav-cta-btn { background: #e8c84a !important; color: #0a2463 !important; font-weight: 700 !important; padding: 9px 22px !important; border-radius: 4px !important; }
        .nav-cta-btn::after { display: none !important; }
        .nav-cta-btn:hover { background: #d4a017 !important; color: #0a2463 !important; }

        .nav-hamburger { display: none; flex-direction: column; gap: 5px; cursor: pointer; background: none; border: none; padding: 4px; }
        .nav-hamburger span { display: block; width: 24px; height: 2px; background: #fff; border-radius: 2px; }

        @media (max-width: 768px) {
          .nav-top { display: none; }
          .nav-main { padding: 0 20px; }
          .nav-hamburger { display: flex; }
          .nav-links { flex-direction: column; position: absolute; top: 70px; left: 0; right: 0; background: #0a2463; padding: 12px 20px; border-top: 1px solid rgba(255,255,255,0.1); gap: 4px; }
          .nav-links a { display: block; }
        }
      `}</style>

      <nav className="nav">
        <div className="nav-top">
          <span>MERN DevOps Project — Student Management System</span>
          <div>
            <a href="/">Portal Home</a>
            <a href="/students">Directory</a>
          </div>
        </div>
        <div className="nav-main">
          <a href="/" className="nav-brand">
            <div className="nav-logo-box">🎓</div>
            <div>
              <span className="nav-brand-name">EduPortal</span>
              <span className="nav-brand-sub">Student Management</span>
            </div>
          </a>
          <button className="nav-hamburger" onClick={() => setMenuOpen(!menuOpen)}>
            <span/><span/><span/>
          </button>
          <ul className="nav-links" style={{ display: menuOpen ? 'flex' : undefined }}>
            <li><a href="/" className={current === "/" ? "active" : ""}>Home</a></li>
            <li><a href="/students" className={current === "/students" ? "active" : ""}>Students</a></li>
            <li><a href="/login" className={`nav-cta-btn ${current === "/login" ? "active" : ""}`}>Enroll Student</a></li>
          </ul>
        </div>
      </nav>
    </>
  );
}

export default Navbar;