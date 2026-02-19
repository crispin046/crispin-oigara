import { cn } from '@/lib/utils';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';
import { solutionsConfig } from '@/config';
import { ArrowUpRight } from 'lucide-react';

export function Solutions() {
  const { ref: headerRef, isVisible: headerVisible } = useScrollAnimation({ threshold: 0.2 });

  if (!solutionsConfig.caseStudies.length) return null;

  return (
    <section id="solutions" className="w-full py-20 lg:py-28 bg-white">
      <div className="container-large px-6 lg:px-12">
        {/* Section Header */}
        <div ref={headerRef} className="max-w-3xl mb-16">
          <span
            className={cn(
              'text-xs font-mono uppercase tracking-[0.2em] text-[#6E6E73] transition-all duration-700 ease-out',
              headerVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
            )}
          >
            {solutionsConfig.label}
          </span>
          <h2
            className={cn(
              'mt-4 text-[clamp(2rem,4vw,3.5rem)] font-semibold text-[#1D1D1D] leading-[1.1] tracking-[-0.015em] transition-all duration-700 ease-out',
              headerVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
            )}
            style={{ transitionDelay: '100ms' }}
          >
            {solutionsConfig.heading}
          </h2>
          <p
            className={cn(
              'mt-4 text-lg text-[#6E6E73] transition-all duration-700 ease-out',
              headerVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
            )}
            style={{ transitionDelay: '200ms' }}
          >
            {solutionsConfig.subhead}
          </p>
        </div>

        {/* Case Studies */}
        <div className="space-y-16 lg:space-y-24">
          {solutionsConfig.caseStudies.map((study, index) => (
            <CaseStudyCard key={index} study={study} index={index} isReversed={index % 2 === 1} />
          ))}
        </div>
      </div>
    </section>
  );
}

interface CaseStudyCardProps {
  study: {
    title: string;
    context: string;
    problem: string;
    approach: string;
    tech: string;
    impact: string;
    cta: string;
    ctaHref: string;
    image: string;
  };
  index: number;
  isReversed: boolean;
}

function CaseStudyCard({ study, isReversed }: CaseStudyCardProps) {
  const { ref: cardRef, isVisible } = useScrollAnimation({ threshold: 0.15 });

  return (
    <div
      ref={cardRef}
      className={cn(
        'grid lg:grid-cols-2 gap-8 lg:gap-16 items-center',
        isReversed ? 'lg:flex-row-reverse' : ''
      )}
    >
      {/* Image */}
      <div
        className={cn(
          'relative aspect-[16/10] overflow-hidden transition-all duration-700 ease-out',
          isReversed ? 'lg:order-2' : 'lg:order-1',
          isVisible ? 'opacity-100 translate-x-0' : `opacity-0 ${isReversed ? 'translate-x-12' : '-translate-x-12'}`
        )}
      >
        <img
          src={study.image}
          alt={study.title}
          className="w-full h-full object-cover"
        />
      </div>

      {/* Content */}
      <div
        className={cn(
          'transition-all duration-700 ease-out',
          isReversed ? 'lg:order-1' : 'lg:order-2',
          isVisible ? 'opacity-100 translate-x-0' : `opacity-0 ${isReversed ? '-translate-x-12' : 'translate-x-12'}`
        )}
        style={{ transitionDelay: '150ms' }}
      >
        <h3 className="text-2xl lg:text-3xl font-semibold text-[#1D1D1D] tracking-[-0.01em]">
          {study.title}
        </h3>

        <div className="mt-6 space-y-4">
          <div>
            <span className="text-xs font-mono uppercase tracking-[0.15em] text-[#6E6E73]">Context</span>
            <p className="mt-1 text-[#1D1D1D]">{study.context}</p>
          </div>

          <div>
            <span className="text-xs font-mono uppercase tracking-[0.15em] text-[#6E6E73]">Problem</span>
            <p className="mt-1 text-[#6E6E73]">{study.problem}</p>
          </div>

          <div>
            <span className="text-xs font-mono uppercase tracking-[0.15em] text-[#6E6E73]">Approach</span>
            <p className="mt-1 text-[#1D1D1D]">{study.approach}</p>
          </div>

          <div>
            <span className="text-xs font-mono uppercase tracking-[0.15em] text-[#6E6E73]">Tech</span>
            <p className="mt-1 text-sm text-[#6E6E73]">{study.tech}</p>
          </div>

          <div className="pt-2">
            <span className="text-xs font-mono uppercase tracking-[0.15em] text-[#6E6E73]">Impact</span>
            <p className="mt-1 text-[#1D1D1D] font-medium">{study.impact}</p>
          </div>
        </div>

        <a
          href={study.ctaHref}
          className="inline-flex items-center gap-2 mt-8 text-sm font-medium text-[#1D1D1D] hover:gap-3 transition-all duration-200 group"
        >
          {study.cta}
          <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
        </a>
      </div>

      {/* Separator Line */}
      <div className="lg:col-span-2">
        <div
          className={cn(
            'h-px bg-[#E5E5E5] transition-all duration-1000 ease-out origin-left',
            isVisible ? 'scale-x-100' : 'scale-x-0'
          )}
          style={{ transitionDelay: '300ms' }}
        />
      </div>
    </div>
  );
}
