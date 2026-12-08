import { useState } from 'react';
import { ExternalLink, Lock } from 'lucide-react';
import { ECATALOG_URL, INTERNAL_WEBSITE_URL } from '../utils/rfq';

const FOOTER_LINKS = [
  { label: 'About Us', href: '#about' },
  { label: 'Categories', href: '#categories' },
  { label: 'E-Catalog', href: '#e-catalog' },
  { label: 'How It Works', href: '#how-it-works' },
  { label: 'Legality', href: '#legality' },
  { label: 'Request Quote', href: '#contact' },
];

export default function Footer() {
  const [logoError, setLogoError] = useState(false);

  return (
    <footer className="border-t border-slate-200 bg-[#F3F6FA]">
      <div className="mx-auto max-w-[1200px] px-6 py-10">
        <div className="grid grid-cols-1 items-center gap-8 md:grid-cols-12">
          {/* Left: Official DQH Logo + Tagline */}
          <div className="md:col-span-4">
            <a
              href="#top"
              className="inline-flex shrink-0 items-center"
              aria-label="Back to top — PT DomestiQ Hub Indonesia"
            >
              {!logoError ? (
                <img
                  src={`${import.meta.env.BASE_URL}assets/aistudio/Screenshot_2026-11-23_103501_21c89ab0.png`}
                  alt="DQH — PT DomestiQ Hub Indonesia"
                  className="h-8 w-auto object-contain"
                  referrerPolicy="no-referrer"
                  onError={() => setLogoError(true)}
                />
              ) : (
                <span className="font-display text-base font-extrabold text-[#0B2C4D]">
                  DQH — PT DomestiQ Hub Indonesia
                </span>
              )}
            </a>
            <p className="mt-2.5 text-xs leading-relaxed text-slate-500">
              Multi-Category Procurement. One Partner. · www.domestiqhub.com
            </p>
          </div>

          {/* Center: Clean Footer Nav Links */}
          <nav
            aria-label="Footer Navigation"
            className="flex flex-wrap items-center gap-x-6 gap-y-2 md:col-span-5 md:justify-center"
          >
            {FOOTER_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="whitespace-nowrap text-xs font-medium text-slate-600 transition-colors hover:text-[#0B2C4D] sm:text-sm"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Right: E-Catalog Action */}
          <div className="flex flex-col items-start gap-1.5 text-xs text-slate-500 md:col-span-3 md:items-end md:text-right">
            <a
              href={ECATALOG_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 font-semibold text-[#155799] transition-colors hover:text-[#0B2C4D] hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#155799]"
            >
              <span>Open B2B E-Catalog</span>
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
            <p>Bekasi, West Java · Indonesia</p>
          </div>
        </div>

        {/* Very Bottom Bar: Copyright & Internal Website Access */}
        <div className="mt-8 flex flex-col items-start justify-between gap-3 border-t border-slate-200/80 pt-5 text-xs text-slate-500 sm:flex-row sm:items-center">
          <p>© 2026 PT DomestiQ Hub Indonesia. All Rights Reserved.</p>
          <a
            href={INTERNAL_WEBSITE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 font-medium text-slate-500 transition-colors hover:text-[#0B2C4D] hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#155799]"
          >
            <Lock className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Internal Website</span>
          </a>
        </div>
      </div>
    </footer>
  );
}
