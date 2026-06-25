import { useState } from "react";
import { Link } from "react-router-dom";

const DOCTORS = [
  { id: 1, name: "Dr. Priya Sharma",  dept: "Cardiology",       exp: "12 yrs", rating: "4.9", fee: "₹800", avail: "Mon, Wed, Fri", emoji: "👩‍⚕️", bg: "#fce7f3" },
  { id: 2, name: "Dr. Arjun Mehta",   dept: "Neurology",        exp: "9 yrs",  rating: "4.8", fee: "₹900", avail: "Tue, Thu, Sat", emoji: "👨‍⚕️", bg: "#ede9fe" },
  { id: 3, name: "Dr. Lakshmi Nair",  dept: "Orthopedics",      exp: "14 yrs", rating: "4.7", fee: "₹750", avail: "Mon–Fri",       emoji: "👩‍⚕️", bg: "#e0f2fe" },
  { id: 4, name: "Dr. Ravi Kumar",    dept: "Dentistry",        exp: "7 yrs",  rating: "4.9", fee: "₹600", avail: "Mon, Wed, Sat", emoji: "👨‍⚕️", bg: "#dcfce7" },
  { id: 5, name: "Dr. Meena Patel",   dept: "Ophthalmology",    exp: "11 yrs", rating: "4.8", fee: "₹700", avail: "Tue, Thu, Fri", emoji: "👩‍⚕️", bg: "#fef9c3" },
  { id: 6, name: "Dr. Suresh Iyer",   dept: "General Medicine", exp: "16 yrs", rating: "4.9", fee: "₹500", avail: "Mon–Sat",       emoji: "👨‍⚕️", bg: "#ffedd5" },
  { id: 7, name: "Dr. Anjali Rao",    dept: "Cardiology",       exp: "8 yrs",  rating: "4.7", fee: "₹850", avail: "Mon, Thu, Sat", emoji: "👩‍⚕️", bg: "#fce7f3" },
  { id: 8, name: "Dr. Kiran Reddy",   dept: "Neurology",        exp: "10 yrs", rating: "4.8", fee: "₹920", avail: "Tue, Wed, Fri", emoji: "👨‍⚕️", bg: "#ede9fe" },
];

const DEPTS = ["All", ...new Set(DOCTORS.map((d) => d.dept))];

export default function Doctors() {
  const [active, setActive] = useState("All");
  const [search, setSearch] = useState("");

  const filtered = DOCTORS.filter((d) => {
    const matchDept = active === "All" || d.dept === active;
    const matchSearch =
      d.name.toLowerCase().includes(search.toLowerCase()) ||
      d.dept.toLowerCase().includes(search.toLowerCase());
    return matchDept && matchSearch;
  });

  return (
    <div className="section">
      <h2 className="section-title">Our Doctors</h2>
      <p className="section-subtitle">Meet our team of experienced specialists dedicated to your wellbeing.</p>

      <input
        className="search-bar"
        placeholder="🔍 Search by name or department…"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <div style={{ display: "flex", gap: ".5rem", flexWrap: "wrap", marginBottom: "1.75rem" }}>
        {DEPTS.map((dept) => (
          <button
            key={dept}
            onClick={() => setActive(dept)}
            style={{
              padding: ".4rem 1rem", borderRadius: "999px", border: "1.5px solid",
              borderColor: active === dept ? "var(--teal)" : "var(--border)",
              background: active === dept ? "var(--teal)" : "#fff",
              color: active === dept ? "#fff" : "var(--muted)",
              fontWeight: 600, fontSize: ".82rem", cursor: "pointer", transition: "all .18s",
            }}
          >
            {dept}
          </button>
        ))}
      </div>

      <div className="cards-grid">
        {filtered.map((doc) => (
          <div key={doc.id} className="doctor-card">
            <div className="doctor-avatar" style={{ background: doc.bg }}>
              {doc.emoji}
            </div>
            <div className="doctor-body">
              <div className="doctor-name">{doc.name}</div>
              <span className="doctor-dept">{doc.dept}</span>
              <div className="doctor-meta">
                <span>⭐ {doc.rating}</span>
                <span>🕒 {doc.exp}</span>
                <span>💰 {doc.fee}</span>
              </div>
              <div className="doctor-avail">✅ Available: {doc.avail}</div>
              <Link
                to="/appointment"
                style={{
                  display: "block", marginTop: "1rem", textAlign: "center",
                  background: "var(--teal)", color: "#fff", padding: ".55rem",
                  borderRadius: "8px", textDecoration: "none", fontSize: ".88rem", fontWeight: 700,
                }}
              >
                Book Appointment
              </Link>
            </div>
          </div>
        ))}
      </div>

      {filtered.length === 0 && (
        <div style={{ textAlign: "center", padding: "3rem", color: "var(--muted)" }}>
          😔 No doctors found. Try a different search.
        </div>
      )}
    </div>
  );
}