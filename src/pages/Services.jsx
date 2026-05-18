import SEO from '../components/SEO';
import { Link } from 'react-router-dom';
import './Services.css';

const services = [
  {
    icon: '🌿',
    title: 'General Homeopathy',
    desc: 'Comprehensive homeopathic consultations for acute illnesses, infections, fever, cold, flu, and general health concerns for all age groups.',
    conditions: ['Fever', 'Cold & Flu', 'Infections', 'Digestive Issues'],
  },
  {
    icon: '🔬',
    title: 'Chronic Disease Management',
    desc: 'In-depth treatment plans for long-standing chronic conditions that have not responded well to conventional treatments.',
    conditions: ['Arthritis', 'Thyroid', 'Diabetes Support', 'Hypertension'],
  },
  {
    icon: '👶',
    title: 'Pediatric Homeopathy',
    desc: 'Gentle, safe, and effective homeopathic care for infants and children. Ideal for recurring ailments without side effects.',
    conditions: ['Teething', 'Colic', 'Bed-wetting', 'ADHD'],
  },
  {
    icon: '🧴',
    title: 'Skin Disorders',
    desc: 'Constitutional treatment for skin diseases that addresses the root cause and provides long-lasting clear skin.',
    conditions: ['Eczema', 'Psoriasis', 'Acne', 'Urticaria'],
  },
  {
    icon: '🫁',
    title: 'Respiratory & Allergy',
    desc: 'Effective homeopathic treatment to desensitise allergic responses and strengthen respiratory immunity.',
    conditions: ['Asthma', 'Allergic Rhinitis', 'Sinusitis', 'Hay Fever'],
  },
  {
    icon: '🧠',
    title: 'Mental & Emotional Wellness',
    desc: 'Holistic management of stress, anxiety, depression, and emotional imbalances through individualised constitutional remedies.',
    conditions: ['Anxiety', 'Depression', 'Insomnia', 'Stress'],
  },
  {
    icon: '👩',
    title: "Women's Health",
    desc: 'Specialised care for hormonal imbalances, menstrual disorders, PCOD/PCOS, and menopausal symptoms.',
    conditions: ['PCOD/PCOS', 'Irregular Periods', 'Menopause', 'Fibroids'],
  },
  {
    icon: '🦴',
    title: 'Joint & Musculoskeletal',
    desc: 'Natural treatment for joint pains, arthritis, and musculoskeletal complaints without dependency on painkillers.',
    conditions: ['Osteoarthritis', 'Rheumatoid Arthritis', 'Back Pain', 'Gout'],
  },
  {
    icon: '💇',
    title: 'Hair & Scalp Disorders',
    desc: 'Homeopathic treatment addresses underlying causes of hair loss, dandruff, and scalp conditions from within.',
    conditions: ['Alopecia', 'Hair Fall', 'Dandruff', 'Premature Greying'],
  },
];

export default function Services() {
  return (
    <>
      <SEO
        title="Homeopathic Services – What We Treat"
        description="Explore our homeopathic services: chronic disease management, pediatric care, skin disorders, allergies, women's health, mental wellness and more. Natural healing for all."
        canonical="/services"
      />

      <div className="page-hero">
        <div className="container">
          <span className="badge">Our Services</span>
          <h1>Comprehensive Homeopathic Care</h1>
          <p>From acute conditions to deep chronic diseases — we have you covered naturally.</p>
        </div>
      </div>

      <section className="section">
        <div className="container">
          <div className="services-grid">
            {services.map(({ icon, title, desc, conditions }) => (
              <article key={title} className="service-card card">
                <div className="service-icon">{icon}</div>
                <h2>{title}</h2>
                <p>{desc}</p>
                <div className="service-tags">
                  {conditions.map((c) => (
                    <span key={c} className="service-tag">{c}</span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* How We Work */}
      <section className="section section-alt">
        <div className="container">
          <span className="badge">Our Process</span>
          <h2 className="section-title">How a Consultation Works</h2>
          <p className="section-subtitle">We follow a thorough, patient-centred process for every case.</p>
          <div className="process-steps">
            {[
              { step: '01', title: 'Detailed Case Taking', desc: 'We spend 45–60 minutes understanding your complete health history, lifestyle, and symptoms.' },
              { step: '02', title: 'Individualized Analysis', desc: 'Your case is analysed holistically — physical, mental, and emotional aspects together.' },
              { step: '03', title: 'Prescription', desc: 'A personalised homeopathic remedy is selected matching your unique constitution.' },
              { step: '04', title: 'Follow-up & Monitoring', desc: 'Regular follow-ups track your progress and adjust treatment for optimal results.' },
            ].map(({ step, title, desc }) => (
              <div key={step} className="process-step">
                <div className="step-number">{step}</div>
                <div>
                  <h3>{title}</h3>
                  <p>{desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="cta-banner" style={{ padding: '56px 0' }}>
        <div className="container" style={{ textAlign: 'center' }}>
          <h2 style={{ fontSize: '1.8rem', marginBottom: '12px' }}>Not Sure Which Service You Need?</h2>
          <p style={{ opacity: 0.85, marginBottom: '28px' }}>Book a consultation — our doctor will guide you to the right treatment path.</p>
          <Link to="/contact" className="btn btn-white">Book Free Consultation</Link>
        </div>
      </section>
    </>
  );
}
