import { useEffect } from 'react';

export default function LegalModal({ seccionActiva, onCambiarSeccion, onClose }) {
  useEffect(() => {
    if (!seccionActiva) return;

    const scrollAnterior = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.lenis?.stop();

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = scrollAnterior;
      window.lenis?.start();
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [seccionActiva, onClose]);

  if (!seccionActiva) return null;

  return (
    <div
      className="legal-overlay"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      role="dialog"
      aria-modal="true"
      aria-labelledby="legal-modal-titulo"
    >
      <div className="legal-modal">
        <div className="legal-modal-header">
          <div className="legal-tabs" role="tablist" aria-label="Documentos legales">
            <button
              type="button"
              role="tab"
              aria-selected={seccionActiva === 'privacidad'}
              className={`legal-tab ${seccionActiva === 'privacidad' ? 'activo' : ''}`}
              onClick={() => onCambiarSeccion('privacidad')}
            >
              Política de Privacidad
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={seccionActiva === 'terminos'}
              className={`legal-tab ${seccionActiva === 'terminos' ? 'activo' : ''}`}
              onClick={() => onCambiarSeccion('terminos')}
            >
              Términos y Condiciones
            </button>
          </div>

          <button
            type="button"
            className="legal-close"
            onClick={onClose}
            aria-label="Cerrar documento legal"
          >
            &times;
          </button>
        </div>

        <div className="legal-modal-body">
          {seccionActiva === 'privacidad' ? (
            <article>
              <h2 id="legal-modal-titulo">Política de Privacidad — MVP LAB</h2>
              <p className="legal-meta">Última actualización: Diciembre 2026 · Chía, Cundinamarca, Colombia</p>

              <h3>1. Responsable del tratamiento de datos</h3>
              <p>
                <strong>MVP LAB</strong>, estudio de producción audiovisual, fotografía comercial y publicidad ubicado en Chía, Cundinamarca (Colombia), es responsable de los datos suministrados voluntariamente a través de este sitio web y sus canales de contacto directo (WhatsApp <strong>+57 320 836 2283</strong> e Instagram <strong>@mvp_lab_</strong>), en cumplimiento de la Ley 1581 de 2012 y demás normas aplicables de protección de datos personales.
              </p>

              <h3>2. Datos que recopilamos y finalidad</h3>
              <ul>
                <li><strong>Datos de contacto:</strong> nombre, correo electrónico y detalles del proyecto que ingresas en el formulario para preparar tu solicitud hacia WhatsApp y responder cotizaciones.</li>
                <li><strong>Almacenamiento técnico local:</strong> este sitio utiliza almacenamiento del navegador (<code>localStorage</code> y <code>sessionStorage</code>) únicamente para recordar tus preferencias de cookies y evitar repetir la pantalla de carga inicial dentro de la misma sesión.</li>
              </ul>

              <h3>3. Uso de la información y terceros</h3>
              <p>
                No vendemos, alquilamos ni compartimos tu información personal con terceros con fines publicitarios. Al iniciar una conversación por WhatsApp o Instagram, el tratamiento dentro de dichas plataformas se rige también por sus respectivas políticas de privacidad.
              </p>

              <h3>4. Derechos del titular</h3>
              <p>
                Puedes solicitar en cualquier momento la consulta, actualización, rectificación o eliminación de tus datos escribiéndonos directamente al WhatsApp <strong>+57 320 836 2283</strong>.
              </p>
            </article>
          ) : (
            <article>
              <h2 id="legal-modal-titulo">Términos y Condiciones — MVP LAB</h2>
              <p className="legal-meta">Última actualización: Diciembre 2026 · Chía, Cundinamarca, Colombia</p>

              <h3>1. Alcance de los servicios</h3>
              <p>
                Los paquetes publicados (<strong>Foto + Video</strong> y <strong>Solo Foto</strong>) y cotizaciones a la medida incluyen las horas de cobertura, cantidad de fotografías editadas y videos especificados en cada plan. Desplazamientos fuera de Chía o requerimientos adicionales (locación, modelos, estudio o jornadas extendidas) se cotizan previamente.
              </p>

              <h3>2. Reservas, pagos y reprogramaciones</h3>
              <ul>
                <li>Toda fecha de rodaje o cobertura de evento queda confirmada únicamente tras acordar fecha, alcance y abono de reserva por nuestros canales oficiales.</li>
                <li>Las solicitudes de reprogramación deben notificarse con al menos <strong>48 horas de anticipación</strong> para reasignar agenda según disponibilidad.</li>
              </ul>

              <h3>3. Entregas y propiedad intelectual</h3>
              <p>
                El material final editado se entrega en formato digital de alta resolución dentro de los plazos acordados con el cliente. El cliente adquiere los derechos de uso comercial y difusión en redes, web y pauta sobre las piezas entregadas; <strong>MVP LAB</strong> conserva el derecho de exhibir fragmentos en su portafolio, salvo acuerdo expreso de confidencialidad.
              </p>

              <h3>4. Modificaciones</h3>
              <p>
                <strong>MVP LAB</strong> podrá actualizar tarifas, paquetes y estos términos en cualquier momento. Las condiciones vigentes para un proyecto serán las confirmadas en la cotización aceptada por el cliente.
              </p>
            </article>
          )}
        </div>
      </div>
    </div>
  );
}
