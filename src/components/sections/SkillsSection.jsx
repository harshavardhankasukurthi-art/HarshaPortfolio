import { Boxes, Code2, Wrench } from 'lucide-react';
import SectionHeading from '../common/SectionHeading';
import { SKILL_CATEGORIES } from '../../data/portfolioData';
import { useScrollReveal } from '../../hooks/useScrollReveal';

const CATEGORY_ICONS = {
  engine: Boxes,
  programming: Code2,
  tools: Wrench,
};

export default function SkillsSection() {
  const [ref, isVisible] = useScrollReveal();

  return (
    <section id="skills" className="section">
      <div ref={ref} className={`container reveal ${isVisible ? 'is-visible' : ''}`}>
        <SectionHeading
          eyebrow="02 // TECHNICAL SKILLS"
          title="Tech Stack &"
          accent="Capabilities"
          subtitle="Core game engine workflows, C# programming skills, and production tools used across my Unity projects."
        />

        <div className="skills-grid">
          {SKILL_CATEGORIES.map((category) => {
            const Icon = CATEGORY_ICONS[category.id] || Boxes;
            return (
              <article key={category.id} className="gaming-card skill-card">
                <div className="skill-card-head">
                  <div className="icon-box">
                    <Icon size={20} />
                  </div>
                  <div>
                    <h3 className="skill-card-title">{category.title}</h3>
                    <p className="skill-card-sub">{category.subtitle}</p>
                  </div>
                </div>

                <ul className="skill-list">
                  {category.items.map((skill) => (
                    <li key={skill.name} className="skill-item">
                      <span className="skill-name">{skill.name}</span>
                      <span className="skill-level">{skill.level}</span>
                    </li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
