import { type ReactNode, useRef, useState } from 'react';

interface MagneticButtonProps {
  children: ReactNode;
  href?: string;
  onClick?: () => void;
  variant?: 'primary' | 'secondary';
  className?: string;
  type?: 'button' | 'submit';
  target?: string;
  rel?: string;
  ariaLabel?: string;
}

export function MagneticButton({
  children,
  href,
  onClick,
  variant = 'primary',
  className = '',
  type = 'button',
  target,
  rel,
  ariaLabel,
}: MagneticButtonProps) {
  const ref = useRef<HTMLAnchorElement & HTMLButtonElement>(null);
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  const handleMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    setOffset({
      x: Math.max(-7, Math.min(7, (e.clientX - cx) * 0.18)),
      y: Math.max(-7, Math.min(7, (e.clientY - cy) * 0.18)),
    });
  };

  const handleLeave = () => setOffset({ x: 0, y: 0 });

  const baseStyles =
    variant === 'primary'
      ? 'bg-gradient-to-r from-[#00F0FF] to-[#7C3AED] text-[#05060C] font-semibold shadow-[0_0_28px_rgba(0,240,255,0.25)] hover:shadow-[0_0_38px_rgba(0,240,255,0.42)]'
      : 'border border-white/15 bg-[#101220]/90 text-white font-medium hover:border-[#00F0FF]/55 hover:bg-[#15192B]';

  const sharedClass = `inline-flex items-center justify-center gap-2 whitespace-nowrap shrink-0 rounded-xl px-6 py-3 text-sm transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00F0FF] ${baseStyles} ${className}`;

  const style: React.CSSProperties = {
    transform: `translate3d(${offset.x}px, ${offset.y}px, 0)`,
    transition: 'transform 160ms cubic-bezier(0.16, 1, 0.3, 1), box-shadow 200ms ease',
  };

  if (href) {
    return (
      <a
        ref={ref}
        href={href}
        target={target}
        rel={rel}
        aria-label={ariaLabel}
        onClick={onClick}
        onMouseMove={handleMove}
        onMouseLeave={handleLeave}
        style={style}
        className={sharedClass}
      >
        {children}
      </a>
    );
  }

  return (
    <button
      ref={ref}
      type={type}
      aria-label={ariaLabel}
      onClick={onClick}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      style={style}
      className={sharedClass}
    >
      {children}
    </button>
  );
}
