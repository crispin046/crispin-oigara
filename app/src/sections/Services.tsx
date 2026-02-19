import { type ElementType } from 'react';
import { cn } from '@/lib/utils';
import { useScrollAnimation, useStaggerAnimation } from '@/hooks/useScrollAnimation';
import { servicesConfig } from '@/config';
import { ArrowUpRight, Workflow, FileText, ClipboardCheck, Shield } from 'lucide-react';

const iconMap: Record<string, ElementType> = {
  Workflow,
  FileText,
  ClipboardCheck,
  Shield,
};

function getIcon(iconName: string): ElementType {
  return iconMap[iconName] || Workflow;
}

export function Services() {
  const { ref: headerRef, isVisible: headerVisible } = useScrollAnimation({ threshold: 0.2 });
  const { containerRef: cardsRef, visibleItems } = useStaggerAnimation(servicesConfig.services.length, 100);

  if (!servicesConfig.services.length) return null;

  return (
    <section id="services" className="w-full py-20 lg:py-28 bg-[#F6F6F6]">
      <div className="container-large px-6 lg:px-12">
        {/* Section Header */}
        <div ref={headerRef} className="max-w-2xl mb-16">
          <span
            className={cn(
              'text-xs font-mono uppercase tracking-[0.2em] text-[#6E6E73] transition-all duration-700 ease-out',
              headerVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
            )}
          >
            {servicesConfig.label}
          </span>
          <h2
            className={cn(
              'mt-4 text-[clamp(2rem,4vw,3.5rem)] font-semibold text-[#1D1D1D] leading-[1.1] tracking-[-0.015em] transition-all duration-700 ease-out',
              headerVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
            )}
            style={{ transitionDelay: '100ms' }}
          >
            {servicesConfig.heading}
          </h2>
        </div>

        {/* Services Grid */}
        <div
          ref={cardsRef}
          className="grid md:grid-cols-2 gap-6"
        >
          {servicesConfig.services.map((service, index) => (
            <ServiceCard
              key={service.title}
              service={service}
              isVisible={visibleItems[index]}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

interface ServiceCardProps {
  service: {
    iconName: string;
    title: string;
    description: string;
    deliverables: string[];
    timeline: string;
    priceRange: string;
    cta: string;
    ctaHref: string;
  };
  isVisible: boolean;
}

function ServiceCard({ service, isVisible }: ServiceCardProps) {
  const Icon = getIcon(service.iconName);

  return (
    <div
      className={cn(
        'group p-8 bg-white border border-[#E5E5E5] hover:border-[#1D1D1D] transition-all duration-500',
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
      )}
    >
      {/* Icon */}
      <div className="w-12 h-12 flex items-center justify-center border border-[#E5E5E5] group-hover:border-[#1D1D1D] transition-colors duration-300">
        <Icon className="w-5 h-5 text-[#1D1D1D]" />
      </div>

      {/* Title */}
      <h3 className="mt-6 text-xl font-semibold text-[#1D1D1D]">
        {service.title}
      </h3>

      {/* Description */}
      <p className="mt-2 text-sm text-[#6E6E73]">
        {service.description}
      </p>

      {/* Deliverables */}
      <ul className="mt-6 space-y-2">
        {service.deliverables.map((item, i) => (
          <li key={i} className="flex items-start gap-2 text-sm text-[#1D1D1D]">
            <span className="w-1 h-1 mt-2 bg-[#6E6E73] rounded-full flex-shrink-0" />
            {item}
          </li>
        ))}
      </ul>

      {/* Meta */}
      <div className="mt-6 pt-6 border-t border-[#E5E5E5] flex flex-wrap gap-4 text-xs font-mono uppercase tracking-wider text-[#6E6E73]">
        <span>{service.timeline}</span>
        <span className="text-[#E5E5E5]">|</span>
        <span>{service.priceRange}</span>
      </div>

      {/* CTA */}
      <a
        href={service.ctaHref}
        className="inline-flex items-center gap-2 mt-6 text-sm font-medium text-[#1D1D1D] hover:gap-3 transition-all duration-200"
      >
        {service.cta}
        <ArrowUpRight className="w-4 h-4" />
      </a>
    </div>
  );
}
