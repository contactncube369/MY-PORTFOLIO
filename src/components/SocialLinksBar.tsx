import { Github, Linkedin, Mail, Youtube } from 'lucide-react';
import { SOCIAL_LINKS } from '../data/portfolio';

interface SocialLinksBarProps {
  compact?: boolean;
  showHandles?: boolean;
}

const ITEMS = [
  { key: 'github' as const, Icon: Github },
  { key: 'linkedin' as const, Icon: Linkedin },
  { key: 'youtube' as const, Icon: Youtube },
  { key: 'email' as const, Icon: Mail },
];

export function SocialLinksBar({ compact = false, showHandles = false }: SocialLinksBarProps) {
  return (
    <div
      className={
        showHandles
          ? 'grid w-full grid-cols-2 gap-2.5'
          : `flex flex-wrap items-center ${compact ? 'gap-2.5' : 'gap-3'}`
      }
    >
      {ITEMS.map(({ key, Icon }) => {
        const item = SOCIAL_LINKS[key];
        const isExternal = key !== 'email';
        return (
          <a
            key={key}
            href={item.href}
            target={isExternal ? '_blank' : undefined}
            rel={isExternal ? 'noopener noreferrer' : undefined}
            aria-label={`${item.label} — ${item.handle}`}
            title={item.label}
            className={`group inline-flex items-center justify-center gap-2 rounded-xl border border-white/10 bg-[#101220]/85 text-[#CBD5E1] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#00F0FF]/50 hover:text-white hover:shadow-[0_0_20px_rgba(0,240,255,0.18)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00F0FF] ${
              showHandles ? 'px-4 py-2.5 text-sm' : compact ? 'h-10 w-10' : 'h-11 w-11'
            }`}
          >
            <Icon className="h-4.5 w-4.5 shrink-0 transition-colors group-hover:text-[#00F0FF]" />
            {showHandles && <span className="whitespace-nowrap">{item.label}</span>}
          </a>
        );
      })}
    </div>
  );
}
