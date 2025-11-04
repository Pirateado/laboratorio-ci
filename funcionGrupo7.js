const { calcularTotalPedido } = require('./pedido');

function aplicarCupon(productos, descuento, cupon) {
  const total = calcularTotalPedido(productos, descuento);
  if (typeof total === "string") return total;

  if (total > 3000 && cupon && cupon.tipo === "porcentaje") {
    return total - total * (cupon.valor / 100);
  }
  return total;
}

module.exports = { aplicarCupon };
