import $ from 'jquery';
import _ from 'lodash';
import moment from 'moment';

export function actualizarCarritoUI(carrito) {
  const $lista = $('#lista-carrito');
  $lista.empty();

  _.forEach(carrito, (item, index) => {
    $lista.append(`
      <li class="list-group-item bg-transparent text-light d-flex justify-content-between align-items-center border-secondary">
        <div>
          <div class="fw-semibold small">${item.juego}</div>
          <div class="text-secondary small">${item.paquete} — $${item.precio.toFixed(2)}</div>
        </div>
        <button class="btn btn-sm btn-outline-danger btn-quitar" data-index="${index}">✕</button>
      </li>
    `);
  });

  const total = _.sumBy(carrito, 'precio');
  $('#contador-carrito').text(carrito.length);
  $('#total-carrito').text(`$${total.toFixed(2)}`);

  if (carrito.length > 0) {
    const maxMinutos = _.maxBy(carrito, 'minutosEntrega').minutosEntrega;
    const horaLista = moment().add(maxMinutos, 'minutes').format('h:mm a');
    $('#tiempo-entrega-estimado').text(`Acreditación estimada hoy a las ${horaLista}`);
  } else {
    $('#tiempo-entrega-estimado').text('Agrega un paquete para calcular entrega');
  }
}

export function generarComprobanteHTML(carrito, uid, metodoPago) {
  const total = _.sumBy(carrito, 'precio');
  const maxMinutos = _.maxBy(carrito, 'minutosEntrega').minutosEntrega;
  const horaAcreditacion = moment().add(maxMinutos, 'minutes');
  const codigoOrden = `AMR-${Math.floor(100000 + Math.random() * 900000)}`;

  const listaItemsHTML = _.map(
    carrito,
    (i) => `<li>${i.juego} — <strong>${i.paquete}</strong> ($${i.precio.toFixed(2)})</li>`
  ).join('');

  return `
    <div class="p-3 rounded bg-dark border border-secondary small">
      <div class="d-flex justify-content-between mb-2">
        <span class="text-secondary">N° de Orden:</span>
        <strong class="text-neon-cyan">${codigoOrden}</strong>
      </div>
      <div class="d-flex justify-content-between mb-2">
        <span class="text-secondary">ID de Jugador Destino:</span>
        <strong class="text-warning">${uid}</strong>
      </div>
      <div class="d-flex justify-content-between mb-2">
        <span class="text-secondary">Fecha de Emisión:</span>
        <span>${moment().format('DD/MM/YYYY h:mm:ss a')}</span>
      </div>
      <div class="d-flex justify-content-between mb-2">
        <span class="text-secondary">Acreditación Estimada:</span>
        <span class="text-success fw-bold">${horaAcreditacion.format('h:mm a')} (${horaAcreditacion.fromNow()})</span>
      </div>
      <div class="d-flex justify-content-between mb-3">
        <span class="text-secondary">Método de Pago:</span>
        <span>${metodoPago}</span>
      </div>
      <hr class="border-secondary" />
      <div class="fw-semibold mb-1">Paquetes incluidos:</div>
      <ul class="mb-3">${listaItemsHTML}</ul>
      <div class="d-flex justify-content-between fs-6 fw-bold border-top border-secondary pt-2">
        <span>Total Pagado:</span>
        <span class="text-neon-cyan">$${total.toFixed(2)} USD</span>
      </div>
    </div>
  `;
}