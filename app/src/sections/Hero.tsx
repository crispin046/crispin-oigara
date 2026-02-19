import { useEffect, useState } from 'react';
import { cn } from '@/lib/utils';
import { heroConfig } from '@/config';
import { ArrowRight, Calendar } from 'lucide-react';

export function Hero() {
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoaded(true);
    }, 100);
    return () => clearTimeout(timer);
  }, []);

  return (
    <section
      id="hero"
      className="relative w-full min-h-screen bg-white overflow-hidden"
    >
      {/* Split Screen Layout */}
      <div className="flex flex-col lg:flex-row min-h-screen">
        {/* Left Panel - Content */}
        <div className="w-full lg:w-1/2 min-h-[60vh] lg:min-h-screen flex flex-col justify-center px-6 sm:px-10 lg:px-16 xl:px-24 py-20 lg:py-0 relative z-10">
          {/* Vertical Divider (desktop only) */}
          <div className="hidden lg:block absolute right-0 top-[10vh] bottom-[10vh] w-px bg-[#E5E5E5]" />
          
          {/* Content Block */}
          <div className="max-w-xl">
            {/* Meta Label */}
            <div
              className={cn(
                'transition-all duration-700 ease-out',
                isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
              )}
            >
              <span className="text-xs font-mono uppercase tracking-[0.2em] text-[#6E6E73]">
                {heroConfig.metaLabel}
              </span>
            </div>

            {/* Headline */}
            <h1
              className={cn(
                'mt-6 text-[clamp(2.5rem,5vw,4.5rem)] font-semibold text-[#1D1D1D] leading-[1.05] tracking-[-0.02em] transition-all duration-700 ease-out',
                isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
              )}
              style={{ transitionDelay: '100ms' }}
            >
              {heroConfig.headline}
            </h1>

            {/* Subheadline */}
            <p
              className={cn(
                'mt-6 text-lg text-[#6E6E73] leading-relaxed transition-all duration-700 ease-out',
                isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
              )}
              style={{ transitionDelay: '200ms' }}
            >
              {heroConfig.subheadline}
            </p>

            {/* CTA Row */}
            <div
              className={cn(
                'mt-10 flex flex-col sm:flex-row gap-4 transition-all duration-700 ease-out',
                isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
              )}
              style={{ transitionDelay: '300ms' }}
            >
              <a
                href={heroConfig.primaryCTAHref}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-[#1D1D1D] text-white text-sm font-medium hover:bg-[#333] transition-colors duration-200"
              >
                {heroConfig.primaryCTA}
                <ArrowRight className="w-4 h-4" />
              </a>
              <a
                href={heroConfig.secondaryCTAHref}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 border border-[#1D1D1D] text-[#1D1D1D] text-sm font-medium hover:bg-[#1D1D1D] hover:text-white transition-colors duration-200"
              >
                <Calendar className="w-4 h-4" />
                {heroConfig.secondaryCTA}
              </a>
            </div>

            {/* Authority Tags */}
            <div
              className={cn(
                'mt-10 flex flex-wrap gap-3 transition-all duration-700 ease-out',
                isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
              )}
              style={{ transitionDelay: '400ms' }}
            >
              {['AI Systems', 'Automation', 'Governance'].map((tag) => (
                <span
                  key={tag}
                  className="px-3 py-1 text-xs font-mono uppercase tracking-wider text-[#6E6E73] border border-[#E5E5E5]"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          {/* Bottom Microcopy */}
          <div
            className={cn(
              'absolute bottom-8 left-6 sm:left-10 lg:left-16 xl:left-24 transition-all duration-700 ease-out',
              isLoaded ? 'opacity-100' : 'opacity-0'
            )}
            style={{ transitionDelay: '500ms' }}
          >
            <span className="text-xs font-mono uppercase tracking-[0.15em] text-[#6E6E73]">
              {heroConfig.microcopy}
            </span>
          </div>
        </div>

        {/* Right Panel - Image */}
        <div className="w-full lg:w-1/2 min-h-[50vh] lg:min-h-screen relative">
          <div
            className={cn(
              'absolute inset-0 transition-all duration-1000 ease-out',
              isLoaded ? 'opacity-100 scale-100' : 'opacity-0 scale-105'
            )}
            style={{ transitionDelay: '200ms' }}
          >
            <img
              src={heroConfig.backgroundImage}
              alt="Crispin Oigara"
              className="w-full h-full object-cover object-top"
            />
            {/* Subtle gradient overlay for text readability on mobile */}
            <div className="absolute inset-0 bg-gradient-to-t from-white/20 to-transparent lg:hidden" />
          </div>
        </div>
      </div>
    </section>
  );
}
