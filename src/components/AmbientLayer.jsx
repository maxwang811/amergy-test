import { useEffect, useRef } from 'react';

/**
 * Global decorative atmosphere: three slow-drifting gradient orbs (two purple,
 * one yellow), a hairline grid that drifts above 1024px, and a low-opacity
 * grain layer. Pure CSS animation — pauses itself when the tab is hidden so
 * we never spin orbs on a backgrounded tab. Sits at z-index 0, never receives
 * pointer events.
 */
export default function AmbientLayer() {
  const layerRef = useRef(null);

  useEffect(() => {
    const layer = layerRef.current;
    if (!layer) return;

    const onVis = () => {
      if (document.hidden) layer.classList.add('ambient-paused');
      else layer.classList.remove('ambient-paused');
    };
    document.addEventListener('visibilitychange', onVis);
    return () => document.removeEventListener('visibilitychange', onVis);
  }, []);

  return (
    <div className="ambient-layer" aria-hidden="true" ref={layerRef}>
      <div className="ambient-grid" />
      <div className="ambient-orb ambient-orb--a" />
      <div className="ambient-orb ambient-orb--b" />
      <div className="ambient-orb ambient-orb--c" />
      <div className="ambient-grain" />
    </div>
  );
}
