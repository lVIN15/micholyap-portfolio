import { ArrowDownRight } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';
import profilePortrait from '../assets/images/profile-portrait.jpg';
import '../styles/hero-section.css';

export default function HeroSection() {
  return (
    <section id="top" className="hero" aria-label="Introduction">
      {/* Topographic contour map backdrop matching Canva visual language */}
      <div className="hero__topo" aria-hidden="true">
        <svg
          className="hero__topo-svg"
          viewBox="0 0 720 820"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          preserveAspectRatio="xMidYMid slice"
        >
          {/* Layered topographic terrain contours */}
          <path
            d="M110 -40 C190 90, 90 210, 220 310 C350 410, 480 320, 620 430 C710 500, 760 610, 750 860 L750 -40 Z"
            fill="#224578"
          />
          <path
            d="M210 -40 C260 110, 175 210, 290 295 C415 385, 530 285, 650 385 C725 450, 760 560, 750 860 L750 -40 Z"
            fill="#1D3C6B"
          />
          <path
            d="M320 -40 C340 95, 275 190, 375 265 C480 345, 580 250, 680 335 C740 385, 760 470, 750 860 L750 -40 Z"
            fill="#24497F"
          />
          <path
            d="M440 -40 C440 80, 395 155, 470 215 C555 280, 635 200, 710 265 L750 300 L750 -40 Z"
            fill="#2C5796"
          />
          {/* Lower contour elevation rings */}
          <path
            d="M40 840 C95 690, 220 620, 360 645 C500 670, 620 560, 760 605 L760 860 Z"
            fill="#325E9E"
            opacity="0.72"
          />
          <path
            d="M140 840 C195 725, 300 680, 430 705 C555 730, 650 645, 760 680 L760 860 Z"
            fill="#3D6BB0"
            opacity="0.65"
          />
          <path
            d="M250 840 C300 760, 390 735, 495 755 C590 775, 670 725, 760 755 L760 860 Z"
            fill="#4B79BE"
            opacity="0.55"
          />

          {/* Fine contour hairlines */}
          <path
            d="M65 -20 C140 120, 50 250, 190 355 C330 460, 460 365, 610 475 C700 540, 740 640, 735 840"
            stroke="#5775A2"
            strokeWidth="1.25"
            opacity="0.45"
          />
          <path
            d="M180 -20 C235 120, 145 225, 265 315 C390 405, 515 310, 645 415"
            stroke="#7B99C4"
            strokeWidth="1"
            opacity="0.35"
          />

          {/* Cream dashed route leading up to the orange pin */}
          <path
            d="M80 770 C190 695, 295 675, 360 570 C425 465, 515 445, 575 345 C625 260, 625 180, 665 98"
            stroke="#F2EFEA"
            strokeWidth="3.5"
            strokeLinecap="round"
            strokeDasharray="10 12"
            opacity="0.85"
          />

          {/* Orange Map Pin (Canva focal micro-accent) */}
          <g transform="translate(665, 86)">
            <path
              d="M0 -42 C-15.5 -42, -28 -29.5, -28 -14 C-28 5.5, 0 30, 0 30 C0 30, 28 5.5, 28 -14 C28 -29.5, 15.5 -42, 0 -42 Z"
              fill="#F47B20"
            />
            <circle cx="0" cy="-14" r="9.5" fill="#295089" />
          </g>
        </svg>
      </div>

      <div className="container hero__container">
        <div className="hero__grid">
          {/* Left Column (7/12 on desktop): Editorial Hero Copy */}
          <div className="hero__content">
            <span className="eyebrow eyebrow--on-dark hero__eyebrow">
              {personalInfo.eyebrow}
            </span>

            <h1 className="hero__headline">{personalInfo.headline}</h1>

            <p className="hero__subtitle">{personalInfo.heroSubtitle}</p>

            <div className="hero__actions">
              <a href="#route" className="btn-pill btn-pill--primary">
                See the route
                <ArrowDownRight size={18} aria-hidden="true" />
              </a>
              <a href="#contact" className="btn-pill btn-pill--ghost">
                Email Michol
              </a>
            </div>

            <div className="hero__meta" aria-label="Career summary">
              {personalInfo.heroMeta.map((item, idx) => (
                <span key={item} className="hero__meta-item">
                  {idx > 0 && (
                    <span className="hero__meta-dot" aria-hidden="true">
                      &middot;
                    </span>
                  )}
                  {item}
                </span>
              ))}
            </div>
          </div>

          {/* Right Column (5/12 on desktop): Layered Editorial Portrait with Overlapping Nameplate */}
          <div className="hero__portrait-col">
            <figure className="hero__portrait-stage">
              {/* Subtle offset editorial backing frame */}
              <div className="hero__portrait-backplate" aria-hidden="true" />

              {/* Clean, unobstructed portrait frame */}
              <div className="hero__portrait-frame">
                <img
                  src={profilePortrait}
                  alt={`${personalInfo.name} — ${personalInfo.currentRole}`}
                  className="hero__portrait-img"
                  width={420}
                  height={480}
                />
              </div>

              {/* Overlapping Warm Cream editorial nameplate */}
              <figcaption className="hero__portrait-plate">
                <div className="hero__portrait-plate-meta">
                  <span className="hero__portrait-dot" aria-hidden="true" />
                  <span>{personalInfo.locationShort}</span>
                </div>
                <span className="hero__portrait-name">{personalInfo.name}</span>
                <span className="hero__portrait-role">{personalInfo.currentRole}</span>
              </figcaption>
            </figure>
          </div>
        </div>
      </div>
    </section>
  );
}
