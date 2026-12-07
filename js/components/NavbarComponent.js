import $ from 'jquery';
import moment from 'moment';

export function renderNavbar() {
  $('#navbar-component').html(`
    <nav class="navbar navbar-expand-lg sticky-top glass-nav">
      <div class="container">
        <a class="navbar-brand fw-bold text-neon-cyan titulo-gamer d-flex align-items-center gap-2" href="#">
          <img src="./assets/iconos/vr-badge.svg" alt="Icono AMR VR" width="26" height="26" />
          <span>AMR <span class="text-light">Gaming</span></span>
        </a>
        <div class="d-flex align-items-center gap-2 gap-md-3">
          <a href="#seccion-vrar" class="btn btn-outline-info btn-sm">
            🥽 Arena VR / AR
          </a>
          <span id="reloj-sistema" class="badge bg-dark border border-secondary text-neon-purple d-none d-lg-inline">
            Activo: ${moment().format('D MMM YYYY, h:mm a')}
          </span>
          <button class="btn btn-neon btn-sm fw-bold" data-bs-toggle="offcanvas" data-bs-target="#panelCarrito">
            Carrito (<span id="contador-carrito">0</span>)
          </button>
        </div>
      </div>
    </nav>
  `);
}