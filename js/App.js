import $ from 'jquery';
import _ from 'lodash';
import moment from 'moment';
import 'bootstrap/dist/css/bootstrap.min.css';
import * as bootstrap from 'bootstrap';
import AOS from 'aos';
import 'aos/dist/aos.css';
import 'aframe';

import { renderNavbar } from './components/NavbarComponent.js';
import { renderCatalogo, renderMetricas } from './components/CatalogoComponent.js';
import { actualizarCarritoUI, generarComprobanteHTML } from './components/CarritoComponent.js';
import { inicializarVrAr, actualizarArtefactoVrAr } from './components/VrArComponent.js';
import { renderExtrasFinal } from './components/ExtrasFinalComponent.js';

moment.updateLocale('es', {
  months: 'enero_febrero_marzo_abril_mayo_junio_julio_agosto_septiembre_octubre_noviembre_diciembre'.split('_'),
  weekdays: 'domingo_lunes_martes_miércoles_jueves_viernes_sábado'.split('_'),
  relativeTime: {
    future: 'en %s',
    past: 'hace %s',
    s: 'unos segundos',
    m: 'un minuto',
    mm: '%d minutos',
    h: 'una hora',
    hh: '%d horas',
    d: 'un día',
    dd: '%d días'
  }
});

let catalogoRecargas = [];
let carrito = [];

$(async function () {
  AOS.init({ duration: 750, once: true });
  renderNavbar();
  inicializarVrAr();
  renderExtrasFinal();

  try {
    const respuesta = await fetch('./assets/data/recargas.json');
    catalogoRecargas = await respuesta.json();
    renderMetricas(catalogoRecargas);
    filtrarYRenderizar();
    AOS.refresh();
  } catch (error) {
    $('#contenedor-recargas').html(
      `<div class="alert alert-danger">Error cargando /assets/data/recargas.json: ${error.message}</div>`
    );
  }

  $('#input-uid').on('input', function () {
    const uid = $(this).val().trim();
    $('#resumen-uid').text(uid ? uid : 'Sin ingresar');
  });

  const buscarOptimizado = _.debounce(() => filtrarYRenderizar(), 200);
  $('#buscador-juegos').on('input', buscarOptimizado);
  $('#filtro-plataforma, #orden-paquetes').on('change', filtrarYRenderizar);

  $('#contenedor-recargas').on('click', '.btn-ver-3d', function () {
    const idPaquete = $(this).data('id');
    const item = _.find(catalogoRecargas, { id: idPaquete });
    if (item) {
      actualizarArtefactoVrAr(item);
      document.getElementById('seccion-vrar').scrollIntoView({ behavior: 'smooth' });
    }
  });

  $('#contenedor-recargas').on('click', '.btn-agregar-recarga', function () {
    const uid = $('#input-uid').val().trim();
    if (!uid) {
      $('#input-uid').focus().addClass('is-invalid');
      alert('Por favor ingresa primero tu ID de Jugador o GamerTag arriba.');
      return;
    }
    $('#input-uid').removeClass('is-invalid');

    const idPaquete = $(this).data('id');
    const item = _.find(catalogoRecargas, { id: idPaquete });
    if (item) {
      carrito.push(item);
      actualizarCarritoUI(carrito);
    }
  });

  $('#lista-carrito').on('click', '.btn-quitar', function () {
    const idx = $(this).data('index');
    carrito.splice(idx, 1);
    actualizarCarritoUI(carrito);
  });

  $('#btn-procesar-orden').on('click', function () {
    const uid = $('#input-uid').val().trim();
    if (!uid) {
      alert('Ingresa tu ID de jugador antes de confirmar la recarga.');
      return;
    }
    if (carrito.length === 0) {
      alert('Tu carrito está vacío. Selecciona al menos un paquete.');
      return;
    }

    const metodoPago = $('#metodo-pago').val();
    $('#cuerpo-comprobante').html(generarComprobanteHTML(carrito, uid, metodoPago));

    carrito = [];
    actualizarCarritoUI(carrito);
    const modal = new bootstrap.Modal(document.getElementById('modalComprobante'));
    modal.show();
  });
});

function filtrarYRenderizar() {
  const texto = $('#buscador-juegos').val().toLowerCase().trim();
  const plataforma = $('#filtro-plataforma').val();
  const orden = $('#orden-paquetes').val();

  let lista = _.filter(catalogoRecargas, (item) => {
    const coincideTexto =
      item.juego.toLowerCase().includes(texto) ||
      item.paquete.toLowerCase().includes(texto) ||
      item.tipo.toLowerCase().includes(texto);
    const coincidePlataforma = plataforma === 'TODOS' || item.plataforma === plataforma;
    return coincideTexto && coincidePlataforma;
  });

  if (orden === 'popular') {
    lista = _.orderBy(lista, ['popularidad'], ['desc']);
  } else if (orden === 'precio-asc') {
    lista = _.orderBy(lista, ['precio'], ['asc']);
  } else if (orden === 'precio-desc') {
    lista = _.orderBy(lista, ['precio'], ['desc']);
  }

  renderCatalogo(lista);
  AOS.refresh();
}

export {};