import { AnimatedReveal } from './animated-reveal';

interface Props { config: { rsvpTitle: string; rsvpDescription: string; rsvpUrl: string; rsvpButtonLabel: string; } }

export function RsvpSection({ config }: Props) {
  if (!config.rsvpUrl) return null;

  return (
    <AnimatedReveal>
      <section className="inv-section-decorated" style={{ padding: 'var(--inv-section-py) var(--inv-section-px)', textAlign: 'center' }}>
        <div className="mb-6">
          <h2 className="inv-section-title">{config.rsvpTitle}</h2>
        </div>
        <div className="max-w-md mx-auto inv-card" style={{ padding: '1.75rem 2rem' }}>
          {config.rsvpDescription && (
            <p style={{ fontSize: '0.9375rem', color: 'var(--inv-text-secondary)', lineHeight: 1.7, marginBottom: '1.25rem', whiteSpace: 'pre-line' }}>
              {config.rsvpDescription}
            </p>
          )}
          <a
            href={config.rsvpUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inv-btn inv-btn-primary"
            style={{ width: '100%' }}
          >
            {config.rsvpButtonLabel}
          </a>
        </div>
      </section>
    </AnimatedReveal>
  );
}
