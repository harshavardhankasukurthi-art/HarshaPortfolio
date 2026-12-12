import { GraduationCap } from 'lucide-react';
import SectionHeading from '../common/SectionHeading';
import { PROFILE } from '../../data/portfolioData';
import { useScrollReveal } from '../../hooks/useScrollReveal';

export default function AboutSection() {
  const [ref, isVisible] = useScrollReveal();

  return (
    <section id="about" className="section">
      <div ref={ref} className={`container reveal ${isVisible ? 'is-visible' : ''}`}>
        <SectionHeading
          eyebrow="01 // ABOUT ME"
          title="Developer"
          accent="Background"
          subtitle="Combining Computer Science & Engineering fundamentals with hands-on Unity game and VR development."
        />

        <div className="about-grid">
          <div className="gaming-card about-story">
            {PROFILE.about.paragraphs.map((text, index) => (
              <p key={index}>{text}</p>
            ))}
          </div>

          <div className="about-side">
            <div className="gaming-card edu-card">
              <div className="edu-card-header">
                <div className="icon-box">
                  <GraduationCap size={20} />
                </div>
                <div>
                  <div className="contact-label">Education</div>
                  <div className="edu-degree">{PROFILE.education.degree}</div>
                </div>
              </div>
              <div className="edu-school">{PROFILE.education.institution}</div>
              <div className="edu-period">{PROFILE.education.period}</div>
            </div>

            <div className="stats-grid">
              {PROFILE.about.quickStats.map((stat) => (
                <div key={stat.label} className="gaming-card stat-card">
                  <div className="stat-value">{stat.value}</div>
                  <div className="stat-label">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
