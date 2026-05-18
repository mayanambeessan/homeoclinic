import './Footer.css';

function scrollTo(id) {
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
}

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer" role="contentinfo">
      <div className="container footer-grid">
        <div className="footer-brand">
          <div className="footer-logo">
            <div className="footer-logo-icon">⚕</div>
            Homeo Clinic
          </div>
          <p>Gentle Healing, Natural Living — Trusted homeopathic care for the whole family since 2005.</p>
          <div className="footer-social">
            <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" aria-label="Facebook">f</a>
            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" aria-label="Instagram">in</a>
            <a href="https://wa.me/919999999999" target="_blank" rel="noopener noreferrer" aria-label="WhatsApp">w</a>
          </div>
        </div>

        <div>
          <h3>Quick Links</h3>
          <ul>
            {[['home','Home'],['about','About Doctor'],['services','Our Services'],['diseases','Diseases Treated'],['testimonials','Testimonials'],['contact','Contact Us']].map(([id, label]) => (
              <li key={id}>
                <a href={`#${id}`} onClick={e => { e.preventDefault(); scrollTo(id); }}>{label}</a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3>Services</h3>
          <ul>
            {['General Homeopathy','Chronic Diseases','Pediatric Care','Skin Disorders','Allergy Treatment','Mental Wellness'].map(s => (
              <li key={s}>
                <a href="#services" onClick={e => { e.preventDefault(); scrollTo('services'); }}>{s}</a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3>Contact Info</h3>
          <address>
            <p>📍 123 Main Street,<br />Your City – 600001</p>
            <p>📞 <a href="tel:+919999999999">+91 99999 99999</a></p>
            <p>✉️ <a href="mailto:info@homeoclinic.in">info@homeoclinic.in</a></p>
            <p>🕘 Mon–Sat: 9am – 7pm</p>
          </address>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="container">
          <p>© {year} Homeo Clinic. All rights reserved.</p>
          <p>Crafted with care for natural healing.</p>
        </div>
      </div>
    </footer>
  );
}
