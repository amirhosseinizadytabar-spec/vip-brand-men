import React from 'react';

interface AmbientHaloProps {
  position?: 'right' | 'left' | 'center';
  top?: string;
  size?: 'sm' | 'md' | 'lg';
}

const POSITION_CLASSES = {
  right: '-right-16 md:-right-24',
  left: '-left-16 md:-left-24',
  center: 'left-1/2 -translate-x-1/2',
};

const SIZE_CLASSES = {
  sm: 'w-[200px] h-[200px] md:w-[360px] md:h-[360px]',
  md: 'w-[230px] h-[230px] md:w-[440px] md:h-[440px]',
  lg: 'w-[260px] h-[220px] md:w-[540px] md:h-[420px]',
};

/**
 * Subtle warm orange ambient light halo placed softly behind sections.
 * Pure radial-gradient (zero scroll jank on mobile), delicate opacity on mobile,
 * slightly fuller & standard on desktop.
 */
export function AmbientHalo({
  position = 'right',
  top = 'top-1/2 -translate-y-1/2',
  size = 'md',
}: AmbientHaloProps) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none select-none absolute ${POSITION_CLASSES[position]} ${top} ${SIZE_CLASSES[size]} z-0 rounded-full opacity-75 md:opacity-100`}
      style={{
        background:
          'radial-gradient(circle, rgba(242, 101, 34, 0.14) 0%, rgba(242, 101, 34, 0.06) 38%, rgba(242, 101, 34, 0) 70%)',
      }}
    />
  );
}
