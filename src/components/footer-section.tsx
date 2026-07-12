import { AnimatedReveal } from './animated-reveal';

interface Props { config: { closingMessage: string; closingMessageEn?: string; showPoweredBy: boolean; } }

export function FooterSection({ config }: Props) {
  return (
    <AnimatedReveal>
      <footer
        className="relative overflow-hidden py-8 text-center text-xs"
        style={{ color: 'var(--inv-text-secondary)', background: 'linear-gradient(180deg, var(--inv-bg-alt) 0%, var(--inv-bg) 100%)' }}
      >
        <div className="absolute inset-0 pointer-events-none" style={{ background: 'radial-gradient(ellipse at 50% 0%, var(--inv-accent-glow) 0%, transparent 60%)' }} />
        <div className="relative">
          <div style={{ width: '24px', height: '1px', margin: '0 auto 1rem', background: 'linear-gradient(90deg, transparent, var(--inv-card-border), transparent)' }} />
          {config.closingMessage && (
            <p style={{ fontSize: '0.9375rem', color: 'var(--inv-text-secondary)', lineHeight: 1.8, whiteSpace: 'pre-line', maxWidth: '24rem', margin: '0 auto 1.25rem' }}>
              {config.closingMessage}
            </p>
          )}
          {config.showPoweredBy && (
            <a
              href="https://linkmap.pages.dev"
              target="_blank"
              rel="noopener noreferrer"
              className="opacity-50 hover:opacity-100 transition-opacity"
            >
              Powered by Linkmap
            </a>
          )}
        </div>
      </footer>
    </AnimatedReveal>
  );
}
