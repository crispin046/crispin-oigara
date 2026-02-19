import { cn } from '@/lib/utils';
import { useScrollAnimation, useStaggerAnimation } from '@/hooks/useScrollAnimation';
import { problemConfig } from '@/config';
import { AlertCircle } from 'lucide-react';

export function Problem() {
  const { ref: sectionRef, isVisible: sectionVisible } = useScrollAnimation({ threshold: 0.1 });
  const { containerRef: itemsRef, visibleItems } = useStaggerAnimation(problemConfig.problems.length, 80);

  if (!problemConfig.problems.length) return null;

  return (
    <section id="problem" className="w-full py-20 lg:py-28 bg-[#F6F6F6]">
      <div className="container-large px-6 lg:px-12">
        {/* Top Divider */}
        <div className="w-full h-px bg-[#E5E5E5] mb-12" />
        
        <div ref={sectionRef} className="max-w-5xl">
          {/* Section Header */}
          <div
            className={cn(
              'transition-all duration-700 ease-out',
              sectionVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
            )}
          >
            <span className="text-xs font-mono uppercase tracking-[0.2em] text-[#6E6E73]">
              {problemConfig.label}
            </span>
          </div>

          <h2
            className={cn(
              'mt-4 text-[clamp(2rem,4vw,3.5rem)] font-semibold text-[#1D1D1D] leading-[1.1] tracking-[-0.015em] transition-all duration-700 ease-out',
              sectionVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
            )}
            style={{ transitionDelay: '100ms' }}
          >
            {problemConfig.heading}
          </h2>

          <p
            className={cn(
              'mt-6 text-lg text-[#6E6E73] leading-relaxed max-w-2xl transition-all duration-700 ease-out',
              sectionVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
            )}
            style={{ transitionDelay: '200ms' }}
          >
            {problemConfig.intro}
          </p>
        </div>

        {/* Problems Grid */}
        <div
          ref={itemsRef}
          className="mt-16 grid md:grid-cols-2 gap-x-8 gap-y-8"
        >
          {problemConfig.problems.map((problem, index) => (
            <div
              key={index}
              className={cn(
                'group flex gap-4 p-6 bg-white border border-[#E5E5E5] hover:border-[#1D1D1D] transition-all duration-300',
                visibleItems[index] ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              )}
            >
              <div className="flex-shrink-0 mt-1">
                <AlertCircle className="w-5 h-5 text-[#6E6E73] group-hover:text-[#1D1D1D] transition-colors" />
              </div>
              <div>
                <h3 className="text-base font-medium text-[#1D1D1D]">
                  {problem.title}
                </h3>
                <p className="mt-2 text-sm text-[#6E6E73] leading-relaxed">
                  {problem.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
