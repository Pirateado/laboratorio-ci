const { calcularTotalPedido } = require('./pedido');
const { aplicarCupon } = require('./funcionGrupo7');

test('Integración: calcula total con descuento y cupón', () => {
  const productos = [
    { precio: 1200, cantidad: 3 }, // subtotal = 3600
  ];
  const totalPedido = calcularTotalPedido(productos, 10); // descuento 10% → 3240
  const cupon = { tipo: "porcentaje", valor: 5 };
  const totalConCupon = aplicarCupon(productos, 10, cupon);
  expect(totalConCupon).toBeCloseTo(3078); // 3240 - 5% = 3078
});
