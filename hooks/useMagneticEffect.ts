'use client';

import { useCallback } from 'react';
import { useSpring } from 'motion/react';

/**
 * Magnetic effect hook — makes an element drift toward the cursor.
 * Returns spring-animated x/y values + event handlers.
 */
export function useMagneticEffect(strength: number = 0.35) {
  const x = useSpring(0, { stiffness: 180, damping: 16, mass: 0.5 });
  const y = useSpring(0, { stiffness: 180, damping: 16, mass: 0.5 });

  const handleMouseMove = useCallback(
    (e?: React.MouseEvent<HTMLElement>) => {
      if (!e) return;
      const el = e.currentTarget;
      const rect = el.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      x.set((e.clientX - cx) * strength);
      y.set((e.clientY - cy) * strength);
    },
    [x, y, strength]
  );

  const handleMouseLeave = useCallback(() => {
    x.set(0);
    y.set(0);
  }, [x, y]);

  return { x, y, handleMouseMove, handleMouseLeave };
}
