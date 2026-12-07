import $ from 'jquery';

let streamCamaraAR = null;

function construirEscultura3D(item) {
  switch (item.id) {
    case 'AMR-FF1': // Cristal de Diamante de doble pirámide (Free Fire)
      return `
        <a-cone position="0 0.34 0.14" radius-bottom="0.46" radius-top="0.22" height="0.34"
          material="color: #22d3ee; metalness: 0.7; roughness: 0.15"></a-cone>
        <a-cone position="0 -0.14 0.14" radius-bottom="0.01" radius-top="0.46" height="0.62"
          material="color: #06b6d4; metalness: 0.8; roughness: 0.1"></a-cone>
      `;
    case 'AMR-COD1': // Moneda Táctica Dorada CP (Call of Duty Mobile)
      return `
        <a-cylinder position="0 0.1 0.14" rotation="90 0 0" radius="0.46" height="0.14"
          material="color: #f59e0b; metalness: 0.85; roughness: 0.2"></a-cylinder>
        <a-torus position="0 0.1 0.21" radius="0.33" radius-tubular="0.03"
          material="color: #fef3c7; metalness: 0.9; roughness: 0.1"></a-torus>
      `;
    case 'AMR-EF1': // Moneda eFootball Dorada y Esmeralda
      return `
        <a-cylinder position="0 0.1 0.14" rotation="90 0 0" radius="0.46" height="0.14"
          material="color: #fbbf24; metalness: 0.85; roughness: 0.18"></a-cylinder>
        <a-cylinder position="0 0.1 0.15" rotation="90 0 0" radius="0.32" height="0.15"
          material="color: #10b981; metalness: 0.6; roughness: 0.25"></a-cylinder>
      `;
    case 'AMR-RBX1': // Emblema Cuadrado Inclinado Robux
      return `
        <a-box position="0 0.1 0.14" rotation="0 0 20" width="0.68" height="0.68" depth="0.14"
          material="color: #f8fafc; metalness: 0.5; roughness: 0.2"></a-box>
        <a-box position="0 0.1 0.16" rotation="0 0 20" width="0.24" height="0.24" depth="0.16"
          material="color: #ec4899; metalness: 0.8; roughness: 0.15"></a-box>
      `;
    case 'AMR-VAL1': // Prisma Táctico Valorant
      return `
        <a-box position="-0.15 0.12 0.14" rotation="0 0 28" width="0.22" height="0.72" depth="0.14"
          material="color: #f43f5e; metalness: 0.7; roughness: 0.2"></a-box>
        <a-box position="0.17 0.22 0.14" rotation="0 0 -28" width="0.22" height="0.52" depth="0.14"
          material="color: #fda4af; metalness: 0.7; roughness: 0.2"></a-box>
      `;
    case 'AMR-PSN1': // Cruz Dorada PlayStation Plus
      return `
        <a-box position="0 0.1 0.14" width="0.22" height="0.72" depth="0.15"
          material="color: #facc15; metalness: 0.85; roughness: 0.15"></a-box>
        <a-box position="0 0.1 0.14" width="0.72" height="0.22" depth="0.15"
          material="color: #facc15; metalness: 0.85; roughness: 0.15"></a-box>
      `;
    default:
      return `
        <a-octahedron position="0 0.1 0.14" radius="0.45"
          material="color: ${item.color3d}; metalness: 0.7; roughness: 0.2"></a-octahedron>
      `;
  }
}

export function inicializarVrAr() {
  const $contenedorVrAr = $('#contenedor-vrar-component');

  $contenedorVrAr.html(`
    <div class="glass-card p-4" data-aos="fade-up">
      <div class="row g-4 align-items-center">
        <div class="col-lg-5">
          <span class="badge bg-dark border border-info text-neon-cyan mb-2">
            WebXR • Tarjeta Coleccionable 3D y AR
          </span>
          <h3 class="fw-bold titulo-gamer mb-3">
            Bóveda Holográfica <span class="text-neon-purple">AMR 3D / AR</span>
          </h3>
          <p class="small text-secondary mb-3">
            Materializa tu recarga o tarjeta de membresía en <strong>Realidad Virtual 360°</strong> antes de comprar. Pulsa el botón <strong>🥽 3D</strong> en cualquier juego del catálogo para cambiar la tarjeta holográfica, o activa la cámara para proyectarla en <strong>Realidad Aumentada (AR)</strong>.
          </p>
          <div class="p-3 rounded bg-dark border border-secondary mb-3">
            <div class="small text-secondary">Tarjeta digital cargada en bóveda:</div>
            <div class="fw-bold text-neon-cyan" id="vrar-nombre-juego">Free Fire — 520 Diamantes + 52 Bono ($5.50)</div>
          </div>
          <div class="d-flex flex-wrap gap-2">
            <button id="btn-activar-ar" class="btn btn-neon btn-sm fw-bold">
              📷 Activar Cámara AR
            </button>
            <button id="btn-modo-vr" class="btn btn-outline-light btn-sm">
              🥽 Pantalla Completa VR
            </button>
          </div>
        </div>

        <div class="col-lg-7">
          <div class="visor-vrar-wrapper">
            <video id="camara-ar-video" autoplay playsinline muted></video>
            <a-scene id="escena-amr-vrar" embedded vr-mode-ui="enabled: false" renderer="alpha: true; antialias: true">
              <a-sky id="cielo-vr" color="#060b16"></a-sky>
              <a-light type="ambient" color="#ffffff" intensity="0.85"></a-light>
              <a-light id="luz-acento-3d" type="point" color="#00f0ff" intensity="2.2" position="2 3.5 2.5"></a-light>
              <a-light type="point" color="#a855f7" intensity="1.6" position="-2 2 -1.5"></a-light>

              <!-- Base Holográfica Doble -->
              <a-ring id="anillo-exterior-3d" position="0 0.42 -3.3" rotation="-90 0 0" radius-inner="1.15" radius-outer="1.35" color="#00f0ff"
                animation="property: rotation; to: -90 360 0; loop: true; dur: 9000; easing: linear">
              </a-ring>
              <a-ring position="0 0.44 -3.3" rotation="-90 0 0" radius-inner="0.75" radius-outer="0.88" color="#a855f7"
                animation="property: rotation; to: -90 -360 0; loop: true; dur: 6500; easing: linear">
              </a-ring>

              <!-- Tarjeta Coleccionable 3D Giratoria -->
              <a-entity id="tarjeta-holografica-3d" position="0 1.75 -3.3"
                animation="property: rotation; from: 0 -28 0; to: 0 28 0; dir: alternate; loop: true; dur: 3200; easing: easeInOutSine">

                <!-- Marco Exterior Neón de la Tarjeta -->
                <a-box id="marco-tarjeta-3d" width="1.66" height="2.22" depth="0.06"
                  material="color: #00f0ff; metalness: 0.8; roughness: 0.15"></a-box>

                <!-- Cuerpo Oscuro Metálico de la Tarjeta -->
                <a-box width="1.56" height="2.12" depth="0.08"
                  material="color: #0b1222; metalness: 0.65; roughness: 0.25"></a-box>

                <!-- Encabezado Superior AMR -->
                <a-text value="AMR DIGITAL PASS" position="0 0.86 0.06" align="center" color="#94a3b8" width="2.5"></a-text>

                <!-- Escultura 3D Específica del Juego -->
                <a-entity id="nucleo-emblema-3d">
                  <a-cone position="0 0.34 0.14" radius-bottom="0.46" radius-top="0.22" height="0.34"
                    material="color: #22d3ee; metalness: 0.7; roughness: 0.15"></a-cone>
                  <a-cone position="0 -0.14 0.14" radius-bottom="0.01" radius-top="0.46" height="0.62"
                    material="color: #06b6d4; metalness: 0.8; roughness: 0.1"></a-cone>
                </a-entity>

                <!-- Título del Juego y Precio en la Tarjeta 3D -->
                <a-text id="texto-3d-titulo" value="FREE FIRE" position="0 -0.58 0.06" align="center" color="#ffffff" width="3.4"></a-text>
                <a-text id="texto-3d-precio" value="$5.50 USD" position="0 -0.82 0.06" align="center" color="#00f0ff" width="3.0"></a-text>
              </a-entity>

              <a-camera position="0 1.65 0" look-controls="enabled: true"></a-camera>
            </a-scene>
          </div>
        </div>
      </div>
    </div>
  `);

  $('#btn-activar-ar').on('click', async function () {
    const video = document.getElementById('camara-ar-video');
    const cielo = document.getElementById('cielo-vr');

    if (!streamCamaraAR) {
      try {
        streamCamaraAR = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' } });
        video.srcObject = streamCamaraAR;
        $(video).fadeIn();
        cielo.setAttribute('visible', 'false');
        $(this).text('⏹️ Detener Cámara AR').removeClass('btn-neon').addClass('btn-danger');
      } catch (err) {
        alert('No se detectó cámara web o permiso denegado. Puedes seguir interactuando con la Tarjeta 3D.');
      }
    } else {
      streamCamaraAR.getTracks().forEach((track) => track.stop());
      streamCamaraAR = null;
      $(video).hide();
      cielo.setAttribute('visible', 'true');
      $(this).text('📷 Activar Cámara AR').removeClass('btn-danger').addClass('btn-neon');
    }
  });

  $('#btn-modo-vr').on('click', function () {
    const escena = document.getElementById('escena-amr-vrar');
    if (escena && escena.enterVR) {
      escena.enterVR();
    }
  });
}

export function actualizarArtefactoVrAr(item) {
  $('#vrar-nombre-juego').text(`${item.juego} — ${item.paquete} ($${item.precio.toFixed(2)})`);

  const marco = document.getElementById('marco-tarjeta-3d');
  const anillo = document.getElementById('anillo-exterior-3d');
  const luz = document.getElementById('luz-acento-3d');
  const nucleo = document.getElementById('nucleo-emblema-3d');
  const titulo = document.getElementById('texto-3d-titulo');
  const precio = document.getElementById('texto-3d-precio');

  if (marco) marco.setAttribute('material', `color: ${item.color3d}; metalness: 0.8; roughness: 0.15`);
  if (anillo) anillo.setAttribute('color', item.color3d);
  if (luz) luz.setAttribute('color', item.color3d);
  if (nucleo) nucleo.innerHTML = construirEscultura3D(item);
  if (titulo) titulo.setAttribute('value', item.juego.toUpperCase());
  if (precio) {
    precio.setAttribute('value', `$${item.precio.toFixed(2)} USD`);
    precio.setAttribute('color', item.color3d);
  }
}