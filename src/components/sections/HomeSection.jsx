import { Gamepad2, Code2, Cpu, Layers, GraduationCap, ArrowRight, Download } from 'lucide-react';
import { PROFILE } from '../../data/portfolioData';

export default function HomeSection() {
  return (
    <section id="home" className="hero-section">
      <div className="container hero-grid">
        <div>
          <div className="status-pill">
            <span className="status-dot" aria-hidden="true" />
            <span>{PROFILE.statusBadge}</span>
          </div>

          <h1 className="hero-title">
            {PROFILE.name}
            <span className="hero-title-accent">{PROFILE.title}</span>
          </h1>

          <p className="hero-tagline">{PROFILE.tagline}</p>

          <div className="hero-edu-chip">
            <GraduationCap size={18} />
            <span>
              {PROFILE.education.degree} · {PROFILE.education.institution}
            </span>
          </div>

          <div className="hero-ctas">
            <a href="#projects" className="btn btn-primary">
              <span>Explore Projects</span>
              <ArrowRight size={17} />
            </a>
            <a href="#resume" className="btn btn-outline">
              <Download size={17} />
              <span>Resume Download</span>
            </a>
          </div>
        </div>

        <aside className="hero-hud" aria-label="Developer profile summary">
          <div className="hud-header">
            <span>DEV_PROFILE // UNITY_RUNTIME</span>
            <span className="hud-badge">ONLINE</span>
          </div>

          <div className="hud-rows">
            <div className="hud-row">
              <span className="hud-row-label">
                <Gamepad2 size={16} />
                Primary Engine
              </span>
              <span className="hud-row-value">Unity (3D / VR)</span>
            </div>

            <div className="hud-row">
              <span className="hud-row-label">
                <Code2 size={16} />
                Scripting
              </span>
              <span className="hud-row-value">C# · OOP</span>
            </div>

            <div className="hud-row">
              <span className="hud-row-label">
                <Cpu size={16} />
                Internship
              </span>
              <span className="hud-row-value">SR EDU Technologies (4 Mo)</span>
            </div>

            <div className="hud-row">
              <span className="hud-row-label">
                <Layers size={16} />
                Focus Areas
              </span>
              <span className="hud-row-value">Gameplay · XR · Simulation</span>
            </div>
          </div>

          <div className="hud-tags">
            <span className="tech-tag">Unity Engine</span>
            <span className="tech-tag">C#</span>
            <span className="tech-tag">VR Assembly</span>
            <span className="tech-tag">3D Exploration</span>
          </div>
        </aside>
      </div>
    </section>
  );
}
