import { routeStops } from '../data/portfolioData';
import '../styles/route-section.css';

export default function RouteSection() {
  return (
    <section id="route" className="route" aria-labelledby="route-heading">
      <div className="container">
        <span className="eyebrow eyebrow--on-dark route__eyebrow">THE ROUTE SO FAR</span>
        <h2 id="route-heading" className="section-heading section-heading--on-dark route__heading">
          From data entry to 3D maps
        </h2>

        {/* Desktop Curved Dashed Timeline */}
        <div className="route__desktop">
          <svg
            className="route__curve-svg"
            viewBox="0 0 1000 120"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <path
              d="M100 34 C180 34, 220 92, 300 92 C380 92, 420 34, 500 34 C580 34, 620 92, 700 92 C780 92, 820 34, 900 34"
              stroke="#C9D4E4"
              strokeWidth="2.5"
              strokeDasharray="8 9"
              strokeLinecap="round"
            />
          </svg>

          <ol className="route__stops">
            {routeStops.map((stop) => (
              <li
                key={stop.id}
                className={`route__stop route__stop--${stop.position} ${
                  stop.isCurrent ? 'route__stop--current' : ''
                }`}
              >
                <div className="route__node-wrap" aria-hidden="true">
                  <span className="route__node" />
                </div>
                <span className="route__period">{stop.period}</span>
                <h3 className="route__stop-title">{stop.title}</h3>
                <p className="route__stop-desc">{stop.description}</p>
              </li>
            ))}
          </ol>
        </div>

        {/* Mobile & Tablet Vertical Route Timeline */}
        <ol className="route__mobile">
          {routeStops.map((stop) => (
            <li
              key={stop.id}
              className={`route__mobile-item ${
                stop.isCurrent ? 'route__mobile-item--current' : ''
              }`}
            >
              <span className="route__mobile-node" aria-hidden="true" />
              <div className="route__mobile-content">
                <span className="route__period">{stop.period}</span>
                <h3 className="route__stop-title">{stop.title}</h3>
                <p className="route__stop-desc">{stop.description}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
