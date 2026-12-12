import { Briefcase, Calendar, CheckCircle2 } from 'lucide-react';
import SectionHeading from '../common/SectionHeading';
import { EXPERIENCES } from '../../data/portfolioData';
import { useScrollReveal } from '../../hooks/useScrollReveal';

export default function ExperienceSection() {
  const [ref, isVisible] = useScrollReveal();

  return (
    <section id="experience" className="section">
      <div ref={ref} className={`container reveal ${isVisible ? 'is-visible' : ''}`}>
        <SectionHeading
          eyebrow="03 // INTERNSHIP EXPERIENCE"
          title="Industry"
          accent="Experience"
          subtitle="Hands-on Unity development experience delivering interactive scenes, C# mechanics, and tested builds."
        />

        <div className="timeline">
          {EXPERIENCES.map((exp) => (
            <article key={exp.id} className="gaming-card timeline-item">
              <span className="timeline-node" aria-hidden="true" />

              <div className="exp-header">
                <div>
                  <h3 className="exp-role">{exp.role}</h3>
                  <div className="exp-company">
                    <Briefcase
                      size={16}
                      style={{ display: 'inline', verticalAlign: '-2px', marginRight: '0.45rem' }}
                    />
                    {exp.company}
                  </div>
                </div>

                <span className="exp-duration">
                  <Calendar size={14} />
                  <span>Duration: {exp.duration}</span>
                </span>
              </div>

              <p className="exp-summary">{exp.summary}</p>

              <ul className="exp-bullets">
                {exp.responsibilities.map((point, idx) => (
                  <li key={idx}>
                    <CheckCircle2 size={16} />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>

              <div className="exp-tags">
                {exp.tags.map((tag) => (
                  <span key={tag} className="tech-tag">
                    {tag}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
