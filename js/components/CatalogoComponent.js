import $ from 'jquery';
import _ from 'lodash';
import moment from 'moment';

function obtenerArteJuego(item) {
  const artes = {
    'AMR-FF1': {
      gradiente: 'linear-gradient(135deg, #092635 0%, #0e7490 55%, #06b6d4 100%)',
      etiqueta: 'GARENA • ID DIRECTO',
      imagen: './assets/imagen/freefire.png'
    },
    'AMR-COD1': {
      gradiente: 'linear-gradient(135deg, #1c1917 0%, #78350f 55%, #d97706 100%)',
      etiqueta: 'ACTIVISION • COD POINTS',
      imagen: './assets/imagen/codm.png'
    },
    'AMR-EF1': {
      gradiente: 'linear-gradient(135deg, #052e16 0%, #065f46 55%, #10b981 100%)',
      etiqueta: 'KONAMI • eFOOTBALL™',
      imagen: './assets/imagen/efootball.png'
    },
    'AMR-RBX1': {
      gradiente: 'linear-gradient(135deg, #272011 0%, #854d0e 55%, #eab308 100%)',
      etiqueta: 'ROBLOX • GIFT CARD',
      imagen: './assets/imagen/robux.png'
    },
    'AMR-VAL1': {
      gradiente: 'linear-gradient(135deg, #18181b 0%, #3f3f46 55%, #71717a 100%)',
      etiqueta: 'RIOT GAMES • PIN DIGITAL',
      imagen: './assets/imagen/valorant.png'
    },
    'AMR-PSN1': {
      gradiente: 'linear-gradient(135deg, #0f172a 0%, #1d4ed8 60%, #3b82f6 100%)',
      etiqueta: 'PLAYSTATION®PLUS • USA',
      imagen: './assets/imagen/psplus.png'
    }
  };

  return (
    artes[item.id] || {
      gradiente: 'linear-gradient(135deg, #1e1b4b 0%, #0284c7 100%)',
      etiqueta: 'AMR DIGITAL PASS',
      imagen: './assets/imagen/banner-amr.svg'
    }
  );
}

export function renderMetricas(datos) {
  const plataformas = _.size(_.groupBy(datos, 'plataforma'));
  const tiempoPromedio = Math.round(_.meanBy(datos, 'minutosEntrega'));

  $('#metricas-tienda').html(`
    <div class="col-4 col-md-3" data-aos="zoom-in" data-aos-delay="100">
      <div class="glass-card p-3">
        <div class="fs-4 fw-bold text-neon-cyan titulo-gamer">${datos.length}</div>
        <div class="small text-secondary">Paquetes Activos</div>
      </div>
    </div>
    <div class="col-4 col-md-3" data-aos="zoom-in" data-aos-delay="200">
      <div class="glass-card p-3">
        <div class="fs-4 fw-bold text-neon-purple titulo-gamer">${plataformas}</div>
        <div class="small text-secondary">Plataformas</div>
      </div>
    </div>
    <div class="col-4 col-md-3" data-aos="zoom-in" data-aos-delay="300">
      <div class="glass-card p-3">
        <div class="fs-4 fw-bold text-success titulo-gamer">~${tiempoPromedio} min</div>
        <div class="small text-secondary">Entrega Promedio</div>
      </div>
    </div>
  `);
}

export function renderCatalogo(lista) {
  const $contenedor = $('#contenedor-recargas');
  $contenedor.empty();

  if (lista.length === 0) {
    $contenedor.html('<div class="col-12 text-center text-secondary py-5">No se encontraron paquetes para esa búsqueda.</div>');
    return;
  }

  _.forEach(lista, (item, index) => {
    const finPromo = moment(item.fechaFinPromo);
    const entregaEstimada = moment().add(item.minutosEntrega, 'minutes');
    const arte = obtenerArteJuego(item);

    const cardHTML = `
      <div class="col-12 col-md-6 col-lg-4" data-aos="fade-up" data-aos-delay="${(index % 3) * 100}">
        <div class="glass-card recarga-card h-100 d-flex flex-column justify-content-between">
          <div>
            <!-- Encabezado visual con logotipo oficial del juego / membresía -->
            <div class="card-game-banner" style="background: ${arte.gradiente};">
              <div>
                <span class="badge bg-dark bg-opacity-75 border border-light border-opacity-25 text-white mb-2" style="font-size: 0.68rem;">
                  ${arte.etiqueta}
                </span>
                <h5 class="fw-bold mb-1 titulo-gamer text-white">${item.juego}</h5>
                <span class="badge bg-black bg-opacity-50 text-info">${item.plataforma} • ${item.tipo}</span>
              </div>
              <img src="${arte.imagen}" alt="Logo ${item.juego}" class="emblema-juego"
                style="width: 84px; height: 84px; object-fit: contain;" />
            </div>

            <!-- Cuerpo del paquete -->
            <div class="p-4 pb-2">
              <div class="d-flex justify-content-between align-items-center mb-2">
                <span class="text-light fw-semibold fs-6">${item.paquete}</span>
                <span class="badge bg-success bg-opacity-25 text-success border border-success">⚡ Auto</span>
              </div>
            </div>
          </div>

          <div class="p-4 pt-2">
            <div class="p-2 rounded bg-dark bg-opacity-75 border border-secondary border-opacity-50 small mb-3">
              <div><strong>Entrega estimada:</strong> Hoy a las ${entregaEstimada.format('h:mm a')}</div>
              <div class="text-warning"><strong>Bono válido:</strong> vence ${finPromo.fromNow()}</div>
            </div>
            <div class="d-flex justify-content-between align-items-center gap-2">
              <div>
                <div class="small text-secondary" style="font-size: 0.72rem;">Precio final</div>
                <span class="fs-4 fw-bold text-white">$${item.precio.toFixed(2)}</span>
              </div>
              <div class="d-flex gap-2">
                <button class="btn btn-outline-info btn-sm btn-ver-3d" data-id="${item.id}" title="Ver Tarjeta Holográfica 3D / AR">
                  🥽 3D
                </button>
                <button class="btn btn-neon btn-sm fw-bold btn-agregar-recarga" data-id="${item.id}">
                  + Agregar
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    `;
    $contenedor.append(cardHTML);
  });
}