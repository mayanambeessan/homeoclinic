import SEO from '../components/SEO';
import { Link } from 'react-router-dom';
import './About.css';

const qualifications = [
  'BHMS – Bachelor of Homeopathic Medicine & Surgery',
  'MD (Homeopathy) – Specialisation in Chronic Diseases',
  'Member, Council of Homeopathic Medicine',
  '20+ Years of Clinical Experience',
];

const values = [
  { icon: '❤️', title: 'Compassion', desc: 'Every patient is treated with empathy, dignity, and genuine care.' },
  { icon: '🔬', title: 'Scientific Approach', desc: 'Evidence-informed homeopathy grounded in classical principles.' },
  { icon: '🌿', title: 'Holistic Care', desc: 'We treat mind, body, and spirit — not just the disease.' },
  { icon: '🤝', title: 'Patient Trust', desc: 'Transparent communication and honest guidance every step of the way.' },
];

export default function About() {
  return (
    <>
      <SEO
        title="About Our Homeopathic Doctor"
        description="Meet our experienced homeopathic doctor with 20+ years of practice. BHMS, MD (Homeopathy) — dedicated to natural healing for chronic diseases and family care."
        canonical="/about"
      />

      <div className="page-hero">
        <div className="container">
          <span className="badge">About Us</span>
          <h1>Dedicated to Natural, Holistic Healing</h1>
          <p>Two decades of compassionate homeopathic care for thousands of families.</p>
        </div>
      </div>

      {/* Doctor Profile */}
      <section className="section">
        <div className="container doctor-grid">
          <div className="doctor-avatar-wrap" aria-hidden="true">
            <div className="doctor-avatar">
              <span>👨‍⚕️</span>
            </div>
            <div className="doctor-badge-card">
              <div className="doctor-badge-value">20+</div>
              <div className="doctor-badge-label">Years Experience</div>
            </div>
          </div>
          <div className="doctor-info">
            <span className="badge">Our Doctor</span>
            <h2 className="section-title">Dr. [Doctor Name]</h2>
            <p className="doctor-title">Chief Homeopathic Physician, Homeo Clinic</p>
            <p className="doctor-desc">
              With over 20 years of dedicated practice, Dr. [Doctor Name] has helped thousands of patients
              find lasting relief through classical homeopathy. Known for an in-depth case-taking approach
              and individualized treatment plans, the doctor brings both scientific rigor and genuine compassion
              to every consultation.
            </p>
            <p className="doctor-desc">
              Specialising in chronic conditions including skin disorders, autoimmune diseases, hormonal imbalances,
              and mental health, the clinic has built a reputation for results that conventional medicine often
              struggles to deliver.
            </p>
            <h3>Qualifications</h3>
            <ul className="qual-list">
              {qualifications.map((q) => (
                <li key={q}>✅ {q}</li>
              ))}
            </ul>
            <Link to="/contact" className="btn btn-primary" style={{ marginTop: '24px' }}>
              Book a Consultation
            </Link>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="section section-alt">
        <div className="container">
          <span className="badge">Our Values</span>
          <h2 className="section-title">What We Stand For</h2>
          <p className="section-subtitle">Our practice is built on these core principles that guide every patient interaction.</p>
          <div className="grid-4">
            {values.map(({ icon, title, desc }) => (
              <div key={title} className="card value-card">
                <div className="value-icon">{icon}</div>
                <h3>{title}</h3>
                <p>{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Homeopathy */}
      <section className="section">
        <div className="container">
          <div className="grid-2 about-homeo-grid">
            <div>
              <span className="badge">About Homeopathy</span>
              <h2 className="section-title">What Is Homeopathy?</h2>
              <p style={{ color: 'var(--text-light)', lineHeight: 1.8, marginBottom: '16px' }}>
                Homeopathy is a 200-year-old system of medicine based on the principle of "like cures like" —
                a substance that causes symptoms in a healthy person can cure similar symptoms in a sick person
                when highly diluted.
              </p>
              <p style={{ color: 'var(--text-light)', lineHeight: 1.8, marginBottom: '16px' }}>
                Homeopathic medicines are prepared through a process of successive dilutions and succussion
                (vigorous shaking), making them safe, non-toxic, and free from side effects.
              </p>
              <p style={{ color: 'var(--text-light)', lineHeight: 1.8 }}>
                It treats the whole person — physical, emotional, and mental — not just the presenting complaint,
                leading to deep and lasting healing.
              </p>
            </div>
            <div className="homeo-points">
              {[
                { icon: '✅', text: 'Safe for infants, children, pregnant women & elderly' },
                { icon: '✅', text: 'No side effects or dependency' },
                { icon: '✅', text: 'Treats acute & chronic conditions' },
                { icon: '✅', text: 'Addresses root cause, not just symptoms' },
                { icon: '✅', text: 'Can be used alongside conventional medicine' },
                { icon: '✅', text: 'Recognised by WHO as a leading complementary medicine' },
              ].map(({ icon, text }) => (
                <div key={text} className="homeo-point">
                  <span>{icon}</span>
                  <p>{text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
