import { useEffect, useRef } from 'react';

export default function CursorLens() {
  const lens = useRef(null);
  const label = useRef(null);

  useEffect(() => {
    const node = lens.current;
    if (!node) return undefined;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    if (window.matchMedia('(hover: none)').matches) return undefined;

    let frame = 0;
    let x = 0;
    let y = 0;

    const paint = () => {
      frame = 0;
      node.style.transform = `translate3d(${x}px, ${y}px, 0) translate3d(-50%, -50%, 0)`;
    };

    const onMove = (event) => {
      x = event.clientX;
      y = event.clientY;
      node.dataset.visible = 'true';
      const target = event.target instanceof Element ? event.target.closest('[data-lens]') : null;
      if (target) {
        node.dataset.active = 'true';
        if (label.current) label.current.textContent = target.getAttribute('data-lens') || '';
      } else {
        node.dataset.active = 'false';
      }
      if (!frame) frame = requestAnimationFrame(paint);
    };

    const onLeave = () => {
      node.dataset.visible = 'false';
      node.dataset.active = 'false';
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    document.addEventListener('pointerleave', onLeave);
    return () => {
      window.removeEventListener('pointermove', onMove);
      document.removeEventListener('pointerleave', onLeave);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div className="lens" ref={lens} aria-hidden="true">
      <span ref={label} />
    </div>
  );
}
