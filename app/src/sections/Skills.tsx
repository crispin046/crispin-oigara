import { cn } from '@/lib/utils';
import { useScrollAnimation, useStaggerAnimation } from '@/hooks/useScrollAnimation';
import { skillsConfig } from '@/config';

export function Skills() {
  const { ref: headerRef, isVisible: headerVisible } = useScrollAnimation({ threshold: 0.2 });
  const { containerRef: skillsRef, visibleItems } = useStaggerAnimation(skillsConfig.skills.length, 80);

  if (!skillsConfig.skills.length) return null;

  return (
    <section id="skills" className="w-full py-20 lg:py-28 bg-[#F6F6F6]">
      <div className="container-large px-6 lg:px-12">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-24">
          {/* Left Column - Header */}
          <div ref={headerRef}>
            <span
              className={cn(
                'text-xs font-mono uppercase tracking-[0.2em] text-[#6E6E73] transition-all duration-700 ease-out',
                headerVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
              )}
            >
              {skillsConfig.label}
            </span>
            <h2
              className={cn(
                'mt-4 text-[clamp(2rem,4vw,3.5rem)] font-semibold text-[#1D1D1D] leading-[1.1] tracking-[-0.015em] transition-all duration-700 ease-out',
                headerVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
              )}
              style={{ transitionDelay: '100ms' }}
            >
              {skillsConfig.heading}
            </h2>
            <p
              className={cn(
                'mt-4 text-lg text-[#6E6E73] transition-all duration-700 ease-out',
                headerVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
              )}
              style={{ transitionDelay: '200ms' }}
            >
              {skillsConfig.subhead}
            </p>
          </div>

          {/* Right Column - Skills List */}
          <div ref={skillsRef} className="space-y-8">
            {skillsConfig.skills.map((skill, index) => (
              <SkillBar
                key={skill.name}
                skill={skill}
                isVisible={visibleItems[index]}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

interface SkillBarProps {
  skill: {
    name: string;
    level: number;
  };
  isVisible: boolean;
}

function SkillBar({ skill, isVisible }: SkillBarProps) {
  return (
    <div
      className={cn(
        'transition-all duration-700 ease-out',
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
      )}
    >
      <div className="flex justify-between items-center mb-2">
        <span className="text-sm font-medium text-[#1D1D1D]">{skill.name}</span>
        <span className="text-xs font-mono text-[#6E6E73]">{skill.level}%</span>
      </div>
      <div className="h-1 bg-[#E5E5E5] overflow-hidden">
        <div
          className={cn(
            'h-full bg-[#1D1D1D] transition-all duration-1000 ease-out',
            isVisible ? 'w-full' : 'w-0'
          )}
          style={{
            width: isVisible ? `${skill.level}%` : '0%',
            transitionDelay: '200ms',
          }}
        />
      </div>
    </div>
  );
}
