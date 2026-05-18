import SEO from '../components/SEO';
import { Link } from 'react-router-dom';
import './Diseases.css';

const categories = [
  {
    category: 'Skin Diseases',
    icon: '🧴',
    diseases: ['Eczema (Atopic Dermatitis)', 'Psoriasis', 'Acne & Acne Scars', 'Urticaria (Hives)', 'Vitiligo', 'Warts', 'Fungal Infections', 'Seborrhoeic Dermatitis'],
  },
  {
    category: 'Respiratory Conditions',
    icon: '🫁',
    diseases: ['Asthma', 'Allergic Rhinitis', 'Chronic Sinusitis', 'Tonsillitis', 'Bronchitis', 'Frequent Cold & Cough', 'Hay Fever', 'Nasal Polyps'],
  },
  {
    category: 'Digestive Disorders',
    icon: '🫃',
    diseases: ['Irritable Bowel Syndrome (IBS)', 'Acid Reflux / GERD', 'Chronic Constipation', 'Piles / Haemorrhoids', 'Gastritis', 'Colitis', 'Liver Disorders', 'Worm Infestations'],
  },
  {
    category: "Women's Health",
    icon: '👩',
    diseases: ['PCOD / PCOS', 'Irregular Menstruation', 'Dysmenorrhoea', 'Uterine Fibroids', 'Leucorrhoea', 'Menopausal Complaints', 'Infertility Support', 'PMS'],
  },
  {
    category: 'Joint & Bone Disorders',
    icon: '🦴',
    diseases: ['Osteoarthritis', 'Rheumatoid Arthritis', 'Gout', 'Back Pain / Sciatica', 'Cervical Spondylosis', 'Frozen Shoulder', 'Ankylosing Spondylitis', 'Osteoporosis'],
  },
  {
    category: 'Mental & Neurological',
    icon: '🧠',
    diseases: ['Anxiety Disorders', 'Depression', 'Insomnia', 'Migraine', 'OCD', 'Panic Attacks', 'ADHD (Children)', 'Stress & Burnout'],
  },
  {
    category: 'Endocrine & Metabolic',
    icon: '⚗️',
    diseases: ['Hypothyroidism', 'Hyperthyroidism', 'Diabetes (Support)', 'Obesity', 'Adrenal Fatigue', 'High Cholesterol', 'Hormonal Imbalances', 'Anaemia'],
  },
  {
    category: 'Kidney & Urinary',
    icon: '🫘',
    diseases: ['Kidney Stones', 'Urinary Tract Infection (UTI)', 'Chronic Nephritis', 'Bed-wetting (Children)', 'Prostate Problems', 'Cystitis', 'Recurrent UTI', 'Renal Calculi'],
  },
  {
    category: 'Hair & Scalp',
    icon: '💇',
    diseases: ['Alopecia Areata', 'Male/Female Pattern Baldness', 'Hair Fall', 'Dandruff', 'Premature Greying', 'Scalp Psoriasis', 'Seborrhoeic Alopecia', 'Trichorrhexis'],
  },
  {
    category: 'Paediatric Conditions',
    icon: '👶',
    diseases: ['Recurrent Colds', 'Tonsillitis', 'Bed-wetting', 'Teething Problems', 'Colic', 'Growth Issues', 'Worm Infestation', 'Behavioural Issues'],
  },
];

export default function Diseases() {
  return (
    <>
      <SEO
        title="Diseases Treated with Homeopathy"
        description="Comprehensive list of diseases treated at Homeo Clinic — skin diseases, asthma, PCOD, arthritis, migraines, kidney stones, thyroid, depression and 500+ more conditions."
        canonical="/diseases"
      />

      <div className="page-hero">
        <div className="container">
          <span className="badge">Diseases Treated</span>
          <h1>500+ Conditions Treated Naturally</h1>
          <p>Homeopathy offers effective treatment for a wide range of acute and chronic diseases.</p>
        </div>
      </div>

      <section className="section">
        <div className="container">
          <p className="section-subtitle" style={{ marginBottom: '48px', maxWidth: '720px' }}>
            Our clinic has successfully treated hundreds of conditions over 20+ years. The list below covers
            our most commonly treated diseases. If you don't see your condition — please contact us. Homeopathy
            often helps where conventional medicine has limited options.
          </p>

          <div className="diseases-grid">
            {categories.map(({ category, icon, diseases }) => (
              <article key={category} className="disease-category card">
                <div className="disease-cat-header">
                  <span className="disease-icon">{icon}</span>
                  <h2>{category}</h2>
                </div>
                <ul className="disease-list">
                  {diseases.map((d) => (
                    <li key={d}>
                      <span className="disease-dot" aria-hidden="true">•</span>
                      {d}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="disease-cta-section section-alt section">
        <div className="container" style={{ textAlign: 'center' }}>
          <h2 className="section-title">Don't See Your Condition?</h2>
          <p className="section-subtitle" style={{ margin: '0 auto 28px' }}>
            Homeopathy treats the person, not just the disease. Reach out and our doctor will assess how we can help you.
          </p>
          <Link to="/contact" className="btn btn-primary">Ask Our Doctor</Link>
        </div>
      </section>
    </>
  );
}
