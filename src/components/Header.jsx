import { useState, useEffect } from 'react';
import './Header.css';

const navLinks = [
  { href: '#home', label: 'Home' },
  { href: '#about', label: 'About' },
  { href: '#services', label: 'Services' },
  { href: '#diseases', label: 'Diseases Treated' },
  { href: '#testimonials', label: 'Testimonials' },
  { href: '#contact', label: 'Contact' },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('home');
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 10);
      const sections = navLinks.map(l => l.href.slice(1));
      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i]);
        if (el && window.scrollY >= el.offsetTop - 100) {
          setActive(sections[i]);
          break;
        }
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  function handleNav(e, href) {
    e.preventDefault();
    setOpen(false);
    document.getElementById(href.slice(1))?.scrollIntoView({ behavior: 'smooth' });
  }

  return (
    <header className={`header ${scrolled ? 'header-scrolled' : ''}`} role="banner">
      <div className="container header-inner">
        <a href="#home" className="logo" aria-label="Homeo Clinic" onClick={e => handleNav(e, '#home')}>
          <div className="logo-icon-wrap">⚕</div>
          <div>
            <span className="logo-name">Homeo Clinic</span>
            <span className="logo-sub">Gentle Healing · Natural Living</span>
          </div>
        </a>

        <nav className={`nav ${open ? 'nav-open' : ''}`} role="navigation" aria-label="Main navigation">
          <ul>
            {navLinks.map(({ href, label }) => (
              <li key={href}>
                <a
                  href={href}
                  className={`nav-link ${active === href.slice(1) ? 'active' : ''}`}
                  onClick={e => handleNav(e, href)}
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
          <a href="#contact" className="btn btn-primary nav-cta" onClick={e => handleNav(e, '#contact')}>
            Book Appointment
          </a>
        </nav>

        <button
          className={`hamburger ${open ? 'open' : ''}`}
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
          aria-expanded={open}
        >
          <span /><span /><span />
        </button>
      </div>
    </header>
  );
}
