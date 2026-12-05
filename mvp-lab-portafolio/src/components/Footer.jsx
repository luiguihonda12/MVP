export default function Footer({ onOpenLegal, onOpenCookies }) {
  return (
    <footer className="footer">
      <div className="container footer-content">
        <div>
          <strong className="logo">MVP LAB</strong>
          <p>CHÍA, CUNDINAMARCA · COLOMBIA · +57 320 836 2283</p>
        </div>

        <div className="footer-links-wrap">
          <div className="redes">
            <a href="https://www.instagram.com/mvp_lab_/" target="_blank" rel="noopener noreferrer">
              Instagram
            </a>
            <a href="https://wa.me/+573208362283" target="_blank" rel="noopener noreferrer">
              WhatsApp
            </a>
          </div>

          <div className="footer-legal" aria-label="Enlaces legales">
            <button
              type="button"
              className="footer-legal-btn"
              onClick={() => onOpenLegal?.('privacidad')}
            >
              Política de Privacidad
            </button>
            <span aria-hidden="true">·</span>
            <button
              type="button"
              className="footer-legal-btn"
              onClick={() => onOpenLegal?.('terminos')}
            >
              Términos y Condiciones
            </button>
            <span aria-hidden="true">·</span>
            <button
              type="button"
              className="footer-legal-btn"
              onClick={onOpenCookies}
            >
              Cookies
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
