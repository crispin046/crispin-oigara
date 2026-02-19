import { cn } from '@/lib/utils';
import { useScrollAnimation, useStaggerAnimation } from '@/hooks/useScrollAnimation';
import { aboutConfig } from '@/config';
import { ArrowUpRight, Calendar } from 'lucide-react';

export function About() {
  const { ref: sectionRef, isVisible: sectionVisible } = useScrollAnimation({ threshold: 0.15 });
  const { containerRef: statsRef, visibleItems: statsVisible } = useStaggerAnimation(aboutConfig.stats.length, 100);

  return (
    <section id="about" className="w-full py-20 lg:py-28 bg-white">
      <div className="container-large px-6 lg:px-12">
        <div ref={sectionRef} className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-start">
          {/* Left Column - Image */}
          <div
            className={cn(
              'relative aspect-[4/5] overflow-hidden transition-all duration-700 ease-out',
              sectionVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-12'
            )}
          >
            <img
              src={aboutConfig.image}
              alt={aboutConfig.heading}
              className="w-full h-full object-cover"
            />
          </div>

          {/* Right Column - Content */}
          <div
            className={cn(
              'transition-all duration-700 ease-out',
              sectionVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-12'
            )}
            style={{ transitionDelay: '150ms' }}
          >
            {/* Label */}
            <span className="text-xs font-mono uppercase tracking-[0.2em] text-[#6E6E73]">
              {aboutConfig.label}
            </span>

            {/* Name */}
            <h2 className="mt-4 text-[clamp(2.5rem,4vw,4rem)] font-semibold text-[#1D1D1D] leading-[1.05] tracking-[-0.02em]">
              {aboutConfig.heading}
            </h2>

            {/* Bio */}
            <p className="mt-6 text-lg text-[#1D1D1D] leading-relaxed">
              {aboutConfig.bio}
            </p>

            {/* Value Narrative */}
            <div className="mt-8 space-y-3">
              {aboutConfig.valueNarrative.map((item, index) => (
                <div key={index} className="flex items-start gap-3">
                  <span className="w-1.5 h-1.5 mt-2.5 bg-[#1D1D1D] rounded-full flex-shrink-0" />
                  <p className="text-[#6E6E73]">{item}</p>
                </div>
              ))}
            </div>

            {/* Stats */}
            <div
              ref={statsRef}
              className="mt-10 pt-10 border-t border-[#E5E5E5] grid grid-cols-3 gap-6"
            >
              {aboutConfig.stats.map((stat, index) => (
                <div
                  key={index}
                  className={cn(
                    'transition-all duration-700 ease-out',
                    statsVisible[index] ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
                  )}
                >
                  <span className="block text-3xl lg:text-4xl font-semibold text-[#1D1D1D]">
                    {stat.value}
                  </span>
                  <span className="mt-1 text-xs text-[#6E6E73] uppercase tracking-wider">
                    {stat.label}
                  </span>
                </div>
              ))}
            </div>

            {/* CTAs */}
            <div className="mt-10 flex flex-col sm:flex-row gap-4">
              <a
                href={aboutConfig.ctaHref}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-[#1D1D1D] text-white text-sm font-medium hover:bg-[#333] transition-colors"
              >
                <Calendar className="w-4 h-4" />
                {aboutConfig.ctaLabel}
              </a>
              <a
                href={aboutConfig.linkedinHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 border border-[#1D1D1D] text-[#1D1D1D] text-sm font-medium hover:bg-[#1D1D1D] hover:text-white transition-colors"
              >
                Connect on LinkedIn
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
