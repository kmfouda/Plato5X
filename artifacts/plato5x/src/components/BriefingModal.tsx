import { useEffect, useRef, useState, type FormEvent } from 'react';
import { ArrowRight, CheckCircle2, Mail, Phone, X } from 'lucide-react';
import { site } from '@/content';
import { Logo } from '@/Logo';

interface BriefingModalProps {
  open: boolean;
  onClose: () => void;
}

export function BriefingModal({ open, onClose }: BriefingModalProps) {
  const [submittedHref, setSubmittedHref] = useState<string | null>(null);
  const [name, setName] = useState('');
  const [company, setCompany] = useState('');
  const [role, setRole] = useState('');
  const [email, setEmail] = useState('');
  const [mwNeeded, setMwNeeded] = useState('20 MW');
  const [message, setMessage] = useState('');
  const firstInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    const focusTimer = window.setTimeout(() => {
      firstInputRef.current?.focus();
    }, 60);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
      window.clearTimeout(focusTimer);
    };
  }, [open, onClose]);

  if (!open) return null;

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!event.currentTarget.reportValidity()) return;

    const lines = [
      `Name: ${name.trim()}`,
      `Company: ${company.trim()}`,
      `Role: ${role.trim() || 'Not specified'}`,
      `Work Email: ${email.trim()}`,
      `MW Needed: ${mwNeeded.trim()}`,
      `Message:\n${message.trim()}`,
    ];

    const subject = encodeURIComponent(
      `${site.contact.mailSubject} — ${company.trim()} (${mwNeeded.trim()})`
    );
    const body = encodeURIComponent(lines.join('\n\n'));
    const mailtoHref = `mailto:${site.contact.email}?subject=${subject}&body=${body}`;

    setSubmittedHref(mailtoHref);
    window.location.href = mailtoHref;
  };

  const handleReset = () => {
    setSubmittedHref(null);
    setName('');
    setCompany('');
    setRole('');
    setEmail('');
    setMwNeeded('20 MW');
    setMessage('');
  };

  return (
    <div
      className="briefing-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="briefing-modal-title"
      data-testid="modal-briefing"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="briefing-dialog">
        <div className="briefing-dialog-header">
          <div>
            <div className="eyebrow-mono" style={{ color: '#F5B700' }}>
              {site.contact.eyebrow}
            </div>
            <h2 id="briefing-modal-title" className="briefing-dialog-title">
              {site.contact.title}
            </h2>
          </div>
          <button
            type="button"
            className="briefing-close"
            onClick={onClose}
            aria-label="Close briefing modal"
            data-testid="button-close-briefing"
          >
            <X size={18} />
          </button>
        </div>

        {submittedHref ? (
          <div className="briefing-success" role="status" aria-live="polite" data-testid="status-briefing-success">
            <div className="briefing-success-icon">
              <CheckCircle2 size={28} />
            </div>
            <h3>Briefing email prepared</h3>
            <p>{site.contact.success}</p>
            <div className="briefing-success-actions">
              <a
                href={submittedHref}
                className="film-btn film-btn-primary"
                data-testid="link-briefing-mailto-fallback"
              >
                <Mail size={15} />
                Open in mail client
              </a>
              <button
                type="button"
                className="film-btn film-btn-ghost"
                onClick={handleReset}
                data-testid="button-briefing-reset"
              >
                Send another inquiry
              </button>
            </div>
            <div className="briefing-direct-bar">
              <span>{site.contact.companyName}</span>
              <div>
                <a href={`tel:${site.contact.phone.replaceAll('-', '')}`}>
                  <Phone size={13} />
                  {site.contact.phone}
                </a>
                <a href={`mailto:${site.contact.email}`}>
                  <Mail size={13} />
                  {site.contact.email}
                </a>
              </div>
            </div>
          </div>
        ) : (
          <form className="briefing-form" onSubmit={handleSubmit} data-testid="form-briefing">
            <p className="briefing-lead">{site.contact.copy}</p>

            <div className="briefing-grid">
              <div className="briefing-field">
                <label htmlFor="briefing-name">Name *</label>
                <input
                  ref={firstInputRef}
                  id="briefing-name"
                  name="name"
                  type="text"
                  required
                  placeholder="Your name"
                  autoComplete="name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  data-testid="input-briefing-name"
                />
              </div>

              <div className="briefing-field">
                <label htmlFor="briefing-company">Company *</label>
                <input
                  id="briefing-company"
                  name="company"
                  type="text"
                  required
                  placeholder="Company or organization"
                  autoComplete="organization"
                  value={company}
                  onChange={(e) => setCompany(e.target.value)}
                  data-testid="input-briefing-company"
                />
              </div>

              <div className="briefing-field">
                <label htmlFor="briefing-role">Role</label>
                <input
                  id="briefing-role"
                  name="role"
                  type="text"
                  placeholder="VP Infrastructure, Developer, etc."
                  autoComplete="organization-title"
                  value={role}
                  onChange={(e) => setRole(e.target.value)}
                  data-testid="input-briefing-role"
                />
              </div>

              <div className="briefing-field">
                <label htmlFor="briefing-email">Work email *</label>
                <input
                  id="briefing-email"
                  name="email"
                  type="email"
                  required
                  placeholder="you@company.com"
                  autoComplete="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  data-testid="input-briefing-email"
                />
              </div>

              <div className="briefing-field briefing-field-full">
                <label htmlFor="briefing-mw">MW needed *</label>
                <div className="mw-pills" role="group" aria-label="Quick megawatt presets">
                  {site.contact.mwOptions.map((preset) => (
                    <button
                      key={preset}
                      type="button"
                      className={`mw-pill ${mwNeeded === preset ? 'is-active' : ''}`}
                      onClick={() => setMwNeeded(preset)}
                      data-testid={`button-mw-preset-${preset.replace(/[^a-zA-Z0-9]/g, '-')}`}
                    >
                      {preset}
                    </button>
                  ))}
                </div>
                <input
                  id="briefing-mw"
                  name="mwNeeded"
                  type="text"
                  required
                  placeholder="e.g. 20 MW (4 modules)"
                  value={mwNeeded}
                  onChange={(e) => setMwNeeded(e.target.value)}
                  data-testid="input-briefing-mw"
                />
              </div>

              <div className="briefing-field briefing-field-full">
                <label htmlFor="briefing-message">Message *</label>
                <textarea
                  id="briefing-message"
                  name="message"
                  required
                  placeholder="Site location, target timeline, utility constraints…"
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  data-testid="input-briefing-message"
                />
              </div>
            </div>

            <div className="briefing-footer-row">
              <div className="briefing-footer-brand">
                <Logo />
                <span>Direct to {site.contact.email}</span>
              </div>
              <button
                type="submit"
                className="film-btn film-btn-primary"
                data-testid="button-submit-briefing"
              >
                {site.contact.submit}
                <ArrowRight size={15} />
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
