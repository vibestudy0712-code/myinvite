import { AnimatedReveal } from './animated-reveal';

interface Props { config: { messageTitle: string; messageBody: string; messageAlign: 'center' | 'left'; } }

export function MessageSection({ config }: Props) {
  if (!config.messageBody) return null;

  return (
    <AnimatedReveal>
      <section className="inv-section-decorated" style={{ padding: 'var(--inv-section-py) var(--inv-section-px)' }}>
        <div className="text-center mb-6">
          <h2 className="inv-section-title">{config.messageTitle}</h2>
        </div>
        <div className="max-w-lg mx-auto inv-card" style={{ padding: '1.75rem 2rem' }}>
          <p
            style={{
              whiteSpace: 'pre-line',
              fontSize: '1rem',
              lineHeight: 1.9,
              color: 'var(--inv-text-primary)',
              textAlign: config.messageAlign || 'center',
            }}
          >
            {config.messageBody}
          </p>
        </div>
      </section>
    </AnimatedReveal>
  );
}
