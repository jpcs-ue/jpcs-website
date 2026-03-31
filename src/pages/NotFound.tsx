import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Home, ArrowLeft, Search } from 'lucide-react';
import ScrollReveal from '../components/ui/ScrollReveal';
import HeroSection from '../components/HeroSection';
import GradientSection from '../components/GradientSection';

const NotFound: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col w-full">
      {/* HERO HEADER */}
      <HeroSection className="min-h-[60vh] py-32 flex items-center justify-center">
        <div className="text-center max-w-3xl px-4 mx-auto">
          <ScrollReveal animation="fade-up">
            <div className="flex items-center justify-center mb-4">
              <Search size={40} className="text-[var(--primary)] opacity-80" />
            </div>
            <p className="font-logo text-[10rem] md:text-[14rem] leading-none text-[var(--primary)] text-shadow-glow select-none">
              404
            </p>
          </ScrollReveal>
          <ScrollReveal animation="fade-up" delay={0.15}>
            <h1 className="text-white text-shadow-glow mt-2 mb-6">
              PAGE NOT FOUND
            </h1>
          </ScrollReveal>
          <ScrollReveal animation="fade-up" delay={0.3}>
            <p className="font-body text-lg md:text-xl text-white/80 max-w-xl mx-auto leading-relaxed">
              The page you're looking for doesn't exist or may have been moved.
              Double-check the URL and try again.
            </p>
          </ScrollReveal>
        </div>
      </HeroSection>

      {/* ACTIONS SECTION */}
      <GradientSection>
        <div className="max-w-2xl mx-auto text-center">
          <ScrollReveal animation="fade-up">
            <h2 className="text-[var(--foreground)] mb-4">LOST YOUR WAY?</h2>
            <p className="font-body text-[var(--foreground-muted)] mb-10 leading-relaxed">
              No worries — head back to where you started or explore what we have
              to offer.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <button
                onClick={() => navigate('/')}
                className="btn btn-primary px-6 py-3 text-xs uppercase tracking-widest shadow-lg shadow-[var(--primary)]/20 hover:bg-[var(--primary-hover)] w-full sm:w-auto"
              >
                <Home size={16} />
                <span>Go to Home</span>
              </button>

              <button
                onClick={() => navigate(-1)}
                className="btn btn-outline px-6 py-3 text-xs uppercase tracking-widest w-full sm:w-auto"
              >
                <ArrowLeft size={16} />
                <span>Go Back</span>
              </button>
            </div>
          </ScrollReveal>
        </div>
      </GradientSection>
    </div>
  );
};

export default NotFound;
