import { Link } from "react-router-dom";

const services = [
  { icon: "❤️", title: "Cardiology", desc: "Expert heart care with advanced diagnostics and minimally invasive treatments." },
  { icon: "🧠", title: "Neurology", desc: "Comprehensive brain and nervous system care from our specialist team." },
  { icon: "🦷", title: "Dentistry", desc: "Modern dental care – from routine cleanings to full smile makeovers." },
  { icon: "👁️", title: "Ophthalmology", desc: "State-of-the-art eye care including LASIK and cataract surgery." },
  { icon: "🦴", title: "Orthopedics", desc: "Joint replacement, sports injuries, and spine care under one roof." },
  { icon: "🩺", title: "General Medicine", desc: "Routine check-ups, preventive care, and chronic disease management." },
];

const steps = [
  { num: "01", title: "Choose a Doctor", desc: "Browse our specialist roster and pick the right doctor for you." },
  { num: "02", title: "Book Your Slot", desc: "Select a convenient date and time that works with your schedule." },
  { num: "03", title: "Visit & Heal", desc: "Arrive at the clinic and let our team take care of the rest." },
];

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="hero-tag">🏥 Your Trusted Healthcare Partner</div>
        <h1>World-Class Care,<br />Right in Your City</h1>
        <p>Expert doctors, modern facilities, and compassionate care — all in one place. Book your appointment in under 2 minutes.</p>
        <div className="hero-btns">
          <Link to="/appointment" className="btn-primary">📅 Book Appointment</Link>
          <Link to="/doctors" className="btn-outline">Meet Our Doctors →</Link>
        </div>
      </section>

      <div className="stat-strip">
        {[
          { num: "50+", label: "Specialist Doctors" },
          { num: "20k+", label: "Happy Patients" },
          { num: "15+", label: "Departments" },
          { num: "24/7", label: "Emergency Care" },
        ].map((s) => (
          <div key={s.label} className="stat-item">
            <div className="stat-num">{s.num}</div>
            <div className="stat-label">{s.label}</div>
          </div>
        ))}
      </div>

      <div className="section">
        <h2 className="section-title">Our Specialities</h2>
        <p className="section-subtitle">Expert departments covering all your health needs.</p>
        <div className="cards-grid">
          {services.map((s) => (
            <div key={s.title} className="card">
              <div className="card-icon">{s.icon}</div>
              <h3>{s.title}</h3>
              <p>{s.desc}</p>
            </div>
          ))}
        </div>
      </div>

      <div style={{ background: "#e6fdf9", padding: "3.5rem 2rem" }}>
        <div style={{ maxWidth: "1100px", margin: "0 auto" }}>
          <h2 className="section-title">How It Works</h2>
          <p className="section-subtitle">Three simple steps to better health.</p>
          <div className="cards-grid">
            {steps.map((s) => (
              <div key={s.num} className="card" style={{ borderTop: "4px solid var(--teal)" }}>
                <div style={{ fontSize: "2rem", fontWeight: 900, color: "var(--teal)", opacity: 0.25, marginBottom: ".5rem" }}>{s.num}</div>
                <h3>{s.title}</h3>
                <p>{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div style={{ background: "linear-gradient(135deg,#0d9488,#0891b2)", padding: "3rem 2rem", textAlign: "center", color: "#fff" }}>
        <h2 style={{ fontSize: "1.7rem", fontWeight: 800, marginBottom: ".6rem" }}>Ready to feel better?</h2>
        <p style={{ opacity: .88, marginBottom: "1.5rem" }}>Join thousands of patients who trust MedCare for their health journey.</p>
        <Link to="/appointment" className="btn-primary">Get Started Today</Link>
      </div>
    </>
  );
}