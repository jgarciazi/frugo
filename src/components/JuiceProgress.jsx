import { useEffect, useRef } from 'react';

/**
 * Fills the thin "juice level" line at the bottom of the screen and gives the
 * display type a subtle vertical stretch that follows scroll momentum.
 */
export default function JuiceProgress() {
  const fill = useRef(null);

  useEffect(() => {
    const node = fill.current;
    const root = document.documentElement;
    let last = window.scrollY;
    let frame = 0;
    let stretch = 0;

    const apply = () => {
      frame = 0;
      const scrollable = document.body.scrollHeight - window.innerHeight;
      const progress = scrollable > 0 ? Math.min(1, Math.max(0, window.scrollY / scrollable)) : 0;
      if (node) node.style.setProperty('--progress', progress.toFixed(4));

      const delta = window.scrollY - last;
      last = window.scrollY;
      const target = Math.min(0.045, Math.abs(delta) * 0.0012);
      stretch = Math.max(target, stretch * 0.82);
      if (stretch < 0.0015) stretch = 0;
      root.style.setProperty('--stretch', stretch.toFixed(4));
    };

    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(apply);
    };

    apply();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (frame) cancelAnimationFrame(frame);
      root.style.removeProperty('--stretch');
    };
  }, []);

  return (
    <div className="juice-bar" aria-hidden="true">
      <div className="juice-bar__fill" ref={fill} />
    </div>
  );
}
