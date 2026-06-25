import { useState } from "react";

const API = "http://localhost:5000/api";

const DOCTORS_BY_DEPT = {
  Cardiology:         ["Dr. Priya Sharma", "Dr. Anjali Rao"],
  Neurology:          ["Dr. Arjun Mehta", "Dr. Kiran Reddy"],
  Orthopedics:        ["Dr. Lakshmi Nair"],
  Dentistry:          ["Dr. Ravi Kumar"],
  Ophthalmology:      ["Dr. Meena Patel"],
  "General Medicine": ["Dr. Suresh Iyer"],
};

const TIME_SLOTS = ["9:00 AM","10:00 AM","11:00 AM","12:00 PM","2:00 PM","3:00 PM","4:00 PM","5:00 PM"];

const INIT = { patientName:"", email:"", phone:"", department:"", doctor:"", date:"", timeSlot:"", reason:"" };

export default function Appointment() {
  const [form, setForm] = useState(INIT);
  const [loading, setLoading] = useState(false);
  const [msg, setMsg] = useState(null);

  const handle = (e) => {
    const { name, value } = e.target;
    setForm((prev) => {
      const updated = { ...prev, [name]: value };
      if (name === "department") updated.doctor = "";
      return updated;
    });
  };

  const submit = async (e) => {
    e.preventDefault();
    if (!form.timeSlot) { setMsg({ type:"error", text:"Please select a time slot." }); return; }
    setLoading(true); setMsg(null);
    try {
      const res = await fetch(`${API}/appointments`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message);
      setMsg({ type:"success", text:"🎉 Appointment booked! We'll confirm shortly via email." });
      setForm(INIT);
    } catch (err) {
      setMsg({ type:"error", text: err.message || "Something went wrong. Please try again." });
    } finally {
      setLoading(false);
    }
  };

  const doctors = form.department ? DOCTORS_BY_DEPT[form.department] || [] : [];
  const today = new Date().toISOString().split("T")[0];

  return (
    <div className="form-page">
      <div className="form-card">
        <div className="form-header">
          <h2>📅 Book an Appointment</h2>
          <p>Fill in the details below and our team will confirm your slot.</p>
        </div>

        {msg && <div className={`alert alert-${msg.type}`}>{msg.text}</div>}

        <form onSubmit={submit}>
          <div className="form-grid">
            <div className="form-group">
              <label>Patient Name *</label>
              <input name="patientName" value={form.patientName} onChange={handle} placeholder="Your full name" required />
            </div>

            <div className="form-group">
              <label>Email *</label>
              <input name="email" type="email" value={form.email} onChange={handle} placeholder="you@email.com" required />
            </div>

            <div className="form-group">
              <label>Phone *</label>
              <input name="phone" value={form.phone} onChange={handle} placeholder="+91 98765 43210" required />
            </div>

            <div className="form-group">
              <label>Department *</label>
              <select name="department" value={form.department} onChange={handle} required>
                <option value="">— Select department —</option>
                {Object.keys(DOCTORS_BY_DEPT).map((d) => <option key={d}>{d}</option>)}
              </select>
            </div>

            <div className="form-group">
              <label>Doctor *</label>
              <select name="doctor" value={form.doctor} onChange={handle} required disabled={!form.department}>
                <option value="">— Select doctor —</option>
                {doctors.map((d) => <option key={d}>{d}</option>)}
              </select>
            </div>

            <div className="form-group">
              <label>Appointment Date *</label>
              <input name="date" type="date" value={form.date} onChange={handle} min={today} required />
            </div>

            <div className="form-group full">
              <label>Preferred Time Slot *</label>
              <div style={{ display:"flex", flexWrap:"wrap", gap:".5rem", marginTop:".25rem" }}>
                {TIME_SLOTS.map((slot) => (
                  <button
                    key={slot} type="button"
                    onClick={() => setForm((p) => ({ ...p, timeSlot: slot }))}
                    style={{
                      padding:".4rem .9rem", borderRadius:"8px", fontSize:".85rem", fontWeight:600,
                      border:"1.5px solid",
                      borderColor: form.timeSlot === slot ? "var(--teal)" : "var(--border)",
                      background: form.timeSlot === slot ? "var(--teal)" : "#fff",
                      color: form.timeSlot === slot ? "#fff" : "var(--muted)",
                      cursor:"pointer", transition:"all .15s",
                    }}
                  >
                    {slot}
                  </button>
                ))}
              </div>
            </div>

            <div className="form-group full">
              <label>Reason for Visit</label>
              <textarea name="reason" value={form.reason} onChange={handle}
                placeholder="Briefly describe your symptoms or reason for visit…" />
            </div>
          </div>

          <button type="submit" className="submit-btn" disabled={loading}>
            {loading ? "Booking…" : "✅ Confirm Appointment"}
          </button>
        </form>
      </div>
    </div>
  );
}