import { useEffect, useState } from 'react';
import './Preloader.css';

export default function Preloader({ onFinish }) {
  const [progreso, setProgreso] = useState(0);
  const [ocultando, setOcultando] = useState(false);

  useEffect(() => {
    const inicio = Date.now();
    const duracion = 1200;
    let t1;
    let t2;

    const intervalo = setInterval(() => {
      const transcurrido = Date.now() - inicio;
      const pct = Math.min(100, Math.round((transcurrido / duracion) * 100));
      setProgreso(pct);

      if (pct >= 100) {
        clearInterval(intervalo);
        t1 = setTimeout(() => {
          setOcultando(true);
          t2 = setTimeout(() => {
            if (onFinish) onFinish();
          }, 450);
        }, 180);
      }
    }, 20);

    return () => {
      clearInterval(intervalo);
      if (t1) clearTimeout(t1);
      if (t2) clearTimeout(t2);
    };
  }, [onFinish]);

  return (
    <div
      className={`preloader-overlay ${ocultando ? 'preloader-fade-out' : ''}`}
      aria-hidden="true"
    >
      <div className="preloader-content">
        {/* CONTENEDOR DEL LOGO ÚNICO CON SILUETA Y LLENADO VERTICAL */}
        <div className="preloader-logo-wrapper">
          <div className="preloader-logo-silhouette" />
          <div
            className="preloader-logo-fill"
            style={{
              clipPath: `inset(${100 - progreso}% 0 0 0)`,
              WebkitClipPath: `inset(${100 - progreso}% 0 0 0)`,
            }}
          />
          <div
            className="preloader-logo-glow"
            style={{ opacity: Math.max(0.15, progreso / 100) }}
          />
        </div>
      </div>
    </div>
  );
}
