import { Link } from 'react-router-dom';
import SEO from '../components/SEO';
import './Home.css';

const homeSchema = {
  '@context': 'https://schema.org',
  '@type': 'MedicalClinic',
  name: 'Homeo Clinic',
  description: 'Expert homeopathic treatment for chronic diseases, skin disorders, allergies and more.',
  url: 'https://homeoclinic.in',
  telephone: '+91-99999-99999',
  address: {
    '@type': 'PostalAddress',
    streetAddress: '123 Main Street',
    addressLocality: 'Your City',
    addressCountry: 'IN',
  },
  openingHours: 'Mo-Sa 09:00-19:00',
  medicalSpecialty: 'Homeopathy',
};

const stats = [
  { value: '20+', label: 'Years Experience' },
  { value: '10K+', label: 'Patients Healed' },
  { value: '500+', label: 'Diseases Treated' },
  { value: '98%', label: 'Patient Satisfaction' },
];

const highlights = [
  {
    icon: '🌿',
    title: 'Natural Remedies',
    desc: 'Pure, safe homeopathic medicines with zero side effects for all age groups.',
  },
  {
    icon: '🔬',
    title: 'Root Cause Treatment',
    desc: 'We treat the underlying cause, not just symptoms, for lasting recovery.',
  },
  {
    icon: '👨‍👩‍👧‍👦',
    title: 'Family Care',
    desc: 'Trusted care for infants, children, adults, and the elderly under one roof.',
  },
  {
    icon: '💊',
    title: 'Constitutional Treatment',
    desc: 'Individualized medicine based on your unique physical and mental constitution.',
  },
  {
    icon: '🏥',
    title: 'Chronic Disease Focus',
    desc: 'Specialized expertise in managing long-standing chronic conditions effectively.',
  },
  {
    icon: '🤝',
    title: 'Personalised Consultation',
    desc: 'Unhurried, in-depth consultations ensuring every concern is addressed.',
  },
];

const conditions = [
  'Skin Diseases', 'Allergies', 'Asthma', 'Arthritis',
  'Migraine', 'Thyroid', 'PCOD/PCOS', 'Hair Fall',
  'Kidney Stones', 'Diabetes Support', 'Depression', 'IBS',
];

export default function Home() {
  return (
    <>
      <SEO
        title="Best Homeopathic Clinic – Natural Healing"
        description="Homeo Clinic offers expert homeopathic treatment for chronic diseases, skin disorders, allergies, PCOD, migraine and more. 20+ years of trusted natural healing."
        canonical="/"
        schema={homeSchema}
      />

      {/* Hero */}
      <section className="hero" aria-label="Welcome to Homeo Clinic">
        <div className="container hero-inner">
          <div className="hero-content">
            <span className="badge">Homeopathic Clinic</span>
            <h1>Gentle Healing,<br /><span>Natural Living</span></h1>
            <p>
              Experience holistic homeopathic care that treats the root cause — not just symptoms.
              Safe, natural, and effective treatment for the whole family.
            </p>
            <div className="hero-actions">
              <Link to="/contact" className="btn btn-primary">Book Appointment</Link>
              <Link to="/services" className="btn btn-outline">Explore Services</Link>
            </div>
          </div>
          <div className="hero-visual" aria-hidden="true">
            <div className="hero-card">
              <div className="hero-card-icon">⚕️</div>
              <p className="hero-card-title">Trusted Homeopathic Care</p>
              <p className="hero-card-sub">20+ Years · 10,000+ Patients</p>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="stats-bar" aria-label="Clinic statistics">
        <div className="container stats-grid">
          {stats.map(({ value, label }) => (
            <div key={label} className="stat-item">
              <span className="stat-value">{value}</span>
              <span className="stat-label">{label}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="section" aria-labelledby="why-heading">
        <div className="container">
          <span className="badge">Why Choose Us</span>
          <h2 className="section-title" id="why-heading">Healthcare the Natural Way</h2>
          <p className="section-subtitle">
            We blend classical homeopathy with modern diagnostic understanding to deliver effective, lasting results.
          </p>
          <div className="grid-3">
            {highlights.map(({ icon, title, desc }) => (
              <div key={title} className="card highlight-card">
                <div className="highlight-icon">{icon}</div>
                <h3>{title}</h3>
                <p>{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Conditions */}
      <section className="section section-alt" aria-labelledby="conditions-heading">
        <div className="container">
          <span className="badge">What We Treat</span>
          <h2 className="section-title" id="conditions-heading">Common Conditions We Heal</h2>
          <p className="section-subtitle">
            Our homeopathic treatments cover a wide range of acute and chronic conditions.
          </p>
          <div className="conditions-grid">
            {conditions.map((c) => (
              <Link to="/diseases" key={c} className="condition-tag">{c}</Link>
            ))}
          </div>
          <div style={{ marginTop: '32px' }}>
            <Link to="/diseases" className="btn btn-primary">View All Diseases Treated →</Link>
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="cta-banner" aria-label="Book appointment">
        <div className="container cta-inner">
          <div>
            <h2>Ready to Start Your Healing Journey?</h2>
            <p>Consult our experienced homeopathic doctor today. Safe, natural, and personalised care awaits you.</p>
          </div>
          <div className="cta-actions">
            <Link to="/contact" className="btn btn-white">Book Appointment</Link>
            <a href="tel:+919999999999" className="btn btn-outline-white">📞 Call Now</a>
          </div>
        </div>
      </section>

      {/* Testimonial Snippet */}
      <section className="section" aria-labelledby="testimonial-heading">
        <div className="container">
          <span className="badge">Patient Stories</span>
          <h2 className="section-title" id="testimonial-heading">What Our Patients Say</h2>
          <div className="grid-3">
            {[
              { name: 'Priya R.', text: 'After years of suffering from chronic migraines, homeopathy finally gave me lasting relief. Highly recommend!', rating: 5 },
              { name: 'Ramesh K.', text: 'My son\'s recurring allergies are completely gone after the treatment. The doctor is very patient and thorough.', rating: 5 },
              { name: 'Sunita M.', text: 'I was sceptical at first, but the treatment for my thyroid condition has been remarkable. Natural and effective!', rating: 5 },
            ].map(({ name, text, rating }) => (
              <div key={name} className="card testimonial-card">
                <div className="stars">{'★'.repeat(rating)}</div>
                <p className="testimonial-text">"{text}"</p>
                <p className="testimonial-name">— {name}</p>
              </div>
            ))}
          </div>
          <div style={{ marginTop: '32px' }}>
            <Link to="/testimonials" className="btn btn-outline">Read More Testimonials →</Link>
          </div>
        </div>
      </section>
    </>
  );
}
