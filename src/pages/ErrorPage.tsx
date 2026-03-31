import React from 'react';
import { Home, RefreshCw, AlertTriangle, ChevronDown, ChevronUp } from 'lucide-react';
import ScrollReveal from '../components/ui/ScrollReveal';
import HeroSection from '../components/HeroSection';
import GradientSection from '../components/GradientSection';

interface ErrorPageProps {
  error?: Error | null;
  onReset?: () => void;
}

const ErrorPage: React.FC<ErrorPageProps> = ({ error, onReset }) => {
  const [showDetails, setShowDetails] = React.useState(false);

  const handleGoHome = () => {
    window.location.href = '/';
  };

  const handleReset = () => {
    if (onReset) {
      onReset();
    } else {
      window.location.reload();
    }
  };

  return (
    <div className="flex flex-col w-full">
      {/* HERO HEADER */}
      <HeroSection className="min-h-[55vh] py-32 flex items-center justify-center">
        <div className="text-center max-w-3xl px-4 mx-auto">
          <ScrollReveal animation="fade-up">
            <div className="flex items-center justify-center mb-6">
              <div className="p-4 bg-[var(--primary)]/20 rounded-full">
                <AlertTriangle size={48} className="text-[var(--primary)]" />
              </div>
            </div>
          </ScrollReveal>
          <ScrollReveal animation="fade-up" delay={0.15}>
            <h1 className="text-white text-shadow-glow mb-6">
              SOMETHING WENT WRONG
            </h1>
          </ScrollReveal>
          <ScrollReveal animation="fade-up" delay={0.3}>
            <p className="font-body text-lg md:text-xl text-white/80 max-w-xl mx-auto leading-relaxed">
              An unexpected error occurred. Please try refreshing the page or
              return to the home page.
            </p>
          </ScrollReveal>
        </div>
      </HeroSection>

      {/* ACTIONS + ERROR DETAILS SECTION */}
      <GradientSection>
        <div className="max-w-2xl mx-auto">
          <ScrollReveal animation="fade-up">
            <div className="text-center mb-10">
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <button
                  onClick={handleReset}
                  className="btn btn-primary px-6 py-3 text-xs uppercase tracking-widest shadow-lg shadow-[var(--primary)]/20 hover:bg-[var(--primary-hover)] w-full sm:w-auto"
                >
                  <RefreshCw size={16} />
                  <span>Try Again</span>
                </button>

                <button
                  onClick={handleGoHome}
                  className="btn btn-outline px-6 py-3 text-xs uppercase tracking-widest w-full sm:w-auto"
                >
                  <Home size={16} />
                  <span>Go to Home</span>
                </button>
              </div>
            </div>

            {/* ERROR DETAILS (collapsible) */}
            {error && (
              <div className="bg-[var(--surface)] border border-[var(--border)] rounded-2xl overflow-hidden">
                <button
                  onClick={() => setShowDetails((prev) => !prev)}
                  className="w-full flex items-center justify-between px-6 py-4 hover:bg-[var(--primary)]/5 transition-colors"
                >
                  <span className="font-heading text-[10px] uppercase tracking-[0.2em] text-[var(--foreground-muted)]">
                    Error Details
                  </span>
                  {showDetails ? (
                    <ChevronUp size={16} className="text-[var(--foreground-muted)]" />
                  ) : (
                    <ChevronDown size={16} className="text-[var(--foreground-muted)]" />
                  )}
                </button>

                {showDetails && (
                  <div className="px-6 pb-6 border-t border-[var(--border)]">
                    <p className="font-heading text-xs text-[var(--primary)] mt-4 mb-2">
                      {error.name}: {error.message}
                    </p>
                    {error.stack && (
                      <pre className="font-body text-[11px] text-[var(--foreground-muted)] whitespace-pre-wrap break-all leading-relaxed max-h-48 overflow-y-auto">
                        {error.stack}
                      </pre>
                    )}
                  </div>
                )}
              </div>
            )}
          </ScrollReveal>
        </div>
      </GradientSection>
    </div>
  );
};

export default ErrorPage;
