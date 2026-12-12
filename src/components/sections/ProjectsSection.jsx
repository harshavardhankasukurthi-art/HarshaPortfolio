import { useState } from 'react';
import { Eye, Image, Gamepad2 } from 'lucide-react';
import SectionHeading from '../common/SectionHeading';
import ProjectModal from '../common/ProjectModal';
import { PROJECTS, PROJECT_CATEGORIES } from '../../data/portfolioData';
import { useScrollReveal } from '../../hooks/useScrollReveal';

export default function ProjectsSection() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [activeProject, setActiveProject] = useState(null);
  const [ref, isVisible] = useScrollReveal();

  const filteredProjects =
    selectedCategory === 'All'
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === selectedCategory);

  return (
    <section id="projects" className="section">
      <div ref={ref} className={`container reveal ${isVisible ? 'is-visible' : ''}`}>
        <SectionHeading
          eyebrow="04 // FEATURED PROJECTS"
          title="Unity"
          accent="Projects"
          subtitle="Interactive games, VR simulations, and 3D experiences. Select any project card to inspect its scope and details."
        />

        <div className="filter-bar" role="tablist" aria-label="Filter projects by category">
          {PROJECT_CATEGORIES.map((category) => (
            <button
              key={category}
              type="button"
              role="tab"
              aria-selected={selectedCategory === category}
              className={`filter-btn ${selectedCategory === category ? 'active' : ''}`}
              onClick={() => setSelectedCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="projects-grid">
          {filteredProjects.map((project) => (
            <article key={project.id} className="gaming-card project-card">
              <div className="project-banner" data-accent={project.accent}>
                {project.image && (
                  <img
                    src={project.image}
                    alt={`${project.title} preview`}
                    className="project-banner-img"
                    loading="lazy"
                  />
                )}
                <div className="project-banner-top">
                  <span className="project-status">{project.status}</span>
                  <Gamepad2 size={20} color="#d8b4fe" />
                </div>

                {!project.image && (
                  <div className="project-placeholder-label">
                    <Image size={14} />
                    <span>{project.screenshotPlaceholder}</span>
                  </div>
                )}
              </div>

              <div className="project-body">
                <div className="project-engine">{project.engine}</div>
                <h3 className="project-title">{project.title}</h3>
                <p className="project-desc">{project.shortDesc}</p>

                <div className="project-tags">
                  {project.tags.map((tag) => (
                    <span key={tag} className="tech-tag">
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="project-actions">
                  <span className="placeholder-note">Links: Placeholder</span>
                  <button
                    type="button"
                    className="btn btn-outline btn-sm"
                    onClick={() => setActiveProject(project)}
                  >
                    <Eye size={15} />
                    <span>Inspect Project</span>
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      <ProjectModal project={activeProject} onClose={() => setActiveProject(null)} />
    </section>
  );
}
