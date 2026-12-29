import { skillGroups } from '../data/portfolioData';
import '../styles/skills-section.css';

export default function SkillsSection() {
  return (
    <section id="skills" className="skills" aria-labelledby="skills-heading">
      <div className="container">
        <span className="eyebrow eyebrow--on-dark skills__eyebrow">SKILLS</span>
        <h2
          id="skills-heading"
          className="section-heading section-heading--on-dark skills__heading"
        >
          What I bring to a team
        </h2>

        <hr className="hairline hairline--charcoal skills__divider" />

        <div className="skills__grid">
          {skillGroups.map((group) => (
            <div key={group.id} className="skills__column">
              <h3 className="skills__group-title">{group.title}</h3>
              <ul className="skills__list">
                {group.items.map((skill) => (
                  <li key={skill} className="skills__item">
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
