import React, { useEffect, useState } from "react";
import axios from "axios";

const Students = () => {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [filterCourse, setFilterCourse] = useState("All");

  // Edit modal state
  const [editModal, setEditModal] = useState(false);
  const [editForm, setEditForm] = useState({ name: "", email: "", course: "" });
  const [editId, setEditId] = useState(null);
  const [editLoading, setEditLoading] = useState(false);
  const [editMsg, setEditMsg] = useState("");

  // Delete modal state
  const [deleteModal, setDeleteModal] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [deleteLoading, setDeleteLoading] = useState(false);

  // Toast
  const [toast, setToast] = useState({ show: false, msg: "", type: "success" });

  const showToast = (msg, type = "success") => {
    setToast({ show: true, msg, type });
    setTimeout(() => setToast({ show: false, msg: "", type: "success" }), 3500);
  };

  useEffect(() => {
    fetchStudents();
  }, []);

  const fetchStudents = () => {
    setLoading(true);
    axios.get("http://localhost:5000/api/students")
      .then(res => setStudents(res.data))
      .catch(err => console.log(err))
      .finally(() => setLoading(false));
  };

  // --- Edit ---
  const openEdit = (s) => {
    setEditId(s._id);
    setEditForm({ name: s.name, email: s.email, course: s.course });
    setEditMsg("");
    setEditModal(true);
  };

  const handleEdit = async () => {
    if (!editForm.name || !editForm.email || !editForm.course) {
      setEditMsg("All fields are required.");
      return;
    }
    setEditLoading(true);
    try {
      await axios.put(`http://localhost:5000/api/students/${editId}`, editForm);
      setStudents(prev => prev.map(s => s._id === editId ? { ...s, ...editForm } : s));
      setEditModal(false);
      showToast("Student record updated successfully.");
    } catch (err) {
      setEditMsg(err.response?.data?.message || "Update failed. Please try again.");
    } finally {
      setEditLoading(false);
    }
  };

  // --- Delete ---
  const openDelete = (s) => {
    setDeleteTarget(s);
    setDeleteModal(true);
  };

  const handleDelete = async () => {
    setDeleteLoading(true);
    try {
      await axios.delete(`http://localhost:5000/api/students/${deleteTarget._id}`);
      setStudents(prev => prev.filter(s => s._id !== deleteTarget._id));
      setDeleteModal(false);
      showToast(`${deleteTarget.name} has been removed from the directory.`, "error");
    } catch (err) {
      console.log(err);
    } finally {
      setDeleteLoading(false);
    }
  };

  const courses = ["All", ...Array.from(new Set(students.map(s => s.course).filter(Boolean)))];

  const filtered = students.filter(s => {
    const matchSearch = s.name?.toLowerCase().includes(search.toLowerCase()) ||
                        s.email?.toLowerCase().includes(search.toLowerCase());
    const matchCourse = filterCourse === "All" || s.course === filterCourse;
    return matchSearch && matchCourse;
  });

  const colorMap = {
    "Computer Science": "#0a2463", "Information Technology": "#1a3a7a",
    "Data Science": "#0d3b8c", "Mechanical Engineering": "#1e4d8c",
    "Civil Engineering": "#133366", "Business Administration": "#0c2e70",
  };
  const getColor = (course) => colorMap[course] || "#0a2463";
  const getInitials = (name) => name ? name.split(" ").map(n => n[0]).join("").toUpperCase().slice(0, 2) : "?";

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Merriweather:wght@400;700&family=Source+Sans+3:wght@300;400;600;700&display=swap');
        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
        .sp { font-family: 'Source Sans 3', sans-serif; background: #f5f7fa; min-height: 100vh; color: #1a1a2e; }

        /* Header */
        .ph { background: linear-gradient(135deg, #0a2463 0%, #1a3a7a 100%); padding: 48px 40px; position: relative; overflow: hidden; }
        .ph::after { content: ''; position: absolute; bottom: 0; left: 0; right: 0; height: 1px; background: linear-gradient(90deg, transparent, rgba(232,200,74,0.35), transparent); }
        .phi { max-width: 1100px; margin: 0 auto; }
        .pbc { font-size: 12px; color: rgba(255,255,255,0.45); margin-bottom: 12px; }
        .pbc a { color: rgba(255,255,255,0.45); text-decoration: none; }
        .pbc a:hover { color: #e8c84a; }
        .pt { font-family: 'Merriweather', serif; font-size: 32px; color: #fff; font-weight: 700; margin-bottom: 8px; }
        .ps { font-size: 14px; color: rgba(255,255,255,0.55); font-weight: 300; }

        /* Toolbar */
        .tb { background: #fff; border-bottom: 1px solid #e8ecf0; padding: 18px 40px; position: sticky; top: 70px; z-index: 10; box-shadow: 0 2px 8px rgba(10,36,99,0.05); }
        .tbi { max-width: 1100px; margin: 0 auto; display: flex; align-items: center; gap: 16px; flex-wrap: wrap; justify-content: space-between; }
        .sb { display: flex; align-items: center; gap: 10px; background: #f5f7fa; border: 1px solid #e0e4ea; border-radius: 4px; padding: 9px 14px; min-width: 260px; flex: 1; max-width: 340px; }
        .sb input { border: none; background: none; outline: none; font-family: 'Source Sans 3', sans-serif; font-size: 14px; color: #374151; width: 100%; }
        .sb input::placeholder { color: #9ca3af; }
        .fg { display: flex; align-items: center; gap: 6px; flex-wrap: wrap; }
        .fb { background: none; border: 1px solid #e0e4ea; border-radius: 3px; padding: 6px 13px; font-family: 'Source Sans 3', sans-serif; font-size: 13px; font-weight: 600; color: #6b7280; cursor: pointer; transition: all 0.2s; white-space: nowrap; }
        .fb:hover { border-color: #0a2463; color: #0a2463; }
        .fb.active { background: #0a2463; border-color: #0a2463; color: #fff; }
        .rc { font-size: 13px; color: #9ca3af; white-space: nowrap; }
        .rc strong { color: #0a2463; font-weight: 700; }

        /* Content */
        .cn { max-width: 1100px; margin: 36px auto; padding: 0 40px; }

        /* Loading / Empty */
        .ld { text-align: center; padding: 80px 0; }
        .ls { width: 40px; height: 40px; border: 3px solid #e8ecf0; border-top-color: #0a2463; border-radius: 50%; animation: spin 0.8s linear infinite; margin: 0 auto 16px; }
        @keyframes spin { to { transform: rotate(360deg); } }
        .lt { color: #9ca3af; font-size: 14px; }
        .em { text-align: center; padding: 80px 20px; }
        .ei { font-size: 48px; margin-bottom: 16px; opacity: 0.35; }
        .et { font-family: 'Merriweather', serif; font-size: 22px; color: #0a2463; margin-bottom: 8px; }
        .es { font-size: 14px; color: #9ca3af; font-weight: 300; }
        .es a { color: #0a2463; font-weight: 600; }

        /* Table */
        .tw { background: #fff; border: 1px solid #e8ecf0; border-radius: 8px; overflow: hidden; box-shadow: 0 2px 12px rgba(10,36,99,0.06); }
        .tbl { width: 100%; border-collapse: collapse; }
        .tbl thead { background: #f5f7fa; border-bottom: 2px solid #e8ecf0; }
        .tbl th { padding: 13px 20px; text-align: left; font-size: 11px; font-weight: 700; letter-spacing: 1.5px; text-transform: uppercase; color: #6b7280; }
        .tbl td { padding: 15px 20px; border-bottom: 1px solid #f0f2f5; font-size: 14px; color: #374151; vertical-align: middle; }
        .tbl tr:last-child td { border-bottom: none; }
        .tbl tr:hover td { background: #fafbff; }

        .sc { display: flex; align-items: center; gap: 14px; }
        .av { width: 38px; height: 38px; border-radius: 6px; display: flex; align-items: center; justify-content: center; font-size: 13px; font-weight: 700; color: #fff; flex-shrink: 0; }
        .sn { font-weight: 700; color: #0a2463; font-size: 14px; display: block; }
        .sid { font-size: 11px; color: #9ca3af; font-weight: 400; margin-top: 1px; display: block; }
        .se { color: #6b7280; font-size: 13px; }
        .cb { display: inline-block; background: #eef2ff; color: #0a2463; border: 1px solid #dde4ff; border-radius: 3px; padding: 3px 10px; font-size: 12px; font-weight: 600; }

        /* Action buttons */
        .actions { display: flex; align-items: center; gap: 8px; }
        .btn-edit { background: #eef2ff; color: #0a2463; border: 1px solid #dde4ff; border-radius: 4px; padding: 6px 14px; font-family: 'Source Sans 3', sans-serif; font-size: 12px; font-weight: 700; cursor: pointer; transition: all 0.2s; letter-spacing: 0.3px; }
        .btn-edit:hover { background: #0a2463; color: #fff; border-color: #0a2463; }
        .btn-del { background: #fff5f5; color: #c53030; border: 1px solid #fed7d7; border-radius: 4px; padding: 6px 14px; font-family: 'Source Sans 3', sans-serif; font-size: 12px; font-weight: 700; cursor: pointer; transition: all 0.2s; letter-spacing: 0.3px; }
        .btn-del:hover { background: #c53030; color: #fff; border-color: #c53030; }

        /* Modal overlay */
        .overlay { position: fixed; inset: 0; background: rgba(10,36,99,0.45); z-index: 1000; display: flex; align-items: center; justify-content: center; padding: 20px; animation: fadeIn 0.2s ease; }
        @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }

        /* Edit modal */
        .modal { background: #fff; border-radius: 8px; width: 100%; max-width: 500px; overflow: hidden; box-shadow: 0 24px 60px rgba(10,36,99,0.22); animation: slideUp 0.25s ease; }
        @keyframes slideUp { from { opacity: 0; transform: translateY(20px); } to { opacity: 1; transform: translateY(0); } }
        .mh { background: #0a2463; padding: 20px 28px; display: flex; align-items: center; justify-content: space-between; border-bottom: 3px solid #e8c84a; }
        .mh h2 { font-family: 'Merriweather', serif; font-size: 17px; color: #fff; font-weight: 700; }
        .mclose { background: none; border: none; color: rgba(255,255,255,0.6); font-size: 22px; cursor: pointer; line-height: 1; padding: 0; transition: color 0.2s; }
        .mclose:hover { color: #fff; }
        .mb { padding: 28px; }
        .fg2 { display: flex; flex-direction: column; gap: 6px; margin-bottom: 20px; }
        .ml { font-size: 12px; font-weight: 700; letter-spacing: 1px; text-transform: uppercase; color: #374151; margin-bottom: 4px; }
        .mi { border: 1px solid #d1d5db; border-radius: 4px; padding: 11px 14px; font-family: 'Source Sans 3', sans-serif; font-size: 14px; color: #1a1a2e; outline: none; transition: border-color 0.2s, box-shadow 0.2s; width: 100%; }
        .mi:focus { border-color: #0a2463; box-shadow: 0 0 0 3px rgba(10,36,99,0.08); }
        .ms { border: 1px solid #d1d5db; border-radius: 4px; padding: 11px 14px; font-family: 'Source Sans 3', sans-serif; font-size: 14px; color: #1a1a2e; outline: none; transition: border-color 0.2s, box-shadow 0.2s; width: 100%; appearance: none; cursor: pointer; background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 12 12'%3E%3Cpath fill='%236b7280' d='M6 8L1 3h10z'/%3E%3C/svg%3E"); background-repeat: no-repeat; background-position: right 14px center; background-color: #fff; }
        .ms:focus { border-color: #0a2463; box-shadow: 0 0 0 3px rgba(10,36,99,0.08); }
        .merr { font-size: 13px; color: #c53030; margin-top: 4px; }
        .mf { display: flex; justify-content: flex-end; gap: 12px; padding-top: 8px; border-top: 1px solid #e8ecf0; margin-top: 8px; }
        .btn-save { background: #0a2463; color: #fff; border: none; border-radius: 4px; padding: 11px 26px; font-family: 'Source Sans 3', sans-serif; font-size: 14px; font-weight: 700; cursor: pointer; transition: all 0.2s; display: flex; align-items: center; gap: 8px; }
        .btn-save:hover { background: #0d3b8c; }
        .btn-save:disabled { opacity: 0.6; cursor: not-allowed; }
        .btn-cancel2 { background: none; border: 1px solid #d1d5db; border-radius: 4px; padding: 11px 20px; font-family: 'Source Sans 3', sans-serif; font-size: 14px; font-weight: 600; color: #6b7280; cursor: pointer; transition: all 0.2s; }
        .btn-cancel2:hover { border-color: #9ca3af; color: #374151; }

        /* Delete modal */
        .dmodal { background: #fff; border-radius: 8px; width: 100%; max-width: 420px; overflow: hidden; box-shadow: 0 24px 60px rgba(10,36,99,0.22); animation: slideUp 0.25s ease; }
        .dmh { background: #fff5f5; border-bottom: 1px solid #fed7d7; padding: 20px 28px; }
        .dmh h2 { font-family: 'Merriweather', serif; font-size: 17px; color: #c53030; font-weight: 700; }
        .dmb { padding: 24px 28px; }
        .dmb p { font-size: 14px; color: #4b5563; line-height: 1.65; margin-bottom: 8px; }
        .dmb strong { color: #0a2463; }
        .dmf { display: flex; justify-content: flex-end; gap: 12px; margin-top: 24px; }
        .btn-confirm-del { background: #c53030; color: #fff; border: none; border-radius: 4px; padding: 11px 24px; font-family: 'Source Sans 3', sans-serif; font-size: 14px; font-weight: 700; cursor: pointer; transition: background 0.2s; display: flex; align-items: center; gap: 8px; }
        .btn-confirm-del:hover { background: #9b2c2c; }
        .btn-confirm-del:disabled { opacity: 0.6; cursor: not-allowed; }

        /* Toast */
        .toast { position: fixed; bottom: 28px; right: 28px; z-index: 2000; background: #fff; border: 1px solid #e8ecf0; border-radius: 6px; padding: 14px 20px; box-shadow: 0 8px 32px rgba(10,36,99,0.15); display: flex; align-items: center; gap: 12px; font-size: 14px; font-weight: 600; color: #374151; animation: slideUp 0.3s ease; max-width: 360px; }
        .toast-success { border-left: 4px solid #22c55e; }
        .toast-error { border-left: 4px solid #ef4444; }
        .toast-dot-s { width: 8px; height: 8px; border-radius: 50%; background: #22c55e; flex-shrink: 0; }
        .toast-dot-e { width: 8px; height: 8px; border-radius: 50%; background: #ef4444; flex-shrink: 0; }

        /* Spinner small */
        .sp-sm { width: 14px; height: 14px; border: 2px solid rgba(255,255,255,0.3); border-top-color: #fff; border-radius: 50%; animation: spin 0.7s linear infinite; }

        .footer { background: #051440; color: rgba(255,255,255,0.4); text-align: center; padding: 22px 40px; font-size: 13px; margin-top: 60px; }

        @media (max-width: 768px) {
          .ph { padding: 40px 24px; }
          .tb { padding: 14px 24px; top: 0; }
          .cn { padding: 0 24px; }
          .tbl th:nth-child(3), .tbl td:nth-child(3) { display: none; }
        }
      `}</style>

      <div className="sp">
        {/* Header */}
        <div className="ph">
          <div className="phi">
            <div className="pbc"><a href="/">Home</a> &nbsp;/&nbsp; Student Directory</div>
            <h1 className="pt">Student Directory</h1>
            <p className="ps">Complete list of enrolled students — edit or remove records as needed</p>
          </div>
        </div>

        {/* Toolbar */}
        <div className="tb">
          <div className="tbi">
            <div style={{ display: 'flex', gap: '12px', alignItems: 'center', flex: 1, flexWrap: 'wrap' }}>
              <div className="sb">
                <span style={{ color: '#9ca3af', fontSize: '16px' }}>⌕</span>
                <input placeholder="Search by name or email..." value={search} onChange={e => setSearch(e.target.value)} />
              </div>
              <div className="fg">
                {courses.map(c => (
                  <button key={c} className={`fb ${filterCourse === c ? "active" : ""}`} onClick={() => setFilterCourse(c)}>{c}</button>
                ))}
              </div>
            </div>
            <div className="rc">Showing <strong>{filtered.length}</strong> of <strong>{students.length}</strong> students</div>
          </div>
        </div>

        {/* Table */}
        <div className="cn">
          {loading ? (
            <div className="ld"><div className="ls"></div><p className="lt">Loading student records...</p></div>
          ) : students.length === 0 ? (
            <div className="em">
              <div className="ei">📂</div>
              <h2 className="et">No records found</h2>
              <p className="es">No students enrolled yet. <a href="/login">Enroll a student</a> to get started.</p>
            </div>
          ) : filtered.length === 0 ? (
            <div className="em">
              <div className="ei">🔍</div>
              <h2 className="et">No results found</h2>
              <p className="es">Try a different search term or filter.</p>
            </div>
          ) : (
            <div className="tw">
              <table className="tbl">
                <thead>
                  <tr>
                    <th>Student</th>
                    <th>Email</th>
                    <th>Course</th>
                    <th>Enrolled</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filtered.map((s, i) => (
                    <tr key={s._id || i} style={{ animation: `fadeIn 0.4s ease ${i * 0.04}s both` }}>
                      <td>
                        <div className="sc">
                          <div className="av" style={{ background: getColor(s.course) }}>{getInitials(s.name)}</div>
                          <div>
                            <span className="sn">{s.name}</span>
                            <span className="sid">ID: {s._id?.slice(-6).toUpperCase()}</span>
                          </div>
                        </div>
                      </td>
                      <td className="se">{s.email}</td>
                      <td>{s.course && <span className="cb">{s.course}</span>}</td>
                      <td style={{ color: '#9ca3af', fontSize: '13px' }}>
                        {s.createdAt ? new Date(s.createdAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' }) : '—'}
                      </td>
                      <td>
                        <div className="actions">
                          <button className="btn-edit" onClick={() => openEdit(s)}>Edit</button>
                          <button className="btn-del" onClick={() => openDelete(s)}>Delete</button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

        <footer className="footer">© 2026 EduPortal — MERN DevOps Project.</footer>
      </div>

      {/* Edit Modal */}
      {editModal && (
        <div className="overlay" onClick={e => e.target === e.currentTarget && setEditModal(false)}>
          <div className="modal">
            <div className="mh">
              <h2>Edit Student Record</h2>
              <button className="mclose" onClick={() => setEditModal(false)}>×</button>
            </div>
            <div className="mb">
              <div className="fg2">
                <label className="ml">Full Name</label>
                <input className="mi" type="text" value={editForm.name} onChange={e => setEditForm({ ...editForm, name: e.target.value })} placeholder="Full name" />
              </div>
              <div className="fg2">
                <label className="ml">Email Address</label>
                <input className="mi" type="email" value={editForm.email} onChange={e => setEditForm({ ...editForm, email: e.target.value })} placeholder="Email address" />
              </div>
              <div className="fg2">
                <label className="ml">Course</label>
                <select className="ms" value={editForm.course} onChange={e => setEditForm({ ...editForm, course: e.target.value })}>
                  <option value="">Select a course...</option>
                  <option value="Computer Science">Computer Science</option>
                  <option value="Information Technology">Information Technology</option>
                  <option value="Data Science">Data Science</option>
                  <option value="Mechanical Engineering">Mechanical Engineering</option>
                  <option value="Civil Engineering">Civil Engineering</option>
                  <option value="Business Administration">Business Administration</option>
                </select>
              </div>
              {editMsg && <p className="merr">{editMsg}</p>}
              <div className="mf">
                <button className="btn-cancel2" onClick={() => setEditModal(false)}>Cancel</button>
                <button className="btn-save" onClick={handleEdit} disabled={editLoading}>
                  {editLoading ? <><span className="sp-sm"></span> Saving...</> : "Save Changes"}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {deleteModal && (
        <div className="overlay" onClick={e => e.target === e.currentTarget && setDeleteModal(false)}>
          <div className="dmodal">
            <div className="dmh"><h2>Confirm Deletion</h2></div>
            <div className="dmb">
              <p>You are about to permanently remove <strong>{deleteTarget?.name}</strong> from the student directory.</p>
              <p>This action <strong>cannot be undone</strong>. All associated records will be deleted.</p>
              <div className="dmf">
                <button className="btn-cancel2" onClick={() => setDeleteModal(false)}>Cancel</button>
                <button className="btn-confirm-del" onClick={handleDelete} disabled={deleteLoading}>
                  {deleteLoading ? <><span className="sp-sm"></span> Deleting...</> : "Confirm Delete"}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Toast Notification */}
      {toast.show && (
        <div className={`toast toast-${toast.type}`}>
          <div className={`toast-dot-${toast.type === "success" ? "s" : "e"}`}></div>
          {toast.msg}
        </div>
      )}
    </>
  );
};

export default Students;