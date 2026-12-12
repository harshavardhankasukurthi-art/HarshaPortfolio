import { useEffect } from 'react';
import { X, Layers, Info, ExternalLink, Code2 } from 'lucide-react';

export default function ProjectModal({ project, onClose }) {
  useEffect(() => {
    if (!project) return undefined;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKey);
    };
  }, [project, onClose]);

  if (!project) return null;

  const hasLinks = Boolean(project.repoUrl || project.demoUrl);

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      onClick={onClose}
    >
      <div className="modal-panel" onClick={(e) => e.stopPropagation()}>
        <div className="modal-head">
          <div>
            <div className="project-engine">{project.engine}</div>
            <h3 id="project-modal-title" className="project-title">
              {project.title}
            </h3>
          </div>
          <button
            type="button"
            className="modal-close"
            onClick={onClose}
            aria-label="Close project details"
          >
            <X size={20} />
          </button>
        </div>

        {project.image ? (
          <img
            src={project.image}
            alt={`${project.title} screenshot`}
            className="modal-preview-img"
          />
        ) : (
          <div className="project-placeholder-label" style={{ marginBottom: '1.25rem' }}>
            <Layers size={15} />
            <span>{project.screenshotPlaceholder}</span>
          </div>
        )}

        <p style={{ color: 'var(--text-secondary)', marginBottom: '1.25rem' }}>
          {project.fullDesc}
        </p>

        <h4
          style={{
            fontFamily: 'var(--font-mono)',
            fontSize: '0.82rem',
            color: 'var(--neon-lilac)',
            marginBottom: '0.75rem',
            textTransform: 'uppercase',
          }}
        >
          Key Scope & Highlights
        </h4>
        <ul className="exp-bullets" style={{ marginBottom: '1.5rem' }}>
          {project.highlights.map((item, idx) => (
            <li key={idx}>
              <span style={{ color: 'var(--neon-purple)' }}>▹</span>
              <span>{item}</span>
            </li>
          ))}
        </ul>

        <div className="project-tags" style={{ marginBottom: '1.5rem' }}>
          {project.tags.map((tag) => (
            <span key={tag} className="tech-tag">
              {tag}
            </span>
          ))}
        </div>

        <div className="project-actions">
          {hasLinks ? (
            <div className="modal-action-links">
              {project.repoUrl && (
                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-outline btn-sm"
                >
                  <Code2 size={15} />
                  <span>Repository</span>
                </a>
              )}
              {project.demoUrl && (
                <a
                  href={project.demoUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-outline btn-sm"
                >
                  <ExternalLink size={15} />
                  <span>Live Demo</span>
                </a>
              )}
            </div>
          ) : (
            <span className="placeholder-note">
              <Info size={14} />
              Add GitHub / Playable Demo URLs in portfolioData.js
            </span>
          )}
          <button type="button" className="btn btn-primary btn-sm" onClick={onClose}>
            Close Preview
          </button>
        </div>
      </div>
    </div>
  );
}
