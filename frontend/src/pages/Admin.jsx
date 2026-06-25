import { useState, useEffect } from "react";

const API = "http://localhost:5000/api";

const STATUS_COLORS = {
  pending:   "status-pending",
  confirmed: "status-confirmed",
  cancelled: "status-cancelled",
  completed: "status-completed",
};

export default function Admin() {
  const [appointments, setAppointments] = useState([]);
  const [stats, setStats]               = useState(null);
  const [loading, setLoading]           = useState(true);
  const [search, setSearch]             = useState("");
  const [filter, setFilter]             = useState("all");
  const [msg, setMsg]                   = useState(null);

  const fetchData = async () => {
    setLoading(true);
    try {
      const [apptRes, statsRes] = await Promise.all([
        fetch(`${API}/appointments`).then((r) => r.json()),
        fetch(`${API}/stats`).then((r) => r.json()),
      ]);
      setAppointments(apptRes.data || []);
      setStats(statsRes.data || null);
    } catch {
      setMsg({ type:"error", text:"Failed to load data. Is the backend running on port 5000?" });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchData(); }, []);

  const updateStatus = async (id, status) => {
    try {
      await fetch(`${API}/appointments/${id}`, {
        method:"PATCH",
        headers:{ "Content-Type":"application/json" },
        body: JSON.stringify({ status }),
      });
      setAppointments((prev) => prev.map((a) => a._id === id ? { ...a, status } : a));
      fetchData();
    } catch {
      alert("Failed to update status.");
    }
  };

  const deleteAppt = async (id) => {
    if (!window.confirm("Delete this appointment?")) return;
    try {
      await fetch(`${API}/appointments/${id}`, { method:"DELETE" });
      setAppointments((prev) => prev.filter((a) => a._id !== id));
      fetchData();
    } catch {
      alert("Failed to delete.");
    }
  };

  const filtered = appointments.filter((a) => {
    const matchFilter = filter === "all" || a.status === filter;
    const q = search.toLowerCase();
    const matchSearch =
      (a.patientName || "").toLowerCase().includes(q) ||
      (a.doctor      || "").toLowerCase().includes(q) ||
      (a.department  || "").toLowerCase().includes(q) ||
      (a.email       || "").toLowerCase().includes(q);
    return matchFilter && matchSearch;
  });

  const fmt = (d) => new Date(d).toLocaleDateString("en-IN", { day:"2-digit", month:"short", year:"numeric" });

  return (
    <div className="admin-page">
      <h2 className="admin-title">🛠️ Admin Dashboard</h2>
      <p className="admin-sub">Manage all hospital appointments from here.</p>

      {msg && <div className={`alert alert-${msg.type}`}>{msg.text}</div>}

      {stats && (
        <div className="stats-row">
          {[
            { label:"Total",     num: stats.total,     color:"#0d9488" },
            { label:"Pending",   num: stats.pending,   color:"#f59e0b" },
            { label:"Confirmed", num: stats.confirmed, color:"#10b981" },
            { label:"Completed", num: stats.completed, color:"#6366f1" },
            { label:"Cancelled", num: stats.cancelled, color:"#f43f5e" },
          ].map((s) => (
            <div key={s.label} className="stat-card">
              <div className="num" style={{ color: s.color }}>{s.num}</div>
              <div className="lbl">{s.label}</div>
            </div>
          ))}
        </div>
      )}

      <div style={{ display:"flex", gap:"1rem", flexWrap:"wrap", alignItems:"center", marginBottom:"1.2rem" }}>
        <input
          className="search-bar"
          style={{ margin:0 }}
          placeholder="🔍 Search patient, doctor, dept…"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <select
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
          style={{
            padding:".6rem .9rem", border:"1.5px solid var(--border)", borderRadius:"9px",
            fontSize:".92rem", background:"#fff", color:"var(--text)", cursor:"pointer",
          }}
        >
          <option value="all">All Statuses</option>
          <option value="pending">Pending</option>
          <option value="confirmed">Confirmed</option>
          <option value="completed">Completed</option>
          <option value="cancelled">Cancelled</option>
        </select>
        <button
          onClick={fetchData}
          style={{
            padding:".6rem 1.1rem", background:"var(--teal)", color:"#fff",
            border:"none", borderRadius:"9px", cursor:"pointer", fontWeight:700, fontSize:".88rem",
          }}
        >
          🔄 Refresh
        </button>
      </div>

      {loading ? (
        <div style={{ textAlign:"center", padding:"3rem", color:"var(--muted)" }}>Loading appointments…</div>
      ) : (
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>#</th><th>Patient</th><th>Contact</th><th>Doctor</th>
                <th>Department</th><th>Date</th><th>Slot</th><th>Status</th><th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.length === 0 ? (
                <tr><td colSpan={9} style={{ textAlign:"center", padding:"2rem", color:"var(--muted)" }}>No appointments found.</td></tr>
              ) : (
                filtered.map((a, i) => (
                  <tr key={a._id}>
                    <td style={{ color:"var(--muted)", fontWeight:600 }}>{i + 1}</td>
                    <td>
                      <div style={{ fontWeight:600 }}>{a.patientName}</div>
                      <div style={{ fontSize:".78rem", color:"var(--muted)" }}>{(a.reason || "").slice(0,30) || "—"}</div>
                    </td>
                    <td>
                      <div style={{ fontSize:".82rem" }}>{a.email}</div>
                      <div style={{ fontSize:".78rem", color:"var(--muted)" }}>{a.phone}</div>
                    </td>
                    <td>{a.doctor}</td>
                    <td>{a.department}</td>
                    <td>{fmt(a.date)}</td>
                    <td>{a.timeSlot}</td>
                    <td><span className={`status-badge ${STATUS_COLORS[a.status]}`}>{a.status}</span></td>
                    <td>
                      <div style={{ display:"flex", gap:".5rem", alignItems:"center" }}>
                        <select className="action-select" value={a.status} onChange={(e) => updateStatus(a._id, e.target.value)}>
                          <option value="pending">Pending</option>
                          <option value="confirmed">Confirmed</option>
                          <option value="completed">Completed</option>
                          <option value="cancelled">Cancelled</option>
                        </select>
                        <button className="delete-btn" onClick={() => deleteAppt(a._id)}>🗑</button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}