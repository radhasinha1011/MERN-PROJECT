import React, { useState } from "react";
import axios from "axios";

const Login = () => {
  const [form, setForm] = useState({ name: "", email: "", course: "" });
  const [message, setMessage] = useState("");
  const [isError, setIsError] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
    if (!form.name || !form.email || !form.course) {
      setIsError(true);
      setMessage("Please fill in all required fields before submitting.");
      return;
    }
    setLoading(true);
    setMessage("");
    try {
      await axios.post("http://localhost:5000/api/students", form);
      setIsError(false);
      setMessage("Student has been successfully enrolled in the system.");
      setForm({ name: "", email: "", course: "" });
    } catch (err) {
      setIsError(true);
      setMessage(err.response?.data?.message || "An error occurred. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Merriweather:wght@400;700&family=Source+Sans+3:wght@300;400;600;700&display=swap');
        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
        .enroll-page { font-family: 'Source Sans 3', sans-serif; background: #f5f7fa; min-height: 100vh; color: #1a1a2e; }

        /* Page header */
        .page-header { background: linear-gradient(135deg, #0a2463 0%, #1a3a7a 100%); padding: 48px 40px; position: relative; overflow: hidden; }
        .page-header::after { content: ''; position: absolute; bottom: 0; left: 0; right: 0; height: 1px; background: linear-gradient(90deg, transparent, rgba(232,200,74,0.35), transparent); }
        .page-header-inner { max-width: 1100px; margin: 0 auto; }
        .page-breadcrumb { font-size: 12px; color: rgba(255,255,255,0.45); margin-bottom: 12px; }
        .page-breadcrumb a { color: rgba(255,255,255,0.45); text-decoration: none; }
        .page-breadcrumb a:hover { color: #e8c84a; }
        .page-title { font-family: 'Merriweather', serif; font-size: 32px; color: #fff; font-weight: 700; margin-bottom: 8px; }
        .page-subtitle { font-size: 14px; color: rgba(255,255,255,0.55); font-weight: 300; }

        /* Layout */
        .enroll-content { max-width: 1100px; margin: 48px auto; padding: 0 40px; display: grid; grid-template-columns: 2fr 1fr; gap: 40px; align-items: start; }

        /* Form card */
        .form-card { background: #fff; border: 1px solid #e8ecf0; border-radius: 8px; overflow: hidden; box-shadow: 0 2px 12px rgba(10,36,99,0.06); animation: fadeUp 0.5s ease both; }
        @keyframes fadeUp { from { opacity: 0; transform: translateY(14px); } to { opacity: 1; transform: translateY(0); } }

        .form-card-header { background: #0a2463; padding: 22px 32px; border-bottom: 3px solid #e8c84a; }
        .form-card-header h2 { font-family: 'Merriweather', serif; font-size: 18px; color: #fff; font-weight: 700; }
        .form-card-header p { font-size: 13px; color: rgba(255,255,255,0.55); margin-top: 4px; font-weight: 300; }

        .form-card-body { padding: 32px; }

        .form-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 24px; }
        .form-group { display: flex; flex-direction: column; gap: 6px; }
        .form-group.full { grid-column: 1 / -1; }

        .form-label { font-size: 12px; font-weight: 700; letter-spacing: 1px; text-transform: uppercase; color: #374151; }
        .form-label span { color: #e53e3e; margin-left: 2px; }

        .form-input, .form-select {
          border: 1px solid #d1d5db;
          border-radius: 4px;
          padding: 11px 14px;
          font-family: 'Source Sans 3', sans-serif;
          font-size: 14px;
          color: #1a1a2e;
          outline: none;
          transition: border-color 0.2s, box-shadow 0.2s;
          background: #fff;
          width: 100%;
        }

        .form-input::placeholder { color: #9ca3af; font-weight: 300; }
        .form-input:focus, .form-select:focus { border-color: #0a2463; box-shadow: 0 0 0 3px rgba(10,36,99,0.08); }
        .form-select { appearance: none; cursor: pointer; background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 12 12'%3E%3Cpath fill='%236b7280' d='M6 8L1 3h10z'/%3E%3C/svg%3E"); background-repeat: no-repeat; background-position: right 14px center; }

        .form-divider { height: 1px; background: #e8ecf0; margin: 24px 0; }

        .form-actions { display: flex; align-items: center; gap: 16px; }

        .btn-submit { background: #0a2463; color: #fff; border: none; border-radius: 4px; padding: 13px 32px; font-family: 'Source Sans 3', sans-serif; font-size: 14px; font-weight: 700; letter-spacing: 0.5px; cursor: pointer; transition: all 0.2s; display: flex; align-items: center; gap: 8px; }
        .btn-submit:hover { background: #0d3b8c; transform: translateY(-1px); box-shadow: 0 4px 16px rgba(10,36,99,0.2); }
        .btn-submit:disabled { opacity: 0.6; cursor: not-allowed; transform: none; box-shadow: none; }

        .btn-cancel { background: none; border: 1px solid #d1d5db; border-radius: 4px; padding: 13px 24px; font-family: 'Source Sans 3', sans-serif; font-size: 14px; font-weight: 600; color: #6b7280; cursor: pointer; transition: all 0.2s; text-decoration: none; display: inline-block; }
        .btn-cancel:hover { border-color: #9ca3af; color: #374151; }

        .spinner { width: 15px; height: 15px; border: 2px solid rgba(255,255,255,0.3); border-top-color: #fff; border-radius: 50%; animation: spin 0.7s linear infinite; }
        @keyframes spin { to { transform: rotate(360deg); } }

        .alert { margin-top: 24px; padding: 14px 18px; border-radius: 4px; font-size: 14px; font-weight: 600; display: flex; align-items: flex-start; gap: 10px; }
        .alert-success { background: #f0fdf4; border: 1px solid #86efac; color: #166534; border-left: 4px solid #22c55e; }
        .alert-error { background: #fef2f2; border: 1px solid #fca5a5; color: #991b1b; border-left: 4px solid #ef4444; }

        /* Sidebar info */
        .info-card { background: #fff; border: 1px solid #e8ecf0; border-radius: 8px; overflow: hidden; box-shadow: 0 2px 12px rgba(10,36,99,0.06); }
        .info-card-header { background: #f5f7fa; border-bottom: 1px solid #e8ecf0; padding: 16px 24px; }
        .info-card-header h3 { font-family: 'Merriweather', serif; font-size: 15px; color: #0a2463; font-weight: 700; }
        .info-card-body { padding: 20px 24px; }
        .info-item { padding: 10px 0; border-bottom: 1px solid #f0f2f5; font-size: 13px; color: #6b7280; line-height: 1.5; font-weight: 300; }
        .info-item:last-child { border-bottom: none; }
        .info-item strong { color: #0a2463; font-weight: 700; display: block; margin-bottom: 2px; }

        .courses-list { margin-top: 20px; }
        .course-tag { display: inline-block; background: #eef2ff; color: #0a2463; border: 1px solid #dde4ff; border-radius: 3px; padding: 4px 10px; font-size: 12px; font-weight: 600; margin: 3px 3px 3px 0; }

        .footer { background: #051440; color: rgba(255,255,255,0.4); text-align: center; padding: 22px 40px; font-size: 13px; margin-top: 60px; }

        @media (max-width: 900px) {
          .enroll-content { grid-template-columns: 1fr; padding: 0 24px; }
          .form-grid { grid-template-columns: 1fr; }
          .page-header { padding: 40px 24px; }
        }
      `}</style>

      <div className="enroll-page">
        <div className="page-header">
          <div className="page-header-inner">
            <div className="page-breadcrumb">
              <a href="/">Home</a> &nbsp;/&nbsp; Student Enrollment
            </div>
            <h1 className="page-title">Student Enrollment</h1>
            <p className="page-subtitle">Register a new student into the management system</p>
          </div>
        </div>

        <div className="enroll-content">
          <div>
            <div className="form-card">
              <div className="form-card-header">
                <h2>New Student Registration</h2>
                <p>All fields marked with * are required</p>
              </div>
              <div className="form-card-body">
                <div className="form-grid">
                  <div className="form-group full">
                    <label className="form-label">Full Name <span>*</span></label>
                    <input
                      className="form-input"
                      type="text"
                      placeholder="Enter student's full name"
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                    />
                  </div>

                  <div className="form-group full">
                    <label className="form-label">Email Address <span>*</span></label>
                    <input
                      className="form-input"
                      type="email"
                      placeholder="Enter institutional or personal email"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                    />
                  </div>

                  <div className="form-group full">
                    <label className="form-label">Course / Programme <span>*</span></label>
                    <select
                      className="form-select"
                      value={form.course}
                      onChange={(e) => setForm({ ...form, course: e.target.value })}
                    >
                      <option value="">Select a course...</option>
                      <option value="Computer Science">Computer Science</option>
                      <option value="Information Technology">Information Technology</option>
                      <option value="Data Science">Data Science</option>
                      <option value="Mechanical Engineering">Mechanical Engineering</option>
                      <option value="Civil Engineering">Civil Engineering</option>
                      <option value="Business Administration">Business Administration</option>
                    </select>
                  </div>
                </div>

                <div className="form-divider"></div>

                <div className="form-actions">
                  <button className="btn-submit" onClick={handleSubmit} disabled={loading}>
                    {loading ? <><span className="spinner"></span> Submitting...</> : "Submit Enrollment"}
                  </button>
                  <a href="/students" className="btn-cancel">Cancel</a>
                </div>

                {message && (
                  <div className={`alert ${isError ? "alert-error" : "alert-success"}`}>
                    <span>{isError ? "⚠" : "✓"}</span>
                    <span>{message}</span>
                  </div>
                )}
              </div>
            </div>
          </div>

          <div>
            <div className="info-card">
              <div className="info-card-header"><h3>Enrollment Guidelines</h3></div>
              <div className="info-card-body">
                <div className="info-item">
                  <strong>Full Name</strong>
                  Enter the student's complete legal name as per official documents.
                </div>
                <div className="info-item">
                  <strong>Email Address</strong>
                  A valid email is required for communication and record identification.
                </div>
                <div className="info-item">
                  <strong>Course</strong>
                  Select the programme the student is being enrolled into.
                </div>
                <div className="courses-list">
                  <div style={{ fontSize: '11px', fontWeight: 700, letterSpacing: '1px', textTransform: 'uppercase', color: '#9ca3af', marginBottom: '10px' }}>Available Courses</div>
                  {["Computer Science", "Information Technology", "Data Science", "Mechanical Engineering", "Civil Engineering", "Business Administration"].map(c => (
                    <span className="course-tag" key={c}>{c}</span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        <footer className="footer">
          © 2026 EduPortal — MERN DevOps Project.
        </footer>
      </div>
    </>
  );
};

export default Login;