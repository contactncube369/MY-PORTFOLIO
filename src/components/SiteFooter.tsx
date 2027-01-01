import { NAV_LINKS, PROFILE } from '../data/portfolio';
import type { PageRoute } from '../utils/routingAndChat';
import { SocialLinksBar } from './SocialLinksBar';

interface SiteFooterProps {
  onNavigate: (route: PageRoute) => void;
}

export function SiteFooter({ onNavigate }: SiteFooterProps) {
  return (
    <footer className="relative pt-1 pb-28 sm:pb-14">
      <div aria-hidden="true" className="rainbow-rule-fade mx-auto mb-10 h-px max-w-6xl" />
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 sm:px-6 sm:pr-32 lg:px-8 lg:pr-44">
        <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 sm:justify-start">
          {NAV_LINKS.map((link) => (
            <button
              key={link.route}
              type="button"
              onClick={() => onNavigate(link.route)}
              className="text-xs font-medium text-[#A79DB2] transition-colors hover:text-[#FAF7F2] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFB347] rounded"
            >
              {link.label}
            </button>
          ))}
        </div>

        <div className="flex flex-col items-center justify-between gap-5 sm:flex-row">
          <div className="text-center sm:text-left">
            <p className="font-display text-sm font-semibold text-[#FAF7F2]">
              {PROFILE.name}
            </p>
            <p className="mt-1 text-xs text-[#9E95A8]">
              © {new Date().getFullYear()} Nikhil Chaudhary · {PROFILE.location}
            </p>
          </div>
          <SocialLinksBar compact />
        </div>
      </div>
    </footer>
  );
}
