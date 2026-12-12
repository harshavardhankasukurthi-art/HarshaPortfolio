import { ArrowUp, Mail, ExternalLink } from 'lucide-react';
import { PROFILE } from '../../data/portfolioData';

export default function Footer() {
  const activeSocials = PROFILE.contact.socials.filter((social) => Boolean(social.url));

  return (
    <footer className="footer">
      <div className="container footer-inner">
        <p className="footer-copy">
          © {new Date().getFullYear()} <span>{PROFILE.name}</span> · {PROFILE.title}
        </p>

        <div className="footer-links" aria-label="Direct contact links">
          <a href={`mailto:${PROFILE.contact.email}`} className="footer-link">
            <Mail size={15} />
            <span>Email</span>
          </a>
          {activeSocials.map((social) => (
            <a
              key={social.id}
              href={social.url}
              target="_blank"
              rel="noopener noreferrer"
              className="footer-link"
            >
              <ExternalLink size={15} />
              <span>{social.label}</span>
            </a>
          ))}
        </div>

        <a href="#home" className="btn btn-outline btn-sm">
          <ArrowUp size={15} />
          <span>Back to Top</span>
        </a>
      </div>
    </footer>
  );
}
