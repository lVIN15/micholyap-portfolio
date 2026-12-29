import { useState } from 'react';
import { ChevronDown, GraduationCap } from 'lucide-react';
import { workExperience, education } from '../data/portfolioData';
import '../styles/experience-section.css';

export default function ExperienceSection() {
  const [expandedIds, setExpandedIds] = useState(() => new Set(['microsourcing', 'concentrix', 'kn-regional']));

  const toggleRole = (id) => {
    setExpandedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  };

  return (
    <section id="experience" className="experience" aria-labelledby="experience-heading">
      <div className="container">
        <div className="experience__header">
          <div>
            <span className="eyebrow eyebrow--on-light experience__eyebrow">
              WORK EXPERIENCE
            </span>
            <h2
              id="experience-heading"
              className="section-heading section-heading--on-light"
            >
              13+ years across operations &amp; support
            </h2>
          </div>
          <p className="experience__lead">
            A complete record of roles from high-volume transaction processing and healthcare
            support to international air logistics systems and 3D photogrammetric correction.
          </p>
        </div>

        <hr className="hairline hairline--light experience__top-divider" />

        <div className="experience__list">
          {workExperience.map((item) => {
            const isExpanded = expandedIds.has(item.id);
            return (
              <article key={item.id} className="experience-item">
                <button
                  type="button"
                  className="experience-item__trigger"
                  onClick={() => toggleRole(item.id)}
                  aria-expanded={isExpanded}
                  aria-controls={`exp-panel-${item.id}`}
                >
                  <div className="experience-item__period">
                    <span>{item.period}</span>
                    {item.current && <span className="experience-item__badge">Current</span>}
                  </div>

                  <div className="experience-item__title-group">
                    <h3 className="experience-item__role">{item.role}</h3>
                    <p className="experience-item__company">{item.company}</p>
                  </div>

                  <span
                    className={`experience-item__chevron ${
                      isExpanded ? 'experience-item__chevron--open' : ''
                    }`}
                    aria-hidden="true"
                  >
                    <ChevronDown size={20} />
                  </span>
                </button>

                {isExpanded && (
                  <div id={`exp-panel-${item.id}`} className="experience-item__details">
                    <ul className="experience-item__highlights">
                      {item.highlights.map((bullet, idx) => (
                        <li key={idx} className="experience-item__bullet">
                          {bullet}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </article>
            );
          })}
        </div>

        {/* Education Subsection */}
        <div id="education" className="education">
          <div className="education__header">
            <GraduationCap size={20} className="education__icon" aria-hidden="true" />
            <span className="eyebrow eyebrow--on-light">EDUCATION</span>
          </div>

          <div className="education__grid">
            {education.map((edu) => (
              <div key={edu.id} className="education__card">
                <span className="education__period">
                  {edu.period}
                  {edu.note ? ` · ${edu.note}` : ''}
                </span>
                <h3 className="education__degree">{edu.degree}</h3>
                <p className="education__institution">{edu.institution}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
