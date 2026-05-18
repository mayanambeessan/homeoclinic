import { useState } from 'react';
import SEO from '../components/SEO';
import './Contact.css';

const contactSchema = {
  '@context': 'https://schema.org',
  '@type': 'MedicalClinic',
  name: 'Homeo Clinic',
  telephone: '+91-99999-99999',
  email: 'info@homeoclinic.in',
  url: 'https://homeoclinic.in',
  address: {
    '@type': 'PostalAddress',
    streetAddress: '123 Main Street',
    addressLocality: 'Your City',
    postalCode: '600001',
    addressCountry: 'IN',
  },
  openingHoursSpecification: [
    { '@type': 'OpeningHoursSpecification', dayOfWeek: ['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'], opens: '09:00', closes: '19:00' },
  ],
};

export default function Contact() {
  const [form, setForm] = useState({ name: '', phone: '', email: '', condition: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function handleSubmit(e) {
    e.preventDefault();
    setSubmitted(true);
  }

  return (
    <>
      <SEO
        title="Contact Us – Book an Appointment"
        description="Book a homeopathic consultation at Homeo Clinic. Call +91 99999 99999 or fill out our appointment form. Located in Your City. Mon–Sat 9am–7pm."
        canonical="/contact"
        schema={contactSchema}
      />

      <div className="page-hero">
        <div className="container">
          <span className="badge">Contact Us</span>
          <h1>Book Your Consultation</h1>
          <p>We'd love to hear from you. Reach out to start your healing journey.</p>
        </div>
      </div>

      <section className="section">
        <div className="container contact-grid">
          {/* Info */}
          <div className="contact-info">
            <h2>Get in Touch</h2>
            <p className="contact-desc">
              Our doctor is available for in-person consultations Monday to Saturday.
              For quick queries, feel free to call or WhatsApp us directly.
            </p>

            <div className="contact-items">
              <div className="contact-item">
                <div className="contact-item-icon">📍</div>
                <div>
                  <strong>Address</strong>
                  <p>123 Main Street,<br />Your City – 600001</p>
                </div>
              </div>
              <div className="contact-item">
                <div className="contact-item-icon">📞</div>
                <div>
                  <strong>Phone / WhatsApp</strong>
                  <p><a href="tel:+919999999999">+91 99999 99999</a></p>
                </div>
              </div>
              <div className="contact-item">
                <div className="contact-item-icon">✉️</div>
                <div>
                  <strong>Email</strong>
                  <p><a href="mailto:info@homeoclinic.in">info@homeoclinic.in</a></p>
                </div>
              </div>
              <div className="contact-item">
                <div className="contact-item-icon">🕘</div>
                <div>
                  <strong>Clinic Hours</strong>
                  <p>Monday – Saturday<br />9:00 AM – 7:00 PM</p>
                  <p style={{ color: 'var(--text-light)', fontSize: '0.85rem' }}>Sunday: Closed</p>
                </div>
              </div>
            </div>

            <div className="map-placeholder" aria-label="Clinic location map placeholder">
              <span>🗺️</span>
              <p>Map goes here</p>
              <small>Embed your Google Maps iframe here</small>
            </div>
          </div>

          {/* Form */}
          <div className="contact-form-wrap">
            <div className="card contact-form-card">
              <h2>Book an Appointment</h2>
              <p>Fill in the form below and we'll confirm your appointment within 24 hours.</p>

              {submitted ? (
                <div className="form-success" role="status">
                  <span>✅</span>
                  <h3>Thank you, {form.name}!</h3>
                  <p>We've received your request and will contact you shortly to confirm your appointment.</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="contact-form" noValidate>
                  <div className="form-group">
                    <label htmlFor="name">Full Name *</label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={form.name}
                      onChange={handleChange}
                      required
                      placeholder="Your full name"
                    />
                  </div>
                  <div className="form-row">
                    <div className="form-group">
                      <label htmlFor="phone">Phone *</label>
                      <input
                        type="tel"
                        id="phone"
                        name="phone"
                        value={form.phone}
                        onChange={handleChange}
                        required
                        placeholder="+91 XXXXX XXXXX"
                      />
                    </div>
                    <div className="form-group">
                      <label htmlFor="email">Email</label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        value={form.email}
                        onChange={handleChange}
                        placeholder="your@email.com"
                      />
                    </div>
                  </div>
                  <div className="form-group">
                    <label htmlFor="condition">Health Concern</label>
                    <input
                      type="text"
                      id="condition"
                      name="condition"
                      value={form.condition}
                      onChange={handleChange}
                      placeholder="e.g. Migraine, Skin problem, PCOD…"
                    />
                  </div>
                  <div className="form-group">
                    <label htmlFor="message">Additional Message</label>
                    <textarea
                      id="message"
                      name="message"
                      value={form.message}
                      onChange={handleChange}
                      rows={4}
                      placeholder="Tell us briefly about your concern or preferred appointment time…"
                    />
                  </div>
                  <button type="submit" className="btn btn-primary btn-block">
                    Request Appointment →
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
