import { useState } from 'react';
import { Award, Maximize2 } from 'lucide-react';
import { certificates } from '../data/portfolioData';
import CertificateModal from './CertificateModal';
import '../styles/certificate-gallery.css';

export default function CertificateGallery() {
  const [selectedIndex, setSelectedIndex] = useState(null);

  const handleClose = () => setSelectedIndex(null);
  const handlePrev = () =>
    setSelectedIndex((prev) => (prev === 0 ? certificates.length - 1 : prev - 1));
  const handleNext = () =>
    setSelectedIndex((prev) => (prev === certificates.length - 1 ? 0 : prev + 1));

  return (
    <section
      id="certificates"
      className="certificates"
      aria-labelledby="certificates-heading"
    >
      <div className="container">
        <div className="certificates__header">
          <div>
            <span className="eyebrow eyebrow--on-light certificates__eyebrow">
              CERTIFICATES &amp; TRAINING
            </span>
            <h2
              id="certificates-heading"
              className="section-heading section-heading--on-light"
            >
              Verified training &amp; credentials
            </h2>
          </div>
          <p className="certificates__lead">
            Select any certificate to inspect the full document, issuing organization, and
            credential details.
          </p>
        </div>

        <hr className="hairline hairline--light certificates__divider" />

        <div className="certificates__grid">
          {certificates.map((cert, index) => (
            <article key={cert.id} className="cert-card">
              <button
                type="button"
                className="cert-card__button"
                onClick={() => setSelectedIndex(index)}
                aria-label={`View full certificate: ${cert.title}`}
              >
                <div className="cert-card__media">
                  <img
                    src={cert.image}
                    alt={`${cert.title} issued by ${cert.issuer}`}
                    className="cert-card__img"
                    loading="lazy"
                  />
                  <span className="cert-card__zoom" aria-hidden="true">
                    <Maximize2 size={16} />
                    <span>View</span>
                  </span>
                </div>

                <div className="cert-card__body">
                  <div className="cert-card__meta-row">
                    <span className="cert-card__category">
                      <Award size={14} aria-hidden="true" />
                      {cert.category}
                    </span>
                    <span className="cert-card__date">{cert.date}</span>
                  </div>

                  <h3 className="cert-card__title">{cert.shortTitle}</h3>
                  <p className="cert-card__issuer">{cert.issuer}</p>
                  <p className="cert-card__details">{cert.details}</p>

                  {cert.credentialId && (
                    <span className="cert-card__id">ID: {cert.credentialId}</span>
                  )}
                </div>
              </button>
            </article>
          ))}
        </div>
      </div>

      {selectedIndex !== null && (
        <CertificateModal
          certificate={certificates[selectedIndex]}
          currentIndex={selectedIndex}
          total={certificates.length}
          onClose={handleClose}
          onPrev={handlePrev}
          onNext={handleNext}
        />
      )}
    </section>
  );
}
