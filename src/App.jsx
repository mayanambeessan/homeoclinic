import { HelmetProvider, Helmet } from 'react-helmet-async';
import { useState } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import './App.css';

/* ─── data ──────────────────────────────────────── */
const highlights = [
  { icon: '🌿', title: 'Natural Remedies', desc: 'Pure, safe homeopathic medicines with zero side effects for all age groups.' },
  { icon: '🔬', title: 'Root Cause Treatment', desc: 'We treat the underlying cause, not just symptoms, for lasting recovery.' },
  { icon: '👨‍👩‍👧‍👦', title: 'Family Care', desc: 'Trusted care for infants, children, adults, and the elderly under one roof.' },
  { icon: '💊', title: 'Constitutional Treatment', desc: 'Individualised medicine based on your unique physical and mental constitution.' },
  { icon: '🏥', title: 'Chronic Disease Focus', desc: 'Specialised expertise in managing long-standing chronic conditions effectively.' },
  { icon: '🤝', title: 'Personalised Consultation', desc: 'Unhurried, in-depth consultations ensuring every concern is addressed.' },
];

const services = [
  { icon: '🌿', title: 'General Homeopathy', desc: 'Comprehensive consultations for acute illnesses, infections, fever, cold, and general health.', tags: ['Fever', 'Cold & Flu', 'Infections', 'Digestive Issues'] },
  { icon: '🔬', title: 'Chronic Disease Management', desc: 'In-depth treatment plans for long-standing chronic conditions.', tags: ['Arthritis', 'Thyroid', 'Diabetes Support', 'Hypertension'] },
  { icon: '👶', title: 'Pediatric Homeopathy', desc: 'Gentle, safe care for infants and children without side effects.', tags: ['Teething', 'Colic', 'Bed-wetting', 'ADHD'] },
  { icon: '🧴', title: 'Skin Disorders', desc: 'Constitutional treatment addressing the root cause for long-lasting clear skin.', tags: ['Eczema', 'Psoriasis', 'Acne', 'Urticaria'] },
  { icon: '🫁', title: 'Respiratory & Allergy', desc: 'Treatment to desensitise allergic responses and strengthen respiratory immunity.', tags: ['Asthma', 'Rhinitis', 'Sinusitis', 'Hay Fever'] },
  { icon: '🧠', title: 'Mental & Emotional Wellness', desc: 'Holistic management of stress, anxiety, and depression through constitutional remedies.', tags: ['Anxiety', 'Depression', 'Insomnia', 'Stress'] },
  { icon: '👩', title: "Women's Health", desc: 'Specialised care for hormonal imbalances, PCOD/PCOS, and menstrual disorders.', tags: ['PCOD/PCOS', 'Irregular Periods', 'Menopause', 'Fibroids'] },
  { icon: '🦴', title: 'Joint & Musculoskeletal', desc: 'Natural treatment for joint pains and arthritis without dependency on painkillers.', tags: ['Osteoarthritis', 'Rheumatoid Arthritis', 'Back Pain', 'Gout'] },
  { icon: '💇', title: 'Hair & Scalp Disorders', desc: 'Homeopathic treatment for hair loss, dandruff, and scalp conditions from within.', tags: ['Alopecia', 'Hair Fall', 'Dandruff', 'Premature Greying'] },
];

const diseaseCategories = [
  { icon: '🧴', cat: 'Skin Diseases', list: ['Eczema', 'Psoriasis', 'Acne', 'Urticaria', 'Vitiligo', 'Warts', 'Fungal Infections', 'Seborrhoeic Dermatitis'] },
  { icon: '🫁', cat: 'Respiratory', list: ['Asthma', 'Allergic Rhinitis', 'Chronic Sinusitis', 'Tonsillitis', 'Bronchitis', 'Frequent Cold', 'Hay Fever', 'Nasal Polyps'] },
  { icon: '🫃', cat: 'Digestive', list: ['IBS', 'Acid Reflux / GERD', 'Constipation', 'Piles', 'Gastritis', 'Colitis', 'Liver Disorders', 'Worm Infestations'] },
  { icon: '👩', cat: "Women's Health", list: ['PCOD / PCOS', 'Irregular Periods', 'Dysmenorrhoea', 'Uterine Fibroids', 'Leucorrhoea', 'Menopause', 'Infertility Support', 'PMS'] },
  { icon: '🦴', cat: 'Joints & Bones', list: ['Osteoarthritis', 'Rheumatoid Arthritis', 'Gout', 'Back Pain / Sciatica', 'Cervical Spondylosis', 'Frozen Shoulder', 'Ankylosing Spondylitis', 'Osteoporosis'] },
  { icon: '🧠', cat: 'Mental Health', list: ['Anxiety', 'Depression', 'Insomnia', 'Migraine', 'OCD', 'Panic Attacks', 'ADHD', 'Stress & Burnout'] },
  { icon: '⚗️', cat: 'Endocrine & Metabolic', list: ['Hypothyroidism', 'Hyperthyroidism', 'Diabetes Support', 'Obesity', 'Adrenal Fatigue', 'High Cholesterol', 'Hormonal Imbalance', 'Anaemia'] },
  { icon: '🫘', cat: 'Kidney & Urinary', list: ['Kidney Stones', 'UTI', 'Chronic Nephritis', 'Bed-wetting', 'Prostate Problems', 'Cystitis', 'Recurrent UTI', 'Renal Calculi'] },
  { icon: '👶', cat: 'Paediatric', list: ['Recurrent Colds', 'Tonsillitis', 'Bed-wetting', 'Teething', 'Colic', 'Growth Issues', 'Worm Infestation', 'Behavioural Issues'] },
];

const testimonials = [
  { name: 'Priya R.', loc: 'Chennai', cond: 'Chronic Migraine', text: 'After years of migraines, homeopathy finally gave me lasting relief. Completely migraine-free after 4 months!' },
  { name: 'Ramesh K.', loc: 'Bangalore', cond: 'Allergic Rhinitis', text: "My son's year-round allergies resolved completely within 6 months. The doctor is very patient and thorough." },
  { name: 'Sunita M.', loc: 'Mumbai', cond: 'Hypothyroidism', text: 'My thyroid levels have normalised. I feel healthier and more energetic than ever before in my life.' },
  { name: 'Arjun N.', loc: 'Kochi', cond: 'Psoriasis', text: 'Severe psoriasis for 8 years — 90% clear after 6 months of homeopathic treatment. Truly remarkable!' },
  { name: 'Deepa I.', loc: 'Coimbatore', cond: 'PCOD', text: 'My cycle regulated within 3 months and I lost 5 kg naturally. Very understanding and patient doctor.' },
  { name: 'Suresh B.', loc: 'Hyderabad', cond: 'Kidney Stones', text: '7mm kidney stones passed naturally within 2 months. No surgery needed! Absolutely life-changing.' },
];

const schema = {
  '@context': 'https://schema.org',
  '@type': 'MedicalClinic',
  name: 'Homeo Clinic',
  description: 'Expert homeopathic treatment for chronic diseases, skin disorders, allergies and more.',
  url: 'https://homeoclinic.in',
  telephone: '+91-99999-99999',
  address: { '@type': 'PostalAddress', streetAddress: '123 Main Street', addressLocality: 'Your City', addressCountry: 'IN' },
  openingHours: 'Mo-Sa 09:00-19:00',
  medicalSpecialty: 'Homeopathy',
};

/* ─── contact form ──────────────────────────────── */
function ContactForm() {
  const [form, setForm] = useState({ name: '', phone: '', email: '', condition: '', message: '' });
  const [submitted, setSubmitted] = useState(false);
  const change = e => setForm({ ...form, [e.target.name]: e.target.value });

  if (submitted) return (
    <div className="form-success" role="status">
      <span>✅</span>
      <h3>Thank you, {form.name}!</h3>
      <p>We've received your request and will contact you shortly to confirm your appointment.</p>
    </div>
  );

  return (
    <form onSubmit={e => { e.preventDefault(); setSubmitted(true); }} className="contact-form" noValidate>
      <div className="form-group">
        <label htmlFor="name">Full Name *</label>
        <input type="text" id="name" name="name" value={form.name} onChange={change} required placeholder="Your full name" />
      </div>
      <div className="form-row">
        <div className="form-group">
          <label htmlFor="phone">Phone *</label>
          <input type="tel" id="phone" name="phone" value={form.phone} onChange={change} required placeholder="+91 XXXXX XXXXX" />
        </div>
        <div className="form-group">
          <label htmlFor="email">Email</label>
          <input type="email" id="email" name="email" value={form.email} onChange={change} placeholder="your@email.com" />
        </div>
      </div>
      <div className="form-group">
        <label htmlFor="condition">Health Concern</label>
        <input type="text" id="condition" name="condition" value={form.condition} onChange={change} placeholder="e.g. Migraine, Skin problem, PCOD…" />
      </div>
      <div className="form-group">
        <label htmlFor="message">Message</label>
        <textarea id="message" name="message" value={form.message} onChange={change} rows={4} placeholder="Tell us about your concern or preferred appointment time…" />
      </div>
      <button type="submit" className="btn btn-primary btn-block">Request Appointment →</button>
    </form>
  );
}

/* ─── main ──────────────────────────────────────── */
export default function App() {
  function scrollTo(id) {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  }

  return (
    <HelmetProvider>
      <Helmet>
        <title>Homeo Clinic – Gentle Healing, Natural Living</title>
        <meta name="description" content="Expert homeopathic treatment for chronic diseases, skin disorders, allergies, PCOD, migraine and more. 20+ years of trusted natural healing." />
        <meta name="robots" content="index, follow" />
        <link rel="canonical" href="https://homeoclinic.in/" />
        <meta property="og:title" content="Homeo Clinic – Gentle Healing, Natural Living" />
        <meta property="og:description" content="Expert homeopathic treatment for chronic diseases, skin disorders, allergies, PCOD, migraine and more." />
        <meta property="og:type" content="website" />
        <script type="application/ld+json">{JSON.stringify(schema)}</script>
      </Helmet>

      <a href="#main-content" className="skip-link">Skip to main content</a>
      <Header />

      <main id="main-content">

        {/* ── HERO ─────────────────────────────── */}
        <section id="home" className="hero">
          <div className="container hero-inner">
            <div className="hero-content">
              <div className="hero-eyebrow">Homeopathic Clinic</div>
              <h1>
                Gentle Healing,<br />
                <span className="hero-gradient">Natural Living</span>
              </h1>
              <p>Experience holistic homeopathic care that treats the root cause — not just symptoms. Safe, natural, and effective treatment for the whole family.</p>
              <div className="hero-actions">
                <button className="btn btn-primary" onClick={() => scrollTo('contact')}>
                  Book Appointment →
                </button>
                <button className="btn-hero-outline" onClick={() => scrollTo('services')}>
                  Explore Services
                </button>
              </div>
              <div className="hero-trust">
                <div className="hero-trust-avatars">
                  {['P','R','S','A','D'].map(l => <div key={l} className="hero-trust-avatar">{l}</div>)}
                </div>
                <div className="hero-trust-text">
                  <strong>10,000+ happy patients</strong>
                  Trusted for over 20 years
                </div>
              </div>
            </div>

            <div className="hero-visual" aria-hidden="true">
              <div className="hero-glass-card">
                <div className="hero-card-icon-wrap">⚕️</div>
                <h3>Trusted Homeopathic Care</h3>
                <p>Classical homeopathy with modern diagnostic insight</p>
                <div className="hero-card-stats">
                  {[['20+','Years Exp.'],['10K+','Patients'],['500+','Conditions'],['98%','Satisfaction']].map(([v,l]) => (
                    <div key={l} className="hero-card-stat">
                      <span className="hero-card-stat-value">{v}</span>
                      <span className="hero-card-stat-label">{l}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ── STATS ────────────────────────────── */}
        <div className="stats-bar" aria-label="Clinic statistics">
          <div className="container stats-grid">
            {[['20+','Years Experience'],['10K+','Patients Healed'],['500+','Diseases Treated'],['98%','Patient Satisfaction']].map(([v,l]) => (
              <div key={l} className="stat-item">
                <span className="stat-value">{v}</span>
                <span className="stat-label">{l}</span>
              </div>
            ))}
          </div>
        </div>

        {/* ── ABOUT ────────────────────────────── */}
        <section id="about" className="section section-alt" aria-labelledby="about-heading">
          <div className="container">
            <div className="about-grid">
              <div className="about-visual">
                <div className="about-avatar"><span>👨‍⚕️</span></div>
                <div className="about-exp-badge">
                  <span className="about-exp-value">20+</span>
                  <span className="about-exp-label">Years Exp.</span>
                </div>
                <div className="about-rating">
                  <span className="about-rating-stars">★★★★★</span>
                  <span className="about-rating-text">4.9 / 5</span>
                </div>
              </div>

              <div>
                <div className="section-label">About Our Doctor</div>
                <h2 className="section-title" id="about-heading">
                  Dr. [Doctor Name]<br />
                  <span>Chief Homeopathic Physician</span>
                </h2>
                <p className="about-title">Homeo Clinic · 20+ Years of Practice</p>
                <p className="about-desc">With over 20 years of dedicated practice, Dr. [Doctor Name] has helped thousands of patients find lasting relief through classical homeopathy. Known for an in-depth case-taking approach and individualised treatment plans, bringing both scientific rigour and genuine compassion to every consultation.</p>
                <p className="about-desc">Specialising in chronic conditions including skin disorders, autoimmune diseases, hormonal imbalances, and mental health — delivering results where conventional medicine often struggles.</p>
                <ul className="qual-list">
                  {['BHMS – Bachelor of Homeopathic Medicine & Surgery','MD (Homeopathy) – Chronic Disease Specialisation','Member, Council of Homeopathic Medicine','20+ Years of Clinical Practice'].map(q => (
                    <li key={q}><span>✅</span>{q}</li>
                  ))}
                </ul>
                <div className="about-pills">
                  {[['❤️','Compassionate'],['🔬','Scientific'],['🌿','Holistic'],['🤝','Patient-First']].map(([icon,val]) => (
                    <div key={val} className="about-pill"><span>{icon}</span>{val}</div>
                  ))}
                </div>
                <div style={{ marginTop: '28px' }}>
                  <button className="btn btn-primary" onClick={() => scrollTo('contact')}>Book a Consultation</button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ── WHY US ───────────────────────────── */}
        <section className="section" aria-labelledby="why-heading">
          <div className="container">
            <div className="section-label">Why Choose Us</div>
            <h2 className="section-title" id="why-heading">
              Healthcare <span>the Natural Way</span>
            </h2>
            <p className="section-subtitle">We blend classical homeopathy with modern diagnostic understanding to deliver effective, lasting results.</p>
            <div className="why-grid">
              {highlights.map(({ icon, title, desc }) => (
                <div key={title} className="highlight-card">
                  <div className="highlight-icon-wrap">{icon}</div>
                  <h3>{title}</h3>
                  <p>{desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── SERVICES ─────────────────────────── */}
        <section id="services" className="section section-alt" aria-labelledby="services-heading">
          <div className="container">
            <div className="section-label">Our Services</div>
            <h2 className="section-title" id="services-heading">
              Comprehensive <span>Homeopathic Care</span>
            </h2>
            <p className="section-subtitle">From acute conditions to deep chronic diseases — we have you covered naturally.</p>
            <div className="services-grid">
              {services.map(({ icon, title, desc, tags }) => (
                <article key={title} className="card service-card">
                  <div className="service-icon-wrap">{icon}</div>
                  <h3>{title}</h3>
                  <p>{desc}</p>
                  <div className="service-tags">
                    {tags.map(t => <span key={t} className="service-tag">{t}</span>)}
                  </div>
                </article>
              ))}
            </div>

            <div className="process-wrap">
              <h3 className="process-heading">How a Consultation Works</h3>
              <div className="process-steps">
                {[
                  ['01','Detailed Case Taking','45–60 minutes understanding your complete health history, lifestyle, and symptoms.'],
                  ['02','Individualised Analysis','Your case is analysed holistically — physical, mental, and emotional aspects together.'],
                  ['03','Prescription','A personalised homeopathic remedy selected matching your unique constitution.'],
                  ['04','Follow-up & Monitoring','Regular follow-ups track progress and adjust treatment for optimal results.'],
                ].map(([step, title, desc]) => (
                  <div key={step} className="process-step">
                    <span className="step-number">{step}</span>
                    <h4>{title}</h4>
                    <p>{desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ── DISEASES ─────────────────────────── */}
        <section id="diseases" className="section" aria-labelledby="diseases-heading">
          <div className="container">
            <div className="section-label">Diseases Treated</div>
            <h2 className="section-title" id="diseases-heading">
              500+ Conditions <span>Treated Naturally</span>
            </h2>
            <p className="section-subtitle">Our clinic successfully treats hundreds of acute and chronic conditions. If you don't see yours — contact us.</p>
            <div className="diseases-grid">
              {diseaseCategories.map(({ icon, cat, list }) => (
                <article key={cat} className="disease-card">
                  <div className="disease-cat-header">
                    <div className="disease-cat-icon">{icon}</div>
                    <h3>{cat}</h3>
                  </div>
                  <ul className="disease-list">
                    {list.map(d => (
                      <li key={d}>
                        <span className="disease-dot" aria-hidden="true" />
                        {d}
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ── TESTIMONIALS ─────────────────────── */}
        <section id="testimonials" className="section section-alt" aria-labelledby="testi-heading">
          <div className="container">
            <div className="section-label">Patient Stories</div>
            <h2 className="section-title" id="testi-heading">
              Real Results, <span>Real People</span>
            </h2>
            <p className="section-subtitle">Thousands of patients have found lasting relief through our homeopathic care.</p>

            <div className="testi-stats">
              {[['10,000+','Patients Treated'],['98%','Satisfaction Rate'],['500+','Reviews'],['4.9 ★','Average Rating']].map(([v,l]) => (
                <div key={l} className="testi-stat">
                  <span className="testi-stat-value">{v}</span>
                  <span className="testi-stat-label">{l}</span>
                </div>
              ))}
            </div>

            <div className="testi-grid">
              {testimonials.map(({ name, loc, cond, text }) => (
                <article key={name} className="testi-card">
                  <div className="stars">★★★★★</div>
                  <p className="testi-text">"{text}"</p>
                  <div className="testi-footer">
                    <div className="testi-avatar">{name[0]}</div>
                    <div>
                      <div className="testi-name">{name}</div>
                      <div className="testi-meta">{loc} · <em>{cond}</em></div>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ── CTA BANNER ───────────────────────── */}
        <section className="cta-banner" aria-label="Book appointment">
          <div className="container cta-inner">
            <div>
              <h2>Ready to Start Your Healing Journey?</h2>
              <p>Consult our experienced homeopathic doctor today. Safe, natural, and personalised care awaits you.</p>
            </div>
            <div className="cta-actions">
              <button className="btn btn-primary" onClick={() => scrollTo('contact')}>Book Appointment →</button>
              <a href="tel:+919999999999" className="btn-outline-white">📞 Call Now</a>
            </div>
          </div>
        </section>

        {/* ── CONTACT ──────────────────────────── */}
        <section id="contact" className="section" aria-labelledby="contact-heading">
          <div className="container contact-grid">
            <div>
              <div className="section-label">Contact Us</div>
              <h2 className="section-title" id="contact-heading">
                Book Your <span>Consultation</span>
              </h2>
              <p className="contact-desc">Our doctor is available for in-person consultations Monday to Saturday. For quick queries, call or WhatsApp directly.</p>

              <div className="contact-items">
                {[
                  ['📍','Address','123 Main Street\nYour City – 600001'],
                  ['📞','Phone / WhatsApp','+91 99999 99999','tel:+919999999999'],
                  ['✉️','Email','info@homeoclinic.in','mailto:info@homeoclinic.in'],
                  ['🕘','Clinic Hours','Mon – Sat  ·  9:00 AM – 7:00 PM'],
                ].map(([icon, label, value, href]) => (
                  <div key={label} className="contact-item">
                    <div className="contact-item-icon">{icon}</div>
                    <div>
                      <strong>{label}</strong>
                      {href
                        ? <p><a href={href}>{value}</a></p>
                        : value.split('\n').map(l => <p key={l}>{l}</p>)
                      }
                    </div>
                  </div>
                ))}
              </div>

              <div className="map-placeholder" aria-label="Map placeholder">
                <span>🗺️</span>
                <p>Map goes here</p>
                <small>Paste your Google Maps embed here</small>
              </div>
            </div>

            <div className="card contact-form-card">
              <h3>Book an Appointment</h3>
              <p>Fill in the form and we'll confirm your appointment within 24 hours.</p>
              <ContactForm />
            </div>
          </div>
        </section>

      </main>

      <Footer />
    </HelmetProvider>
  );
}
