import { type ReactNode, useRef, useState } from 'react';
import { computeCardTilt } from '../utils/portfolioLogic';

interface TiltCardProps {
  children: ReactNode;
  className?: string;
  maxTilt?: number;
  onClick?: () => void;
  asButton?: boolean;
  ariaLabel?: string;
}

export function TiltCard({
  children,
  className = '',
  maxTilt = 5,
  onClick,
  asButton = false,
  ariaLabel,
}: TiltCardProps) {
  const ref = useRef<HTMLDivElement & HTMLButtonElement>(null);
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0, active: false });

  const handleMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;
    const relX = (e.clientX - rect.left) / rect.width;
    const relY = (e.clientY - rect.top) / rect.height;
    const next = computeCardTilt(relX, relY, maxTilt);
    setTilt({ ...next, active: true });
  };

  const handleLeave = () => {
    setTilt({ rotateX: 0, rotateY: 0, active: false });
  };

  const transform = tilt.active
    ? `perspective(900px) rotateX(${tilt.rotateX}deg) rotateY(${tilt.rotateY}deg) translateY(-3px)`
    : 'perspective(900px) rotateX(0deg) rotateY(0deg) translateY(0px)';

  const style: React.CSSProperties = {
    transform,
    transition: tilt.active
      ? 'transform 90ms ease-out'
      : 'transform 260ms cubic-bezier(0.16, 1, 0.3, 1)',
  };

  if (asButton) {
    return (
      <button
        ref={ref}
        type="button"
        aria-label={ariaLabel}
        onClick={onClick}
        onMouseMove={handleMove}
        onMouseLeave={handleLeave}
        style={style}
        className={`w-full text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00F0FF]/70 ${className}`}
      >
        {children}
      </button>
    );
  }

  return (
    <div
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      style={style}
      className={className}
    >
      {children}
    </div>
  );
}
