import { useEffect, useRef, useState } from 'react';

/**
 * Reproduce video solo cuando está visible en el viewport y activo,
 * evitando descargas y decodificación simultánea innecesaria.
 */
export default function LazyVideo({
  src,
  type,
  poster,
  className = '',
  isActive = true,
  preload = 'none',
}) {
  const videoRef = useRef(null);
  const [enViewport, setEnViewport] = useState(false);

  useEffect(() => {
    const el = videoRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setEnViewport(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        setEnViewport(entry.isIntersecting);
      },
      { threshold: 0.15 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const el = videoRef.current;
    if (!el) return;

    const reduceMotion =
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;

    if (enViewport && isActive && !reduceMotion) {
      el.play().catch(() => {});
    } else {
      el.pause();
    }
  }, [enViewport, isActive]);

  return (
    <video
      ref={videoRef}
      className={className}
      poster={poster || undefined}
      muted
      loop
      playsInline
      preload={enViewport && isActive ? 'metadata' : preload}
    >
      <source src={src} type={type} />
    </video>
  );
}
