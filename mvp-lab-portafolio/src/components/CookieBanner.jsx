export default function CookieBanner({ visible, onAceptar, onRechazar, onAbrirPrivacidad }) {
  if (!visible) return null;

  return (
    <aside
      className="cookie-banner"
      role="dialog"
      aria-live="polite"
      aria-label="Aviso de cookies y almacenamiento local"
    >
      <div className="cookie-banner-content">
        <div className="cookie-banner-text">
          <strong>Uso de cookies y almacenamiento local</strong>
          <p>
            Usamos almacenamiento técnico esencial para recordar tus preferencias y mejorar la fluidez de navegación. Puedes consultar nuestra{' '}
            <button
              type="button"
              className="cookie-link-btn"
              onClick={onAbrirPrivacidad}
            >
              Política de Privacidad
            </button>
            .
          </p>
        </div>

        <div className="cookie-banner-actions">
          <button
            type="button"
            className="btn-secundario cookie-btn"
            onClick={onRechazar}
          >
            Solo esenciales
          </button>
          <button
            type="button"
            className="btn-primario cookie-btn"
            onClick={onAceptar}
          >
            Aceptar
          </button>
        </div>
      </div>
    </aside>
  );
}
