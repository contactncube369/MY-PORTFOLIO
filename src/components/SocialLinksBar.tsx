import { Github, Linkedin, Mail, Youtube } from 'lucide-react';
import { SOCIAL_LINKS } from '../data/portfolio';

interface SocialLinksBarProps {
  compact?: boolean;
  showHandles?: boolean;
}

const ITEMS = [
  {
    key: 'github' as const,
    Icon: Github,
    hoverColor: 'hover:text-[#FF6B8B]',
    dotColor: 'bg-[#FF6B8B]',
  },
  {
    key: 'linkedin' as const,
    Icon: Linkedin,
    hoverColor: 'hover:text-[#FFB347]',
    dotColor: 'bg-[#FFB347]',
  },
  {
    key: 'youtube' as const,
    Icon: Youtube,
    hoverColor: 'hover:text-[#34D399]',
    dotColor: 'bg-[#34D399]',
  },
  {
    key: 'email' as const,
    Icon: Mail,
    hoverColor: 'hover:text-[#C084FC]',
    dotColor: 'bg-[#C084FC]',
  },
];

export function SocialLinksBar({ compact = false, showHandles = false }: SocialLinksBarProps) {
  return (
    <div
      className={
        showHandles
          ? 'grid w-full grid-cols-2 gap-x-6 gap-y-3.5'
          : `flex flex-wrap items-center ${compact ? 'gap-2' : 'gap-2.5'}`
      }
    >
      {ITEMS.map(({ key, Icon, hoverColor, dotColor }) => {
        const item = SOCIAL_LINKS[key];
        const isExternal = key !== 'email';
        if (showHandles) {
          return (
            <a
              key={key}
              href={item.href}
              target={isExternal ? '_blank' : undefined}
              rel={isExternal ? 'noopener noreferrer' : undefined}
              aria-label={`${item.label} — ${item.handle}`}
              title={item.label}
              className={`group inline-flex items-center gap-2.5 py-1.5 text-sm text-[#D6D0DB] transition-all duration-200 hover:translate-x-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFB347] rounded ${hoverColor}`}
            >
              <Icon className="h-4.5 w-4.5 shrink-0 transition-transform duration-200 group-hover:scale-110" />
              <span className="whitespace-nowrap border-b border-transparent pb-0.5 transition-colors group-hover:border-current">
                {item.label}
              </span>
              <span
                aria-hidden="true"
                className={`h-1 w-1 rounded-full opacity-0 transition-opacity group-hover:opacity-100 ${dotColor}`}
              />
            </a>
          );
        }

        return (
          <a
            key={key}
            href={item.href}
            target={isExternal ? '_blank' : undefined}
            rel={isExternal ? 'noopener noreferrer' : undefined}
            aria-label={`${item.label} — ${item.handle}`}
            title={item.label}
            className={`group inline-flex items-center justify-center rounded-full text-[#C8C2CC] transition-all duration-200 hover:-translate-y-0.5 hover:bg-white/[0.08] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFB347] ${hoverColor} ${
              compact ? 'h-9 w-9' : 'h-10 w-10'
            }`}
          >
            <Icon className="h-4.5 w-4.5 shrink-0 transition-transform duration-200 group-hover:scale-110" />
          </a>
        );
      })}
    </div>
  );
}
