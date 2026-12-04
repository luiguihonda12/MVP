import { FilmIcon, CameraIcon, MegaphoneIcon } from './Icons';

const SERVICIOS = [
  {
    id: 'video',
    icono: <FilmIcon size={26} />,
    titulo: 'Video Comercial & Reels',
    subtitulo: 'Producción Audiovisual',
    descripcion:
      'Producción, dirección y edición de video en alta definición para redes sociales, pauta digital y comerciales.',
    detalles: [
      'Grabación 4K y tomas cinematográficas',
      'Edición dinámica para Reels, TikTok y redes sociales',
      'Colorización y diseño de sonido',
    ],
  },
  {
    id: 'fotografia',
    icono: <CameraIcon size={26} />,
    titulo: 'Fotografía Profesional',
    subtitulo: 'Imagen de Producto y Marca',
    descripcion:
      'Sesiones de producto, gastronomía, espacios comerciales y retratos corporativos con iluminación de estudio.',
    detalles: [
      'Fotografía de catálogo, e-commerce y menú',
      'Retoque digital en alta resolución',
      'Entrega optimizada para web e impresión',
    ],
  },
  {
    id: 'publicidad',
    icono: <MegaphoneIcon size={26} />,
    titulo: 'Creación de Publicidad',
    subtitulo: 'Estrategia y Conversión',
    descripcion:
      'Conceptualización visual y piezas publicitarias diseñadas para atraer clientes y posicionar tu negocio.',
    detalles: [
      'Guiones y conceptualización visual creativa',
      'Estrategia enfocada en captación y ventas',
      'Piezas adaptadas a campañas y pauta digital',
    ],
  },
];

export default function Servicios() {
  return (
    <section id="servicios" className="seccion-servicios">
      <div className="container">
        <span className="categoria-tag">Especialidades</span>
        <h2>¿Qué hacemos?</h2>
        <p className="servicios-subtitulo">
          Soluciones audiovisuales completas para destacar tu marca, atraer clientes y vender más.
        </p>

        <div className="servicios-grid">
          {SERVICIOS.map((servicio) => (
            <article key={servicio.id} className="servicio-card">
              <div className="servicio-card-top">
                <div className="flip-card-icono">{servicio.icono}</div>
                <span className="categoria-tag">{servicio.subtitulo}</span>
              </div>

              <h3>{servicio.titulo}</h3>
              <p className="servicio-desc">{servicio.descripcion}</p>

              <ul className="flip-card-detalles">
                {servicio.detalles.map((detalle, idx) => (
                  <li key={idx}>{detalle}</li>
                ))}
              </ul>

              <a href="#contacto" className="servicio-cta-link">
                Cotizar servicio &rarr;
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
