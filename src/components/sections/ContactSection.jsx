import { useState } from 'react';
import { Mail, MapPin, Copy, Check, Send, ExternalLink } from 'lucide-react';
import SectionHeading from '../common/SectionHeading';
import { PROFILE } from '../../data/portfolioData';
import { useScrollReveal } from '../../hooks/useScrollReveal';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function ContactSection() {
  const [copyState, setCopyState] = useState('idle');
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [statusMessage, setStatusMessage] = useState('');
  const [ref, isVisible] = useScrollReveal();

  const handleCopyEmail = async () => {
    try {
      if (!navigator.clipboard || typeof navigator.clipboard.writeText !== 'function') {
        throw new Error('Clipboard API unavailable');
      }
      await navigator.clipboard.writeText(PROFILE.contact.email);
      setCopyState('copied');
      setTimeout(() => setCopyState('idle'), 2000);
    } catch {
      setCopyState('error');
      setStatusMessage(
        'Clipboard access was blocked by the browser. Please copy the email address manually.'
      );
      setTimeout(() => setCopyState('idle'), 2500);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmedName = formData.name.trim();
    const trimmedEmail = formData.email.trim();
    const trimmedMessage = formData.message.trim();

    if (!trimmedName || !trimmedEmail || !trimmedMessage) {
      setStatusMessage('Please fill out your name, email, and message.');
      return;
    }

    if (!EMAIL_PATTERN.test(trimmedEmail)) {
      setStatusMessage('Please enter a valid email address (for example, name@domain.com).');
      return;
    }

    setStatusMessage(
      'Form preview submitted! Connect Formspree, EmailJS, or your preferred endpoint in ContactSection.jsx before going live.'
    );
    setFormData({ name: '', email: '', message: '' });
  };

  return (
    <section id="contact" className="section">
      <div ref={ref} className={`container reveal ${isVisible ? 'is-visible' : ''}`}>
        <SectionHeading
          eyebrow="06 // CONTACT"
          title="Get In"
          accent="Touch"
          subtitle="Reach out directly via email, GitHub, or LinkedIn, or send a message using the form below."
        />

        <div className="contact-grid">
          <div className="contact-info-list">
            <div className="gaming-card contact-card">
              <div className="contact-card-left">
                <div className="icon-box">
                  <Mail size={19} />
                </div>
                <div>
                  <div className="contact-label">Email</div>
                  <a
                    href={`mailto:${PROFILE.contact.email}`}
                    className="contact-value contact-link"
                  >
                    {PROFILE.contact.email}
                  </a>
                </div>
              </div>
              <button
                type="button"
                className="btn btn-outline btn-sm"
                onClick={handleCopyEmail}
                aria-label="Copy email address"
              >
                {copyState === 'copied' ? <Check size={15} /> : <Copy size={15} />}
                <span>
                  {copyState === 'copied' ? 'Copied' : copyState === 'error' ? 'Failed' : 'Copy'}
                </span>
              </button>
            </div>

            <div className="gaming-card contact-card">
              <div className="contact-card-left">
                <div className="icon-box">
                  <MapPin size={19} />
                </div>
                <div>
                  <div className="contact-label">Location</div>
                  <div className="contact-value">{PROFILE.contact.location}</div>
                </div>
              </div>
            </div>

            {PROFILE.contact.socials.map((social) => (
              <div key={social.id} className="gaming-card contact-card">
                <div className="contact-card-left">
                  <div className="icon-box">
                    <ExternalLink size={18} />
                  </div>
                  <div>
                    <div className="contact-label">
                      {social.label}
                      {social.isPlaceholder ? ' (Placeholder)' : ''}
                    </div>
                    <div className="contact-value">{social.handle}</div>
                  </div>
                </div>
                {social.url ? (
                  <a
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-outline btn-sm"
                  >
                    Open
                  </a>
                ) : (
                  <span className="tech-tag">Add URL</span>
                )}
              </div>
            ))}
          </div>

          <form className="gaming-card contact-form" onSubmit={handleSubmit} noValidate>
            <div className="form-row">
              <div className="form-field">
                <label htmlFor="contact-name">Name</label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  placeholder="Your name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="form-field">
                <label htmlFor="contact-email">Email</label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  placeholder="you@example.com"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            <div className="form-field">
              <label htmlFor="contact-message">Message</label>
              <textarea
                id="contact-message"
                name="message"
                rows={5}
                placeholder="Tell me about a Unity project, internship, or role..."
                value={formData.message}
                onChange={handleChange}
                required
              />
            </div>

            {statusMessage && (
              <div className="form-status" role="status">
                {statusMessage}
              </div>
            )}

            <div>
              <button type="submit" className="btn btn-primary">
                <Send size={16} />
                <span>Send Message</span>
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
