import { useState, useEffect, type MouseEvent } from 'react';
import { cn } from '@/lib/utils';
import { navigationConfig } from '@/config';
import { Calendar } from 'lucide-react';

export function Navigation() {
  if (!navigationConfig.logo && navigationConfig.links.length === 0) return null;

  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Fade in navbar after page load
    const timer = setTimeout(() => {
      setIsVisible(true);
    }, 800);

    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 100);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (e: MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMenuOpen(false);
    }
  };

  return (
    <>
      <nav
        className={cn(
          'fixed top-0 left-0 right-0 z-50 transition-all duration-500 ease-out',
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-4',
          isScrolled ? 'bg-white/95 backdrop-blur-md shadow-sm' : 'bg-transparent'
        )}
      >
        <div className="w-full px-6 lg:px-12 py-4">
          <div className="flex items-center justify-between">
            {/* Logo */}
            {navigationConfig.logo && (
              <a href="#" className="flex items-center">
                <span className={cn(
                  "text-xl font-semibold tracking-tight transition-colors duration-500",
                  isScrolled ? "text-[#1D1D1D]" : "text-[#1D1D1D]"
                )}>
                  {navigationConfig.logo}
                </span>
              </a>
            )}

            {/* Desktop Navigation */}
            {navigationConfig.links.length > 0 && (
              <div className="hidden lg:flex items-center gap-8">
                {navigationConfig.links.map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    onClick={(e) => handleNavClick(e, link.href)}
                    className={cn(
                      "text-sm transition-colors duration-300 relative group",
                      isScrolled ? "text-[#1D1D1D]/80 hover:text-[#1D1D1D]" : "text-[#1D1D1D]/80 hover:text-[#1D1D1D]"
                    )}
                  >
                    {link.label}
                    <span className={cn(
                      "absolute -bottom-1 left-0 w-0 h-px transition-all duration-300 group-hover:w-full",
                      isScrolled ? "bg-[#1D1D1D]" : "bg-[#1D1D1D]"
                    )} />
                  </a>
                ))}
              </div>
            )}

            {/* Contact Button */}
            {navigationConfig.contactLabel && (
              <div className="hidden lg:block">
                <a
                  href={navigationConfig.contactHref || "#contact"}
                  className={cn(
                    "inline-flex items-center gap-2 px-4 py-2 text-sm font-medium transition-all duration-300",
                    isScrolled 
                      ? "bg-[#1D1D1D] text-white hover:bg-[#333]" 
                      : "bg-[#1D1D1D] text-white hover:bg-[#333]"
                  )}
                >
                  <Calendar className="w-4 h-4" />
                  {navigationConfig.contactLabel}
                </a>
              </div>
            )}

            {/* Mobile Menu Button */}
            {navigationConfig.links.length > 0 && (
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="lg:hidden relative w-8 h-6 flex flex-col justify-between"
                aria-label="Toggle menu"
              >
                <span
                  className={cn(
                    'w-full h-0.5 transition-all duration-500 ease-out origin-center',
                    'bg-[#1D1D1D]',
                    isMenuOpen && 'translate-y-[10px] rotate-[-45deg]'
                  )}
                />
                <span
                  className={cn(
                    'w-full h-0.5 transition-all duration-300 ease-out',
                    'bg-[#1D1D1D]',
                    isMenuOpen && 'scale-0 opacity-0'
                  )}
                />
                <span
                  className={cn(
                    'w-full h-0.5 transition-all duration-500 ease-out origin-center',
                    'bg-[#1D1D1D]',
                    isMenuOpen && '-translate-y-[10px] rotate-[45deg]'
                  )}
                />
              </button>
            )}
          </div>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      {navigationConfig.links.length > 0 && (
        <div
          className={cn(
            'fixed inset-0 z-40 bg-white transition-all duration-500 ease-out lg:hidden',
            isMenuOpen ? 'opacity-100 visible' : 'opacity-0 invisible pointer-events-none'
          )}
        >
          <div className="flex flex-col items-center justify-center h-full gap-8">
            {navigationConfig.links.map((link, index) => (
              <a
                key={link.label}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className={cn(
                  'text-2xl font-semibold text-[#1D1D1D] transition-all duration-500 ease-out',
                  isMenuOpen
                    ? 'opacity-100 translate-y-0'
                    : 'opacity-0 translate-y-8'
                )}
                style={{ transitionDelay: isMenuOpen ? `${index * 100}ms` : '0ms' }}
              >
                {link.label}
              </a>
            ))}
            {navigationConfig.contactLabel && (
              <a
                href={navigationConfig.contactHref || "#contact"}
                className={cn(
                  'inline-flex items-center gap-2 px-6 py-3 bg-[#1D1D1D] text-white text-sm font-medium transition-all duration-500 ease-out mt-4',
                  isMenuOpen ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                )}
                style={{ transitionDelay: isMenuOpen ? '400ms' : '0ms' }}
              >
                <Calendar className="w-4 h-4" />
                {navigationConfig.contactLabel}
              </a>
            )}
          </div>
        </div>
      )}
    </>
  );
}
