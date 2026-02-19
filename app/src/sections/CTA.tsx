import { cn } from '@/lib/utils';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';
import { ctaConfig } from '@/config';
import { Calendar, Mail } from 'lucide-react';

export function CTA() {
  const { ref: sectionRef, isVisible } = useScrollAnimation({ threshold: 0.2 });

  return (
    <section id="cta" className="w-full py-20 lg:py-28 bg-white">
      <div className="container-large px-6 lg:px-12">
        <div
          ref={sectionRef}
          className={cn(
            'relative bg-[#1D1D1D] p-10 lg:p-20 transition-all duration-700 ease-out',
            isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-95'
          )}
        >
          <div className="max-w-3xl mx-auto text-center">
            {/* Heading */}
            <h2
              className={cn(
                'text-[clamp(2rem,4vw,3.5rem)] font-semibold text-white leading-[1.1] tracking-[-0.015em] transition-all duration-700 ease-out',
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
              )}
              style={{ transitionDelay: '100ms' }}
            >
              {ctaConfig.heading}
            </h2>

            {/* Description */}
            <p
              className={cn(
                'mt-6 text-lg text-white/70 leading-relaxed transition-all duration-700 ease-out',
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
              )}
              style={{ transitionDelay: '200ms' }}
            >
              {ctaConfig.description}
            </p>

            {/* CTA Button */}
            <div
              className={cn(
                'mt-10 transition-all duration-700 ease-out',
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
              )}
              style={{ transitionDelay: '300ms' }}
            >
              <a
                href={ctaConfig.buttonHref}
                className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-white text-[#1D1D1D] text-sm font-medium hover:bg-white/90 transition-colors"
              >
                <Calendar className="w-4 h-4" />
                {ctaConfig.buttonText}
              </a>
            </div>

            {/* Email */}
            <div
              className={cn(
                'mt-8 transition-all duration-700 ease-out',
                isVisible ? 'opacity-100' : 'opacity-0'
              )}
              style={{ transitionDelay: '400ms' }}
            >
              <a
                href={`mailto:${ctaConfig.email}`}
                className="inline-flex items-center gap-2 text-sm text-white/60 hover:text-white transition-colors"
              >
                <Mail className="w-4 h-4" />
                {ctaConfig.email}
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
