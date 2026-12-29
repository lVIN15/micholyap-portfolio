import { aboutContent, personalInfo } from '../data/portfolioData';
import '../styles/about-section.css';

export default function AboutSection() {
  return (
    <section id="about" className="about" aria-labelledby="about-heading">
      <div className="container">
        <span className="eyebrow eyebrow--on-light about__eyebrow">
          {aboutContent.eyebrow}
        </span>

        <div className="about__grid">
          <h2 id="about-heading" className="about__quote">
            {aboutContent.pullQuote}
          </h2>

          <div className="about__body">
            {aboutContent.paragraphs.map((paragraph, idx) => (
              <p key={idx} className="about__paragraph">
                {paragraph}
              </p>
            ))}
          </div>
        </div>

        <hr className="hairline hairline--light about__divider" />

        <p className="about__meta">
          <span>{personalInfo.locationShort}</span>
          <span className="about__meta-dot" aria-hidden="true">
            &middot;
          </span>
          <span>{personalInfo.availability}</span>
        </p>
      </div>
    </section>
  );
}
