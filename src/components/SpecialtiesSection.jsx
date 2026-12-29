import { specialtyDomains } from '../data/portfolioData';
import SpecialtyIllustration from './SpecialtyIllustrations';
import '../styles/specialties-section.css';

export default function SpecialtiesSection() {
  return (
    <section id="specialties" className="specialties" aria-label="Core specialties">
      {specialtyDomains.map((domain) => (
        <div key={domain.id} className="specialty-band">
          <div className="container">
            <div
              className={`specialty-band__grid ${
                domain.layout === 'image-right' ? 'specialty-band__grid--reversed' : ''
              }`}
            >
              <div className="specialty-band__visual">
                <SpecialtyIllustration type={domain.illustration} />
              </div>

              <div className="specialty-band__content">
                <span className="eyebrow eyebrow--on-light specialty-band__eyebrow">
                  {domain.eyebrow}
                </span>
                <h2 className="specialty-band__heading">{domain.heading}</h2>
                <hr className="hairline hairline--light specialty-band__divider" />
                <ul className="specialty-band__list">
                  {domain.bullets.map((bullet, idx) => (
                    <li key={idx} className="specialty-band__item">
                      {bullet}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      ))}
    </section>
  );
}
