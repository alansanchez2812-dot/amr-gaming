import $ from 'jquery';

export function renderExtrasFinal() {
  $('#extras-final-component').html(`
    <!-- SECCIÓN MULTIMEDIA (VIDEO Y AUDIO) + INGLÉS, MOTIVACIÓN Y GEOLOCALIZACIÓN -->
    <section id="seccion-multimedia" class="container pb-5" data-aos="fade-up">
      <div class="row g-4">
        <!-- Columna Video y Audio -->
        <div class="col-lg-7">
          <div class="glass-card p-4 h-100">
            <span class="badge bg-dark border border-info text-neon-cyan mb-2">
              Multimedia AMR Gaming
            </span>
            <h3 class="fw-bold titulo-gamer mb-3">
              Promos y <span class="text-neon-purple">Sistema Sonoro</span>
            </h3>

            <!-- a) 1 Video -->
            <div class="mb-3">
              <label class="small text-secondary d-block mb-1">Video Promocional de la Plataforma:</label>
              <video id="video-promo-amr" class="w-100 rounded-3 border border-secondary" controls poster="./assets/imagen/banner-amr.svg">
                <source src="./assets/video/promo-amr.mp4" type="video/mp4" />
                Tu navegador no soporta reproducción de video HTML5.
              </video>
            </div>

            <!-- b) Sistema de Audio Profesional (Bienvenida + Música de Fondo Encadenada) -->
            <div class="p-3 rounded bg-dark border border-secondary">
              <div class="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-2">
                <span class="small fw-semibold text-neon-cyan" id="estado-audio-amr">
                  🎙️ Sistema de Audio Listo
                </span>
                <div class="d-flex gap-2">
                  <button id="btn-repetir-intro" class="btn btn-outline-info btn-sm">
                    🔄 Repetir Bienvenida
                  </button>
                  <button id="btn-silenciar-todo" class="btn btn-outline-warning btn-sm">
                    🔇 Silenciar
                  </button>
                </div>
              </div>

              <div class="mb-2">
                <label class="small text-secondary d-block mb-1">1. Voz de Bienvenida:</label>
                <audio id="audio-intro-amr" class="w-100" controls preload="auto">
                  <source src="./assets/audio/intro-amr.mp3" type="audio/mpeg" />
                </audio>
              </div>

              <div>
                <label class="small text-secondary d-block mb-1">2. Música Ambiental de Fondo:</label>
                <audio id="audio-fondo-amr" class="w-100" controls loop preload="auto">
                  <source src="./assets/audio/fondo-amr.mp3" type="audio/mpeg" />
                </audio>
              </div>
            </div>
          </div>
        </div>

        <!-- Columna Mensaje en Inglés, Frase Motivacional y Geolocalización -->
        <div class="col-lg-5 d-flex flex-column gap-4">
          <!-- e) Mensaje en inglés -->
          <div class="glass-card p-4 border-info">
            <span class="badge bg-info text-dark fw-bold mb-2">🌎 International Welcome</span>
            <h5 class="fw-bold titulo-gamer text-neon-cyan">Level Up Your Game Worldwide</h5>
            <p class="small text-light mb-0">
              "Welcome to <strong>AMR Gaming</strong>! Fast, secure, and borderless digital top-ups and multiplatform memberships built by university innovators to power every gamer's journey."
            </p>
          </div>

          <!-- f) 1 Frase de motivación -->
          <div class="glass-card p-4 border-warning">
            <span class="badge bg-warning text-dark fw-bold mb-2">💡 Frase de Motivación</span>
            <blockquote class="blockquote mb-0">
              <p class="fs-6 fst-italic text-light mb-2">
                “El éxito en la programación y en los videojuegos comparte la misma regla: nunca rendirse ante el primer obstáculo, ajustar la estrategia y seguir subiendo de nivel.”
              </p>
              <footer class="blockquote-footer text-neon-purple small mb-0">
                Equipo Fundador — AMR Gaming (CRU Coclé)
              </footer>
            </blockquote>
          </div>

          <!-- c) Geolocalización -->
          <div class="glass-card p-4 flex-grow-1">
            <div class="d-flex justify-content-between align-items-center mb-2">
              <h5 class="fw-bold titulo-gamer text-neon-cyan mb-0">📍 Geolocalización</h5>
              <button id="btn-geolocalizar" class="btn btn-neon btn-sm fw-bold">
                Detectar Ubicación
              </button>
            </div>
            <p class="small text-secondary mb-2">
              Verifica tu ubicación actual para calcular la distancia al punto de entrega y pago en efectivo en <strong>Penonomé, Coclé</strong>.
            </p>
            <div id="resultado-geo" class="p-2 rounded bg-dark border border-secondary small text-light mb-2">
              Haz clic en <strong>Detectar Ubicación</strong> para obtener tus coordenadas GPS.
            </div>
            <div id="mapa-geo-contenedor" class="rounded overflow-hidden" style="display: none; height: 150px;">
              <iframe id="iframe-mapa-geo" width="100%" height="150" style="border:0;" loading="lazy"></iframe>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- d) FOTOS DE LOS CREADORES DE LA PÁGINA -->
    <section id="seccion-creadores" class="container pb-5" data-aos="fade-up">
      <div class="glass-card p-4">
        <div class="text-center mb-4">
          <span class="badge bg-dark border border-info text-neon-cyan mb-2">Equipo Desarrollador</span>
          <h3 class="fw-bold titulo-gamer">Creadores de <span class="text-neon-purple">AMR Gaming</span></h3>
          <p class="small text-secondary mb-0">
            Estudiantes de la Facultad de Informática, Electrónica y Comunicación — Centro Regional Universitario de Coclé
          </p>
        </div>

        <div class="row g-4 justify-content-center text-center">
          <div class="col-md-4">
            <div class="p-3 rounded-4 bg-dark bg-opacity-75 border border-secondary h-100">
              <img src="./assets/imagen/creador1.jpg" onerror="this.src='./assets/imagen/banner-amr.svg'"
                alt="Creador 1" class="rounded-circle border border-2 border-info mb-3 object-fit-cover"
                width="115" height="115" />
              <h5 class="fw-bold mb-1 text-white">Alan Sánchez (Coordinador)</h5>
              <span class="badge bg-info text-dark mb-2">Arquitectura Frontend &amp; UI</span>
              <p class="small text-secondary mb-0">Diseño responsivo, integración de Bootstrap 5 y estructura modular.</p>
            </div>
          </div>

          <div class="col-md-4">
            <div class="p-3 rounded-4 bg-dark bg-opacity-75 border border-secondary h-100">
              <img src="./assets/imagen/creador2.jpg" onerror="this.src='./assets/imagen/banner-amr.svg'"
                alt="Creador 2" class="rounded-circle border border-2 border-info mb-3 object-fit-cover"
                width="115" height="115" />
              <h5 class="fw-bold mb-1 text-white">Alan Sánchez (Coordinador))</h5>
              <span class="badge bg-warning text-dark mb-2">Lógica JavaScript &amp; Datos</span>
              <p class="small text-secondary mb-0">Gestión de catálogo JSON, Lodash, Moment.js y carrito digital.</p>
            </div>
          </div>

          <div class="col-md-4">
            <div class="p-3 rounded-4 bg-dark bg-opacity-75 border border-secondary h-100">
              <img src="./assets/imagen/creador3.jpg" onerror="this.src='./assets/imagen/banner-amr.svg'"
                alt="Creador 3" class="rounded-circle border border-2 border-info mb-3 object-fit-cover"
                width="115" height="115" />
              <h5 class="fw-bold mb-1 text-white">Milaris Guerrel</h5>
              <span class="badge bg-light text-dark mb-2">Multimedia, VR/AR &amp; QA</span>
              <p class="small text-secondary mb-0">Escena WebXR 3D/AR, geolocalización y pruebas funcionales.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  `);

  // =========================================================
  // CONTROLADOR PROFESIONAL DE BIENVENIDA + MÚSICA DE FONDO
  // =========================================================
  const audioIntro = document.getElementById('audio-intro-amr');
  const audioFondo = document.getElementById('audio-fondo-amr');
  const videoPromo = document.getElementById('video-promo-amr');
  const $estadoAudio = $('#estado-audio-amr');
  let secuenciaIniciada = false;

  audioIntro.volume = 1.0;
  audioFondo.volume = 0.28;

  function iniciarBienvenida() {
    if (secuenciaIniciada) return;
    audioIntro
      .play()
      .then(() => {
        secuenciaIniciada = true;
        $estadoAudio.html('🎙️ Reproduciendo voz de bienvenida...');
      })
      .catch(() => {
        $estadoAudio.html('🔊 Haz clic en cualquier parte de la web para activar el audio');
      });
  }

  // Al terminar la bienvenida, entra la canción de fondo con fade-in suave
  audioIntro.addEventListener('ended', () => {
    $estadoAudio.html('🎵 Música de fondo activa (volumen ambiental)');
    audioFondo.volume = 0.04;
    audioFondo
      .play()
      .then(() => {
        let vol = 0.04;
        const fade = setInterval(() => {
          if (vol < 0.28) {
            vol = Math.min(0.28, vol + 0.03);
            audioFondo.volume = vol;
          } else {
            clearInterval(fade);
          }
        }, 150);
      })
      .catch(() => {});
  });

  // Pausar audios si se reproduce el video promocional para evitar mezcla de sonidos
  videoPromo.addEventListener('play', () => {
    audioIntro.pause();
    audioFondo.pause();
    $estadoAudio.html('🎬 Audio pausado durante reproducción de video');
  });

  // Botón para repetir toda la secuencia desde la bienvenida
  $('#btn-repetir-intro').on('click', () => {
    audioFondo.pause();
    audioFondo.currentTime = 0;
    audioIntro.currentTime = 0;
    secuenciaIniciada = true;
    audioIntro.play();
    $estadoAudio.html('🎙️ Reproduciendo voz de bienvenida...');
  });

  // Botón rápido para silenciar o reactivar el sonido
  $('#btn-silenciar-todo').on('click', function () {
    const silenciado = !audioIntro.muted;
    audioIntro.muted = silenciado;
    audioFondo.muted = silenciado;
    $(this).text(silenciado ? '🔊 Activar Sonido' : '🔇 Silenciar');
    $estadoAudio.html(silenciado ? '🔇 Audio silenciado' : '🎵 Sistema de audio activo');
  });

  // Intentar reproducción automática al cargar y asegurar activación en el primer clic
  iniciarBienvenida();
  $(document).one('click keydown', () => {
    if (!secuenciaIniciada) iniciarBienvenida();
  });

  // =========================================================
  // GEOLOCALIZACIÓN HTML5 CON MAPA INTERACTIVO
  // =========================================================
  $('#btn-geolocalizar').on('click', function () {
    const $res = $('#resultado-geo');
    if (!navigator.geolocation) {
      $res.html('<span class="text-danger">Tu navegador no soporta geolocalización.</span>');
      return;
    }

    $res.html('<span class="text-info">Obteniendo coordenadas GPS...</span>');
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const lat = pos.coords.latitude;
        const lon = pos.coords.longitude;
        const distKm = calcularDistanciaKm(lat, lon, 8.5186, -80.3542).toFixed(2);

        $res.html(`
          <div><strong>Latitud:</strong> ${lat.toFixed(5)} | <strong>Longitud:</strong> ${lon.toFixed(5)}</div>
          <div class="text-success mt-1">Distancia al punto físico AMR (Penonomé): <strong>${distKm} km</strong></div>
        `);

        const delta = 0.015;
        const bbox = `${lon - delta}%2C${lat - delta}%2C${lon + delta}%2C${lat + delta}`;
        $('#iframe-mapa-geo').attr(
          'src',
          `https://www.openstreetmap.org/export/embed.html?bbox=${bbox}&layer=mapnik&marker=${lat}%2C${lon}`
        );
        $('#mapa-geo-contenedor').slideDown();
      },
      () => {
        $res.html('<span class="text-warning">Permiso de ubicación denegado. Activa el GPS en tu navegador.</span>');
      }
    );
  });
}

function calcularDistanciaKm(lat1, lon1, lat2, lon2) {
  const R = 6371;
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLon = ((lon2 - lon1) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos((lat1 * Math.PI) / 180) *
      Math.cos((lat2 * Math.PI) / 180) *
      Math.sin(dLon / 2) *
      Math.sin(dLon / 2);
  return R * (2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a)));
}