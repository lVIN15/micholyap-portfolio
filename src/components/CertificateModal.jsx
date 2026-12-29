import { useEffect } from 'react';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';

export default function CertificateModal({
  certificate,
  currentIndex,
  total,
  onClose,
  onPrev,
  onNext,
}) {
  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') onPrev();
      if (e.key === 'ArrowRight') onNext();
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [onClose, onPrev, onNext]);

  return (
    <div
      className="cert-modal"
      role="dialog"
      aria-modal="true"
      aria-labelledby="cert-modal-title"
      onClick={onClose}
    >
      <div className="cert-modal__dialog" onClick={(e) => e.stopPropagation()}>
        <div className="cert-modal__topbar">
          <span className="cert-modal__counter">
            {currentIndex + 1} / {total}
          </span>
          <div className="cert-modal__controls">
            <button
              type="button"
              className="cert-modal__icon-btn"
              onClick={onPrev}
              aria-label="Previous certificate"
            >
              <ChevronLeft size={20} />
            </button>
            <button
              type="button"
              className="cert-modal__icon-btn"
              onClick={onNext}
              aria-label="Next certificate"
            >
              <ChevronRight size={20} />
            </button>
            <button
              type="button"
              className="cert-modal__icon-btn cert-modal__close"
              onClick={onClose}
              aria-label="Close certificate preview"
            >
              <X size={20} />
            </button>
          </div>
        </div>

        <div className="cert-modal__body">
          <div className="cert-modal__stage">
            <img
              src={certificate.image}
              alt={`${certificate.title} issued by ${certificate.issuer}`}
              className="cert-modal__img"
            />
          </div>

          <div className="cert-modal__info">
            <span className="cert-modal__date">{certificate.date}</span>
            <h3 id="cert-modal-title" className="cert-modal__title">
              {certificate.title}
            </h3>
            <p className="cert-modal__issuer">{certificate.issuer}</p>
            <p className="cert-modal__details">{certificate.details}</p>
            {certificate.credentialId && (
              <span className="cert-modal__id">Credential ID: {certificate.credentialId}</span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
