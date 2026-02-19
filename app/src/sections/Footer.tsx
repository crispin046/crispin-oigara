import { type ElementType } from 'react';
import { footerConfig } from '@/config';
import { Linkedin, Twitter, Youtube, Facebook } from 'lucide-react';

const iconMap: Record<string, ElementType> = {
  Linkedin,
  Twitter,
  Youtube,
  Facebook,
};

function getIcon(iconName: string): ElementType {
  return iconMap[iconName] || Linkedin;
}

export function Footer() {
  if (!footerConfig.logo) return null;

  return (
    <footer className="w-full py-16 lg:py-20 bg-[#F6F6F6]">
      <div className="container-large px-6 lg:px-12">
        {/* Top Divider */}
        <div className="w-full h-px bg-[#E5E5E5] mb-12" />

        <div className="grid lg:grid-cols-12 gap-12 lg:gap-8">
          {/* Brand Column */}
          <div className="lg:col-span-5">
            <span className="text-xl font-semibold text-[#1D1D1D]">
              {footerConfig.logo}
            </span>
            <p className="mt-4 text-sm text-[#6E6E73] max-w-sm">
              {footerConfig.description}
            </p>

            {/* Contact Info */}
            <div className="mt-6 space-y-2">
              <a
                href={`mailto:${footerConfig.contactEmail}`}
                className="block text-sm text-[#1D1D1D] hover:text-[#6E6E73] transition-colors"
              >
                {footerConfig.contactEmail}
              </a>
              <a
                href={`tel:${footerConfig.contactPhone.replace(/\s/g, '')}`}
                className="block text-sm text-[#1D1D1D] hover:text-[#6E6E73] transition-colors"
              >
                {footerConfig.contactPhone}
              </a>
              <span className="block text-sm text-[#6E6E73]">
                {footerConfig.location}
              </span>
            </div>

            {/* Social Links */}
            <div className="mt-6 flex gap-3">
              {footerConfig.socialLinks.map((social) => {
                const Icon = getIcon(social.iconName);
                return (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 flex items-center justify-center border border-[#E5E5E5] text-[#6E6E73] hover:border-[#1D1D1D] hover:text-[#1D1D1D] transition-colors"
                    aria-label={social.label}
                  >
                    <Icon className="w-4 h-4" />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Link Columns */}
          {footerConfig.columns.map((column) => (
            <div key={column.title} className="lg:col-span-2">
              <h4 className="text-xs font-mono uppercase tracking-[0.15em] text-[#6E6E73]">
                {column.title}
              </h4>
              <ul className="mt-4 space-y-3">
                {column.links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="text-sm text-[#1D1D1D] hover:text-[#6E6E73] transition-colors"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom Row */}
        <div className="mt-16 pt-8 border-t border-[#E5E5E5] flex flex-col sm:flex-row justify-between items-center gap-4">
          <span className="text-xs text-[#6E6E73]">
            {footerConfig.copyright}
          </span>
          <span className="text-xs text-[#6E6E73]">
            AI Systems • Automation • Governance
          </span>
        </div>
      </div>
    </footer>
  );
}
