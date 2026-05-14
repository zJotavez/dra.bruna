'use client';

import { useEffect, useState } from 'react';
import { motion, useSpring, useMotionValue } from 'motion/react';

/**
 * Premium custom cursor:
 * - Gold dot that follows precisely (high stiffness spring)
 * - Soft ring that trails behind (low stiffness spring)
 * - Ring expands + fills when hovering interactive elements
 * - Squishes when clicking
 * - Completely hidden on touch/mobile devices
 */
export default function CustomCursor() {
  const [hovering, setHovering] = useState(false);
  const [visible, setVisible] = useState(false);
  const [clicking, setClicking] = useState(false);

  const mouseX = useMotionValue(-300);
  const mouseY = useMotionValue(-300);

  /* Precise dot — high stiffness */
  const dotX = useSpring(mouseX, { stiffness: 900, damping: 38, mass: 0.08 });
  const dotY = useSpring(mouseY, { stiffness: 900, damping: 38, mass: 0.08 });

  /* Soft trailing ring — low stiffness */
  const ringX = useSpring(mouseX, { stiffness: 110, damping: 20, mass: 0.6 });
  const ringY = useSpring(mouseY, { stiffness: 110, damping: 20, mass: 0.6 });

  useEffect(() => {
    /* Only activate on pointer devices */
    if (window.matchMedia('(pointer: coarse)').matches) return;

    const onMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      if (!visible) setVisible(true);
    };
    const onDown = () => setClicking(true);
    const onUp = () => setClicking(false);
    const onLeave = () => setVisible(false);
    const onEnter = () => setVisible(true);

    window.addEventListener('mousemove', onMove, { passive: true });
    window.addEventListener('mousedown', onDown);
    window.addEventListener('mouseup', onUp);
    document.body.addEventListener('mouseleave', onLeave);
    document.body.addEventListener('mouseenter', onEnter);

    /* Attach hover listeners to all interactive elements */
    const attachHover = () => {
      document.querySelectorAll('a, button, [data-cursor]').forEach((el) => {
        el.addEventListener('mouseenter', () => setHovering(true));
        el.addEventListener('mouseleave', () => setHovering(false));
      });
    };
    attachHover();
    /* Re-attach after 1 s in case dynamic elements were mounted */
    const timer = setTimeout(attachHover, 1200);

    return () => {
      clearTimeout(timer);
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('mousedown', onDown);
      window.removeEventListener('mouseup', onUp);
      document.body.removeEventListener('mouseleave', onLeave);
      document.body.removeEventListener('mouseenter', onEnter);
    };
  }, [mouseX, mouseY, visible]);

  return (
    <div className="hidden md:block" aria-hidden="true">
      {/* ── Trailing ring ── */}
      <motion.div
        className="fixed top-0 left-0 pointer-events-none z-[9996] rounded-full"
        style={{
          x: ringX,
          y: ringY,
          translateX: '-50%',
          translateY: '-50%',
          border: hovering
            ? '1.5px solid rgba(212,175,55,0.9)'
            : '1px solid rgba(212,175,55,0.35)',
          backgroundColor: hovering
            ? 'rgba(212,175,55,0.06)'
            : 'transparent',
        }}
        animate={{
          width: clicking ? 18 : hovering ? 56 : 38,
          height: clicking ? 18 : hovering ? 56 : 38,
          opacity: visible ? 1 : 0,
        }}
        transition={{ duration: 0.22, ease: 'easeOut' }}
      />

      {/* ── Precise dot ── */}
      <motion.div
        className="fixed top-0 left-0 pointer-events-none z-[9997] rounded-full bg-brand-gold"
        style={{
          x: dotX,
          y: dotY,
          translateX: '-50%',
          translateY: '-50%',
        }}
        animate={{
          width: clicking ? 3 : hovering ? 4 : 5,
          height: clicking ? 3 : hovering ? 4 : 5,
          opacity: visible ? 1 : 0,
          scale: clicking ? 0.6 : 1,
        }}
        transition={{ duration: 0.1 }}
      />
    </div>
  );
}
