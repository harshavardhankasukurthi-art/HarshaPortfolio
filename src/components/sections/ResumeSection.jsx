import { useState } from 'react';
import { Download, FileText, Info } from 'lucide-react';
import SectionHeading from '../common/SectionHeading';
import { PROFILE, EXPERIENCES, PROJECTS, SKILL_CATEGORIES } from '../../data/portfolioData';
import { useScrollReveal } from '../../hooks/useScrollReveal';

export default function ResumeSection() {
  const [showPreview, setShowPreview] = useState(false);
  const [downloadStatus, setDownloadStatus] = useState('');
  const [ref, isVisible] = useScrollReveal();

  const handleDownload = async () => {
    setDownloadStatus('');

    if (PROFILE.resume.isPlaceholder) {
      setDownloadStatus(
        'Resume PDF placeholder: place K_Harshavardhan_Resume.pdf in public/resume/ and set isPlaceholder to false in portfolioData.js to enable direct PDF download.'
      );
      return;
    }

    try {
      const response = await fetch(PROFILE.resume.fileUrl, { method: 'HEAD' });
      const contentType = response.headers.get('content-type') || '';
      if (response.ok && contentType.includes('pdf')) {
        const link = document.createElement('a');
        link.href = PROFILE.resume.fileUrl;
        link.download = PROFILE.resume.fileName;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        return;
      }
    } catch {
      // Fall through to missing PDF message
    }

    setDownloadStatus(
      'Resume PDF file not found at public/resume/K_Harshavardhan_Resume.pdf. Please verify the file path.'
    );
  };

  return (
    <section id="resume" className="section">
      <div ref={ref} className={`container reveal ${isVisible ? 'is-visible' : ''}`}>
        <SectionHeading
          eyebrow="05 // RESUME DOWNLOAD"
          title="Curriculum"
          accent="Vitae"
          subtitle="Access my latest resume PDF or review a quick summary of my education, internship, and Unity projects."
        />

        <div className="gaming-card resume-banner">
          <div>
            <h3 className="resume-title">
              {PROFILE.name} — {PROFILE.title}
            </h3>
            <p className="resume-desc">
              {PROFILE.education.degree} at {PROFILE.education.institution}. Includes experience at{' '}
              {EXPERIENCES[0].company} ({EXPERIENCES[0].duration}) and {PROJECTS.length} featured
              Unity projects.
            </p>
            <div className="placeholder-note">
              <Info size={14} />
              <span>{PROFILE.resume.note}</span>
            </div>
          </div>

          <div className="resume-actions">
            <button type="button" className="btn btn-primary" onClick={handleDownload}>
              <Download size={17} />
              <span>Download Resume (PDF)</span>
            </button>
            <button
              type="button"
              className="btn btn-outline"
              onClick={() => setShowPreview((prev) => !prev)}
            >
              <FileText size={17} />
              <span>{showPreview ? 'Hide Summary' : 'Preview Summary'}</span>
            </button>
          </div>
        </div>

        {downloadStatus && (
          <div className="form-status" style={{ marginTop: '1rem' }} role="status">
            {downloadStatus}
          </div>
        )}

        {showPreview && (
          <div className="gaming-card resume-preview-box">
            <h4 className="skill-card-title">Quick Resume Summary</h4>
            <div className="resume-preview-grid">
              <div>
                <div className="contact-label">Education</div>
                <p style={{ color: 'var(--text-primary)', fontWeight: 600, marginTop: '0.25rem' }}>
                  {PROFILE.education.degree}
                </p>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.92rem' }}>
                  {PROFILE.education.institution}
                </p>
              </div>

              <div>
                <div className="contact-label">Experience</div>
                <p style={{ color: 'var(--text-primary)', fontWeight: 600, marginTop: '0.25rem' }}>
                  {EXPERIENCES[0].role} — {EXPERIENCES[0].company}
                </p>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.92rem' }}>
                  Duration: {EXPERIENCES[0].duration}
                </p>
              </div>

              <div>
                <div className="contact-label">Technical Skills</div>
                <div className="resume-preview-tags">
                  {SKILL_CATEGORIES.flatMap((category) =>
                    category.items.slice(0, 2).map((item) => item.name)
                  ).map((skillName) => (
                    <span key={skillName} className="tech-tag">
                      {skillName}
                    </span>
                  ))}
                </div>
              </div>

              <div>
                <div className="contact-label">Featured Projects</div>
                <ul className="resume-preview-list">
                  {PROJECTS.map((project) => (
                    <li key={project.id}>{project.title}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
