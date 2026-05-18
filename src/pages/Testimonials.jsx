import SEO from '../components/SEO';
import { Link } from 'react-router-dom';
import './Testimonials.css';

const testimonials = [
  {
    name: 'Priya Rajendran',
    location: 'Chennai',
    condition: 'Chronic Migraine',
    rating: 5,
    text: 'I had been suffering from migraines for over 10 years. Conventional medicines only suppressed them temporarily. After 4 months of homeopathic treatment, I am completely migraine-free. Absolutely life-changing!',
  },
  {
    name: 'Ramesh Kumar',
    location: 'Bangalore',
    condition: 'Allergic Rhinitis',
    rating: 5,
    text: "My son had constant sneezing and runny nose throughout the year. We tried antihistamines but they caused drowsiness. Homeopathic treatment resolved his allergies completely within 6 months. Truly grateful.",
  },
  {
    name: 'Sunita Mehta',
    location: 'Mumbai',
    condition: 'Hypothyroidism',
    rating: 5,
    text: 'My thyroid levels have normalised after homeopathic treatment. The doctor took a very thorough history and the treatment was completely personalised. I feel healthier and more energetic than ever.',
  },
  {
    name: 'Arjun Nair',
    location: 'Kochi',
    condition: 'Psoriasis',
    rating: 5,
    text: 'I had severe psoriasis covering my elbows and knees for 8 years. Creams gave only temporary relief. After 6 months of homeopathic treatment, my skin is 90% clear. I recommend this clinic to everyone.',
  },
  {
    name: 'Deepa Iyer',
    location: 'Coimbatore',
    condition: 'PCOD',
    rating: 5,
    text: 'My PCOD was causing irregular periods and weight gain. Within 3 months of treatment, my cycle regulated and I lost 5 kg naturally. The doctor was very understanding and patient throughout.',
  },
  {
    name: 'Suresh Babu',
    location: 'Hyderabad',
    condition: 'Kidney Stones',
    rating: 5,
    text: 'I had 7mm kidney stones and was advised surgery. I tried homeopathy as a last resort. Within 2 months, the stones passed naturally with no pain. No surgery needed!',
  },
  {
    name: 'Kavitha Shankar',
    location: 'Madurai',
    condition: 'Eczema',
    rating: 5,
    text: 'My daughter had severe eczema since infancy. Steroid creams helped temporarily but the itch always returned. Homeopathic treatment has kept her eczema in complete remission for over a year now.',
  },
  {
    name: 'Mohan Reddy',
    location: 'Vizag',
    condition: 'Anxiety & Insomnia',
    rating: 5,
    text: 'Work stress had led to severe anxiety and I could not sleep for months. The doctor took time to understand everything — not just the insomnia. I sleep well now and feel calm throughout the day.',
  },
  {
    name: 'Lakshmi Venkat',
    location: 'Trichy',
    condition: 'Rheumatoid Arthritis',
    rating: 5,
    text: 'My hands and knees were severely affected by RA. Homeopathic treatment has reduced the inflammation significantly. I can now do my daily activities without pain medications.',
  },
];

export default function Testimonials() {
  return (
    <>
      <SEO
        title="Patient Testimonials – Real Homeopathy Results"
        description="Read what our patients say about their healing journey at Homeo Clinic. Success stories for migraines, PCOD, psoriasis, kidney stones, allergies and more."
        canonical="/testimonials"
      />

      <div className="page-hero">
        <div className="container">
          <span className="badge">Patient Stories</span>
          <h1>Real Results, Real People</h1>
          <p>Thousands of patients have found lasting relief through our homeopathic care.</p>
        </div>
      </div>

      <section className="section">
        <div className="container">
          <div className="stats-row">
            {[
              { value: '10,000+', label: 'Patients Treated' },
              { value: '98%', label: 'Satisfaction Rate' },
              { value: '500+', label: 'Google Reviews' },
              { value: '4.9 ★', label: 'Average Rating' },
            ].map(({ value, label }) => (
              <div key={label} className="testi-stat">
                <span className="testi-stat-value">{value}</span>
                <span className="testi-stat-label">{label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-alt">
        <div className="container">
          <span className="badge">Testimonials</span>
          <h2 className="section-title">What Our Patients Say</h2>
          <div className="testi-grid">
            {testimonials.map(({ name, location, condition, rating, text }) => (
              <article key={name} className="testi-card card">
                <div className="testi-stars">{'★'.repeat(rating)}</div>
                <p className="testi-text">"{text}"</p>
                <div className="testi-footer">
                  <div className="testi-avatar">{name[0]}</div>
                  <div>
                    <div className="testi-name">{name}</div>
                    <div className="testi-meta">{location} · Treated for <em>{condition}</em></div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section" style={{ textAlign: 'center' }}>
        <div className="container">
          <h2 className="section-title">Begin Your Healing Story</h2>
          <p className="section-subtitle" style={{ margin: '0 auto 28px' }}>
            Join thousands of patients who have experienced the power of natural homeopathic healing.
          </p>
          <Link to="/contact" className="btn btn-primary">Book Your Consultation</Link>
        </div>
      </section>
    </>
  );
}
