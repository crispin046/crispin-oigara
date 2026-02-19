import { cn } from '@/lib/utils';
import { useScrollAnimation, useStaggerAnimation } from '@/hooks/useScrollAnimation';
import { insightsConfig } from '@/config';
import { ArrowUpRight, Mail } from 'lucide-react';

export function Insights() {
  const { ref: headerRef, isVisible: headerVisible } = useScrollAnimation({ threshold: 0.2 });
  const { containerRef: cardsRef, visibleItems } = useStaggerAnimation(insightsConfig.articles.length, 100);
  const { ref: formRef, isVisible: formVisible } = useScrollAnimation({ threshold: 0.3 });

  if (!insightsConfig.articles.length) return null;

  return (
    <section id="insights" className="w-full py-20 lg:py-28 bg-white">
      <div className="container-large px-6 lg:px-12">
        {/* Section Header */}
        <div ref={headerRef} className="max-w-3xl mb-16">
          <span
            className={cn(
              'text-xs font-mono uppercase tracking-[0.2em] text-[#6E6E73] transition-all duration-700 ease-out',
              headerVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
            )}
          >
            {insightsConfig.label}
          </span>
          <h2
            className={cn(
              'mt-4 text-[clamp(2rem,4vw,3.5rem)] font-semibold text-[#1D1D1D] leading-[1.1] tracking-[-0.015em] transition-all duration-700 ease-out',
              headerVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
            )}
            style={{ transitionDelay: '100ms' }}
          >
            {insightsConfig.heading}
          </h2>
          <p
            className={cn(
              'mt-4 text-lg text-[#6E6E73] transition-all duration-700 ease-out',
              headerVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
            )}
            style={{ transitionDelay: '200ms' }}
          >
            {insightsConfig.subhead}
          </p>
        </div>

        {/* Articles Grid */}
        <div
          ref={cardsRef}
          className="grid md:grid-cols-3 gap-6"
        >
          {insightsConfig.articles.map((article, index) => (
            <ArticleCard
              key={index}
              article={article}
              isVisible={visibleItems[index]}
            />
          ))}
        </div>

        {/* Newsletter Signup */}
        <div
          ref={formRef}
          className={cn(
            'mt-16 p-8 lg:p-12 bg-[#F6F6F6] border border-[#E5E5E5] transition-all duration-700 ease-out',
            formVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          )}
        >
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
            <div>
              <h3 className="text-xl font-semibold text-[#1D1D1D]">
                {insightsConfig.newsletterTitle}
              </h3>
              <p className="mt-2 text-sm text-[#6E6E73]">
                {insightsConfig.newsletterMicrocopy}
              </p>
            </div>

            <form
              className="flex flex-col sm:flex-row gap-3"
              onSubmit={(e) => {
                e.preventDefault();
                window.open(insightsConfig.substackUrl, '_blank');
              }}
            >
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#6E6E73]" />
                <input
                  type="email"
                  placeholder={insightsConfig.newsletterPlaceholder}
                  className="w-full sm:w-64 pl-10 pr-4 py-3 bg-white border border-[#E5E5E5] text-sm text-[#1D1D1D] placeholder:text-[#6E6E73] focus:outline-none focus:border-[#1D1D1D] transition-colors"
                />
              </div>
              <button
                type="submit"
                className="px-6 py-3 bg-[#1D1D1D] text-white text-sm font-medium hover:bg-[#333] transition-colors"
              >
                {insightsConfig.newsletterButton}
              </button>
            </form>
          </div>

          {/* Substack Link */}
          <div className="mt-6 pt-6 border-t border-[#E5E5E5]">
            <a
              href={insightsConfig.substackUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm text-[#6E6E73] hover:text-[#1D1D1D] transition-colors"
            >
              Read all articles on Substack
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

interface ArticleCardProps {
  article: {
    title: string;
    summary: string;
    image: string;
    href: string;
  };
  isVisible: boolean;
}

function ArticleCard({ article, isVisible }: ArticleCardProps) {
  return (
    <a
      href={article.href}
      target="_blank"
      rel="noopener noreferrer"
      className={cn(
        'group block bg-white border border-[#E5E5E5] hover:border-[#1D1D1D] transition-all duration-500',
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
      )}
    >
      {/* Image */}
      <div className="aspect-[16/10] overflow-hidden">
        <img
          src={article.image}
          alt={article.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
      </div>

      {/* Content */}
      <div className="p-6">
        <h3 className="text-lg font-medium text-[#1D1D1D] group-hover:text-[#333] transition-colors line-clamp-2">
          {article.title}
        </h3>
        <p className="mt-3 text-sm text-[#6E6E73] line-clamp-2">
          {article.summary}
        </p>
        <div className="mt-4 flex items-center gap-2 text-sm font-medium text-[#1D1D1D]">
          Read article
          <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
        </div>
      </div>
    </a>
  );
}
