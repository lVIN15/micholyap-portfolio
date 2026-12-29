import { useState } from 'react';
import { Mail, Copy, Check, ArrowUp } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';
import '../styles/contact-section.css';

export default function ContactSection() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(personalInfo.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  return (
    <footer id="contact" className="contact" aria-labelledby="contact-heading">
      <div className="container">
        <div className="contact__grid">
          <div className="contact__left">
            <span className="eyebrow eyebrow--on-dark contact__eyebrow">CONTACT</span>
            <h2 id="contact-heading" className="contact__heading">
              Let&apos;s work together.
            </h2>
            <p className="contact__subtitle">{personalInfo.availability} roles.</p>

            <a
              href={`mailto:${personalInfo.email}`}
              className="btn-pill btn-pill--primary contact__cta"
            >
              <Mail size={18} aria-hidden="true" />
              Email Michol
            </a>
          </div>

          <div className="contact__right">
            <div className="contact__row">
              <span className="contact__label">PHONE</span>
              <a href={personalInfo.phoneHref} className="contact__value contact__value--link">
                {personalInfo.phone}
              </a>
            </div>

            <div className="contact__row">
              <span className="contact__label">EMAIL</span>
              <div className="contact__email-wrap">
                <a
                  href={`mailto:${personalInfo.email}`}
                  className="contact__value contact__value--link"
                >
                  {personalInfo.email}
                </a>
                <button
                  type="button"
                  className="contact__copy-btn"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                >
                  {copied ? <Check size={15} /> : <Copy size={15} />}
                  <span>{copied ? 'Copied' : 'Copy'}</span>
                </button>
              </div>
            </div>

            <div className="contact__row">
              <span className="contact__label">ADDRESS</span>
              <p className="contact__value">{personalInfo.address}</p>
            </div>
          </div>
        </div>

        <hr className="hairline hairline--navy contact__bottom-divider" />

        <div className="contact__footer-bar">
          <p className="contact__copyright">
            &copy; {new Date().getFullYear()} {personalInfo.name}. All rights reserved.
          </p>
          <a href="#top" className="contact__back-top">
            Back to top
            <ArrowUp size={15} aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}
