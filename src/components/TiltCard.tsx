import React, { useRef, useState } from 'react';

interface TiltCardProps {
  children: React.ReactNode;
  className?: string;
  intensity?: number;
}

export const TiltCard: React.FC<TiltCardProps> = ({
  children,
  className = '',
  intensity = 7,
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const [transform, setTransform] = useState('rotateY(0deg) rotateX(0deg) scale3d(1, 1, 1)');

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTransform(
      `rotateY(${x * intensity}deg) rotateX(${-y * intensity}deg) scale3d(1.012, 1.012, 1.012)`
    );
  };

  const handleMouseLeave = () => {
    setTransform('rotateY(0deg) rotateX(0deg) scale3d(1, 1, 1)');
  };

  return (
    <div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ transform }}
      className={`tilt-card ${className}`}
    >
      {children}
    </div>
  );
};
