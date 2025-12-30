import { useEffect, useRef } from 'react';
import './CustomCursor.css';

const CustomCursor = () => {
  const cursorRef = useRef(null);
  const mouseRef = useRef({ x: 0, y: 0 });
  const animationFrameRef = useRef(null);

  useEffect(() => {
    const updateMousePosition = (e) => {
      mouseRef.current = { x: e.clientX, y: e.clientY };
    };

    const lerp = (start, end, factor) => start + (end - start) * factor;

    const updateCursorPosition = () => {
      if (!cursorRef.current) return;

      const transform = cursorRef.current.style.transform;
      const match = /translate3d\(([-\d.]+)px,\s*([-\d.]+)px/.exec(transform);

      const currentX = match ? parseFloat(match[1]) : 0;
      const currentY = match ? parseFloat(match[2]) : 0;

      const targetX = mouseRef.current.x - 4;
      const targetY = mouseRef.current.y - 4;

      const newX = lerp(currentX, targetX, 0.4);
      const newY = lerp(currentY, targetY, 0.4);

      cursorRef.current.style.transform = `translate3d(${newX}px, ${newY}px, 0)`;

      animationFrameRef.current = requestAnimationFrame(updateCursorPosition);
    };

    const activateCursor = () => {
      cursorRef.current?.classList.add('cursor-active');
    };

    const deactivateCursor = () => {
      cursorRef.current?.classList.remove('cursor-active');
    };

    window.addEventListener('mousemove', updateMousePosition);
    animationFrameRef.current = requestAnimationFrame(updateCursorPosition);

    const hoverTargets = document.querySelectorAll(
      '.work__card, .skills__content, .skills__data, .work__item'
    );

    hoverTargets.forEach(el => {
      el.addEventListener('mouseenter', activateCursor);
      el.addEventListener('mouseleave', deactivateCursor);
    });

    return () => {
      window.removeEventListener('mousemove', updateMousePosition);

      hoverTargets.forEach(el => {
        el.removeEventListener('mouseenter', activateCursor);
        el.removeEventListener('mouseleave', deactivateCursor);
      });

      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
    };
  }, []);

  return <div ref={cursorRef} className="cursor-dot" />;
};

export default CustomCursor;
